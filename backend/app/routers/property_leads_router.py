from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional

from app.database import get_db
from app.models.models import PropertyLead, Admin
from app.schemas import PropertyLeadCreate, PropertyLeadStatusUpdate, PropertyLeadOut
from app.auth import get_current_admin

router = APIRouter(prefix="/api/property-leads", tags=["property-leads"])


@router.post("", response_model=PropertyLeadOut, status_code=status.HTTP_201_CREATED)
def submit_property_lead(payload: PropertyLeadCreate, db: Session = Depends(get_db)):
    """Public endpoint: landlords & property owners submit properties for R2R or sale."""
    lead = PropertyLead(**payload.model_dump())
    db.add(lead)
    db.commit()
    db.refresh(lead)
    return lead


@router.get("", response_model=List[PropertyLeadOut])
def get_property_leads(
    status: Optional[str] = None,
    db: Session = Depends(get_db),
    admin: Admin = Depends(get_current_admin),
):
    """Admin endpoint: view property submissions with pipeline filtering."""
    query = db.query(PropertyLead)
    if status is not None and status != "":
        query = query.filter(PropertyLead.status == status)
    return query.order_by(PropertyLead.created_at.desc()).all()


@router.patch("/{lead_id}", response_model=PropertyLeadOut)
def update_property_lead_status(
    lead_id: int,
    payload: PropertyLeadStatusUpdate,
    db: Session = Depends(get_db),
    admin: Admin = Depends(get_current_admin),
):
    """Admin endpoint: update property submission pipeline stage (new, reviewing, contacted, declined)."""
    lead = db.query(PropertyLead).filter(PropertyLead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Property submission not found")
    valid_statuses = ["new", "reviewing", "contacted", "declined"]
    if payload.status not in valid_statuses:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid status. Must be one of: {', '.join(valid_statuses)}",
        )
    lead.status = payload.status
    db.commit()
    db.refresh(lead)
    return lead


@router.delete("/{lead_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_property_lead(
    lead_id: int,
    db: Session = Depends(get_db),
    admin: Admin = Depends(get_current_admin),
):
    """Admin endpoint: delete a property submission."""
    lead = db.query(PropertyLead).filter(PropertyLead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Property submission not found")
    db.delete(lead)
    db.commit()
    return None
