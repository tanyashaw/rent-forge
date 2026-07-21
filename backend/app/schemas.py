from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class AdminLogin(BaseModel):
    email: EmailStr
    password: str


class PasswordChange(BaseModel):
    current_password: str
    new_password: str


# Deal Schemas (Commercial JV & Deal Package)
class DealBase(BaseModel):
    title: str
    category: str
    location: Optional[str] = None
    description: Optional[str] = None
    terms: Optional[str] = None
    image_url: Optional[str] = None
    status: str = "active"


class DealCreate(DealBase):
    pass


class DealUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    location: Optional[str] = None
    description: Optional[str] = None
    terms: Optional[str] = None
    image_url: Optional[str] = None
    status: Optional[str] = None


class DealOut(DealBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True


# RentalListing Schemas (Tenant-facing R2R rentals)
class RentalListingBase(BaseModel):
    title: str
    address: str
    monthly_rent: int
    deposit: Optional[int] = None
    bedrooms: int = 1
    property_type: str = "Flat"
    move_in_date: Optional[str] = None
    description: Optional[str] = None
    image_url: Optional[str] = None
    status: str = "available"


class RentalListingCreate(RentalListingBase):
    pass


class RentalListingUpdate(BaseModel):
    title: Optional[str] = None
    address: Optional[str] = None
    monthly_rent: Optional[int] = None
    deposit: Optional[int] = None
    bedrooms: Optional[int] = None
    property_type: Optional[str] = None
    move_in_date: Optional[str] = None
    description: Optional[str] = None
    image_url: Optional[str] = None
    status: Optional[str] = None


class RentalListingOut(RentalListingBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True


# PropertyLead Schemas (Landlord Submissions)
class PropertyLeadCreate(BaseModel):
    owner_name: str
    email: EmailStr
    phone: str
    property_address: str
    property_type: str = "House"
    bedrooms: int = 1
    current_rent: Optional[str] = None
    wants_to_rent_or_sell: str = "rent"
    asking_price_or_rent: Optional[str] = None
    image_url: Optional[str] = None
    notes: Optional[str] = None


class PropertyLeadStatusUpdate(BaseModel):
    status: str  # new | reviewing | contacted | declined


class PropertyLeadOut(PropertyLeadCreate):
    id: int
    status: str
    created_at: datetime
    class Config:
        from_attributes = True


# General & Investor Contact Form Leads
class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    interest: Optional[str] = None
    message: Optional[str] = None


class LeadOut(LeadCreate):
    id: int
    created_at: datetime
    read: bool
    class Config:
        from_attributes = True


# Site Content
class SiteContentIn(BaseModel):
    key: str
    value: str


class SiteContentItem(BaseModel):
    key: str
    value: str


class SiteContentOut(SiteContentItem):
    id: int
    class Config:
        from_attributes = True
