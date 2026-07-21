from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, func
from app.database import Base


class Admin(Base):
    __tablename__ = "admins"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    name = Column(String, default="Owner")


class Deal(Base):
    """Investor-facing deals (Commercial JV and Deal Package ONLY)."""
    __tablename__ = "deals"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    category = Column(String, nullable=False)  # "Commercial JV" | "Deal Package"
    location = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    terms = Column(Text, nullable=True)         # e.g. price, split, lease terms
    image_url = Column(String, nullable=True)
    status = Column(String, default="active")   # active | closed
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())


class RentalListing(Base):
    """Tenant-facing rental property listings managed by RentForge Ventures under Rent-to-Rent."""
    __tablename__ = "rental_listings"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    address = Column(String, nullable=False)
    monthly_rent = Column(Integer, nullable=False)
    deposit = Column(Integer, nullable=True)
    bedrooms = Column(Integer, default=1)
    property_type = Column(String, default="Flat") # e.g. Flat / House / HMO Room / Studio
    move_in_date = Column(String, nullable=True)   # e.g. "Available Immediately"
    description = Column(Text, nullable=True)
    image_url = Column(String, nullable=True)
    status = Column(String, default="available")   # available | let
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())


class PropertyLead(Base):
    """Landlord & property owner submissions for Rent-to-Rent or sale pipeline."""
    __tablename__ = "property_leads"
    id = Column(Integer, primary_key=True, index=True)
    owner_name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    property_address = Column(String, nullable=False)
    property_type = Column(String, default="House") # e.g. House / Flat / Commercial
    bedrooms = Column(Integer, default=1)
    current_rent = Column(String, nullable=True)
    wants_to_rent_or_sell = Column(String, default="rent") # rent | sell | either
    asking_price_or_rent = Column(String, nullable=True)
    image_url = Column(String, nullable=True)
    notes = Column(Text, nullable=True)
    status = Column(String, default="new")          # new | reviewing | contacted | declined
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class Lead(Base):
    """General & investor contact form leads inbox."""
    __tablename__ = "leads"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    phone = Column(String, nullable=True)
    interest = Column(String, nullable=True)    # Commercial JV / Deal Package / General
    message = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    read = Column(Boolean, default=False)


class SiteContent(Base):
    """Key/value store for editable static text (About, Contact info, hero copy, etc.)"""
    __tablename__ = "site_content"
    id = Column(Integer, primary_key=True, index=True)
    key = Column(String, unique=True, index=True, nullable=False)
    value = Column(Text, nullable=True)
