import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.database import Base, engine, SessionLocal
from app.models.models import Admin, Deal, Lead, RentalListing, PropertyLead
from app.auth import hash_password
from app.routers import (
    auth_router,
    deals_router,
    leads_router,
    content_router,
    upload_router,
    rentals_router,
    property_leads_router,
)

Base.metadata.create_all(bind=engine)

app = FastAPI(title="RentForge Ventures API")

# Serves locally-uploaded images when Supabase Storage isn't configured (dev fallback only)
_static_dir = os.path.join(os.path.dirname(__file__), "..", "static")
os.makedirs(os.path.join(_static_dir, "uploads"), exist_ok=True)
app.mount("/static", StaticFiles(directory=_static_dir), name="static")

origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router)
app.include_router(deals_router.router)
app.include_router(rentals_router.router)
app.include_router(property_leads_router.router)
app.include_router(leads_router.router)
app.include_router(content_router.router)
app.include_router(upload_router.router)


@app.on_event("startup")
def seed_initial_data():
    """Seeds default admin, sample deals, rentals, and landlord pipeline if database is empty."""
    db = SessionLocal()
    try:
        # Seed Admin
        if not db.query(Admin).first():
            email = os.getenv("SEED_ADMIN_EMAIL", "owner@rentforgeventures.com")
            password = os.getenv("SEED_ADMIN_PASSWORD", "ChangeMe123!")
            db.add(Admin(email=email, hashed_password=hash_password(password), name="Owner"))
            print(f"[seed] Created default admin: {email}")

        # Seed Deals (Commercial JV & Deal Package ONLY)
        if not db.query(Deal).first():
            sample_deals = [
                Deal(
                    title="Prime High Street Commercial Unit",
                    category="Commercial JV",
                    location="Mitcham, Surrey (CR4)",
                    description="Ground floor commercial unit ideal for retail or hospitality joint venture with high footfall.",
                    terms="50/50 profit split · Capital required £45,000 · Projected ROI 24% p.a.",
                    image_url="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
                    status="active",
                ),
                Deal(
                    title="2-Bed City Apartment Turnkey Deal",
                    category="Deal Package",
                    location="Sutton, Greater London (SM1)",
                    description="BMV residential acquisition package with existing tenant in place paying market rent.",
                    terms="Purchase Price £240,000 · Sourcing Fee £3,500 · Gross Yield 7.8%",
                    image_url="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
                    status="active",
                ),
            ]
            db.add_all(sample_deals)
            print(f"[seed] Added {len(sample_deals)} sample investor deals")

        # Seed RentalListings (R2R Tenant-facing properties)
        if not db.query(RentalListing).first():
            sample_rentals = [
                RentalListing(
                    title="Luxury 2-Bed Modern Apartment",
                    address="14 Station Road, Mitcham, CR4 2HA",
                    monthly_rent=1650,
                    deposit=1650,
                    bedrooms=2,
                    property_type="Flat",
                    move_in_date="Available Immediately",
                    description="Stunning fully furnished 2-bedroom apartment with open-plan kitchen, private balcony, and fast broadband included.",
                    image_url="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80",
                    status="available",
                ),
                RentalListing(
                    title="Spacious 4-Bed House for Professionals",
                    address="88 High Street, Croydon, CR0 1QQ",
                    monthly_rent=2400,
                    deposit=2400,
                    bedrooms=4,
                    property_type="House",
                    move_in_date="1st of Next Month",
                    description="Fully refurbished 4-bedroom house with off-street parking, private garden, and excellent transport links to central London.",
                    image_url="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80",
                    status="available",
                ),
            ]
            db.add_all(sample_rentals)
            print(f"[seed] Added {len(sample_rentals)} sample tenant rental listings")

        # Seed PropertyLeads (Landlord submissions for R2R pipeline)
        if not db.query(PropertyLead).first():
            sample_property_leads = [
                PropertyLead(
                    owner_name="David Miller",
                    email="david.m@example.co.uk",
                    phone="+44 7700 900888",
                    property_address="42 Elm Road, Sutton, SM2 6NT",
                    property_type="House",
                    bedrooms=3,
                    current_rent="£1,400/mo",
                    wants_to_rent_or_sell="rent",
                    asking_price_or_rent="£1,600/mo guaranteed",
                    notes="Looking for a 3-5 year guaranteed rent agreement. Property is in good condition.",
                    status="new",
                ),
                PropertyLead(
                    owner_name="Elena Rostova",
                    email="elena.r@example.com",
                    phone="+44 7911 887766",
                    property_address="102 London Road, Croydon, CR0 2EE",
                    property_type="Commercial",
                    bedrooms=0,
                    current_rent="Vacant",
                    wants_to_rent_or_sell="either",
                    asking_price_or_rent="Open to JV or Lease",
                    notes="Ground floor retail unit with residential upper parts.",
                    status="reviewing",
                ),
            ]
            db.add_all(sample_property_leads)
            print(f"[seed] Added {len(sample_property_leads)} sample landlord property leads")

        # Seed General/Investor Leads
        if not db.query(Lead).first():
            sample_leads = [
                Lead(
                    name="Sarah Jenkins",
                    email="s.jenkins@investcapital.co.uk",
                    phone="+44 7911 123456",
                    interest="Commercial JV",
                    message="We have capital ready to deploy for commercial JV opportunities in Surrey and South London. Looking forward to discussing terms.",
                    read=False,
                ),
                Lead(
                    name="Robert Vance",
                    email="rvance@vancerealty.com",
                    phone="+44 7822 554433",
                    interest="Deal Package",
                    message="Please send over your latest deal package overview. I am looking for high yield residential opportunities.",
                    read=True,
                ),
            ]
            db.add_all(sample_leads)
            print(f"[seed] Added {len(sample_leads)} sample investor leads")

        db.commit()
    finally:
        db.close()


@app.get("/api/health")
def health():
    return {"status": "ok"}
