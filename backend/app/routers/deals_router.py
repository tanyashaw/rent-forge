from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional

from app.database import get_db
from app.models.models import Deal
from app.schemas import DealCreate, DealUpdate, DealOut
from app.auth import get_current_admin

router = APIRouter(prefix="/api/deals", tags=["deals"])


# ---- Public ----
@router.get("", response_model=List[DealOut])
def list_deals(category: Optional[str] = None, status: Optional[str] = "active", db: Session = Depends(get_db)):
    q = db.query(Deal)
    if category:
        q = q.filter(Deal.category == category)
    if status:
        q = q.filter(Deal.status == status)
    return q.order_by(Deal.created_at.desc()).all()


@router.get("/{deal_id}", response_model=DealOut)
def get_deal(deal_id: int, db: Session = Depends(get_db)):
    deal = db.query(Deal).filter(Deal.id == deal_id).first()
    if not deal:
        raise HTTPException(404, "Deal not found")
    return deal


# ---- Admin (protected) ----
@router.post("", response_model=DealOut, dependencies=[Depends(get_current_admin)])
def create_deal(payload: DealCreate, db: Session = Depends(get_db)):
    deal = Deal(**payload.model_dump())
    db.add(deal)
    db.commit()
    db.refresh(deal)
    return deal


@router.put("/{deal_id}", response_model=DealOut, dependencies=[Depends(get_current_admin)])
def update_deal(deal_id: int, payload: DealUpdate, db: Session = Depends(get_db)):
    deal = db.query(Deal).filter(Deal.id == deal_id).first()
    if not deal:
        raise HTTPException(404, "Deal not found")
    for k, v in payload.model_dump(exclude_unset=True).items():
        setattr(deal, k, v)
    db.commit()
    db.refresh(deal)
    return deal


@router.delete("/{deal_id}", dependencies=[Depends(get_current_admin)])
def delete_deal(deal_id: int, db: Session = Depends(get_db)):
    deal = db.query(Deal).filter(Deal.id == deal_id).first()
    if not deal:
        raise HTTPException(404, "Deal not found")
    db.delete(deal)
    db.commit()
    return {"ok": True}
