from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.models.models import SiteContent
from app.schemas import SiteContentIn, SiteContentOut
from app.auth import get_current_admin

router = APIRouter(prefix="/api/content", tags=["content"])


@router.get("", response_model=List[SiteContentOut])
def list_content(db: Session = Depends(get_db)):
    return db.query(SiteContent).all()


@router.put("", response_model=SiteContentOut, dependencies=[Depends(get_current_admin)])
def upsert_content(payload: SiteContentIn, db: Session = Depends(get_db)):
    item = db.query(SiteContent).filter(SiteContent.key == payload.key).first()
    if item:
        item.value = payload.value
    else:
        item = SiteContent(key=payload.key, value=payload.value)
        db.add(item)
    db.commit()
    db.refresh(item)
    return item
