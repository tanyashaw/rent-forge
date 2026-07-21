from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.models import Admin
from app.schemas import AdminLogin, Token, PasswordChange
from app.auth import verify_password, hash_password, get_current_admin

router = APIRouter(prefix="/api/auth", tags=["auth"])

# ── Demo credentials (must match AdminLogin.jsx) ──────────────────────────────
DEMO_EMAIL    = "admin@demo.com"
DEMO_PASSWORD = "admin123"
DEMO_TOKEN    = "demo-token"
# ─────────────────────────────────────────────────────────────────────────────


@router.post("/login", response_model=Token)
def login(payload: AdminLogin, db: Session = Depends(get_db)):
    """Demo login — accepts hardcoded credentials, returns a static token."""
    if payload.email != DEMO_EMAIL or payload.password != DEMO_PASSWORD:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )
    return Token(access_token=DEMO_TOKEN)


@router.put("/password", status_code=200)
def change_password(
    payload: PasswordChange,
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin),
):
    """Change password — verifies current password and updates the hash."""
    if len(payload.new_password) < 8:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="New password must be at least 8 characters",
        )
    if not current_admin.hashed_password or not verify_password(
        payload.current_password, current_admin.hashed_password
    ):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect",
        )
    current_admin.hashed_password = hash_password(payload.new_password)
    db.commit()
    return {"ok": True, "message": "Password updated successfully"}
