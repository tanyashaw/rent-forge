from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional

from app.database import get_db
from app.models.models import RentalListing, Admin
from app.schemas import RentalListingCreate, RentalListingUpdate, RentalListingOut
from app.auth import get_current_admin

router = APIRouter(prefix="/api/rentals", tags=["rentals"])


@router.get("", response_model=List[RentalListingOut])
def get_rentals(status: Optional[str] = None, db: Session = Depends(get_db)):
    """Public endpoint: list rental listings. Filter by status if requested (default: available)."""
    query = db.query(RentalListing)
    if status is not None and status != "":
        query = query.filter(RentalListing.status == status)
    else:
        query = query.filter(RentalListing.status == "available")
    return query.order_by(RentalListing.created_at.desc()).all()


@router.get("/{rental_id}", response_model=RentalListingOut)
def get_rental(rental_id: int, db: Session = Depends(get_db)):
    rental = db.query(RentalListing).filter(RentalListing.id == rental_id).first()
    if not rental:
        raise HTTPException(status_code=404, detail="Rental listing not found")
    return rental


@router.post("", response_model=RentalListingOut, status_code=status.HTTP_201_CREATED)
def create_rental(
    payload: RentalListingCreate,
    db: Session = Depends(get_db),
    admin: Admin = Depends(get_current_admin),
):
    rental = RentalListing(**payload.model_dump())
    db.add(rental)
    db.commit()
    db.refresh(rental)
    return rental


@router.put("/{rental_id}", response_model=RentalListingOut)
def update_rental(
    rental_id: int,
    payload: RentalListingUpdate,
    db: Session = Depends(get_db),
    admin: Admin = Depends(get_current_admin),
):
    rental = db.query(RentalListing).filter(RentalListing.id == rental_id).first()
    if not rental:
        raise HTTPException(status_code=404, detail="Rental listing not found")
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(rental, key, value)
    db.commit()
    db.refresh(rental)
    return rental


@router.delete("/{rental_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_rental(
    rental_id: int,
    db: Session = Depends(get_db),
    admin: Admin = Depends(get_current_admin),
):
    rental = db.query(RentalListing).filter(RentalListing.id == rental_id).first()
    if not rental:
        raise HTTPException(status_code=404, detail="Rental listing not found")
    db.delete(rental)
    db.commit()
    return None
