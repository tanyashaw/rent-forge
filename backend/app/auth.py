import os
from datetime import datetime, timedelta
from passlib.context import CryptContext
from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.models import Admin

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login", auto_error=False)


def verify_password(plain, hashed):
    return pwd_context.verify(plain, hashed)


def hash_password(plain):
    return pwd_context.hash(plain)


def create_access_token(data: dict):
    """Kept for compatibility — not used in demo mode."""
    return "demo-token"


def get_current_admin(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
):
    """
    DEMO MODE: always returns the first admin in the DB (or a synthetic stub).
    No JWT verification — any token (including the dummy frontend token) is accepted.
    """
    admin = db.query(Admin).first()
    if admin:
        return admin

    # If no DB record exists yet, return a lightweight stub so the panel still works
    stub = Admin()
    stub.id = 1
    stub.email = "admin@demo.com"
    stub.name = "Demo Admin"
    stub.hashed_password = ""
    return stub
