import os
import uuid
import httpx
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException

from app.auth import get_current_admin

router = APIRouter(prefix="/api/upload", tags=["upload"])

SUPABASE_URL = os.getenv("SUPABASE_URL")  # e.g. https://xxxx.supabase.co
SUPABASE_SERVICE_KEY = os.getenv("SUPABASE_SERVICE_KEY")  # service_role key
SUPABASE_BUCKET = os.getenv("SUPABASE_BUCKET", "rentforge-photos")

ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}
MAX_SIZE_MB = 8

LOCAL_UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "static", "uploads")


async def _process_upload(file: UploadFile) -> str:
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(400, "Only JPEG, PNG, WEBP, or GIF images are allowed.")

    contents = await file.read()
    if len(contents) > MAX_SIZE_MB * 1024 * 1024:
        raise HTTPException(400, f"Image too large — max {MAX_SIZE_MB}MB.")

    ext = os.path.splitext(file.filename or "")[1].lower() or ".jpg"
    filename = f"{uuid.uuid4().hex}{ext}"

    if SUPABASE_URL and SUPABASE_SERVICE_KEY:
        url = await _upload_to_supabase(filename, contents, file.content_type)
    else:
        url = _upload_to_local_disk(filename, contents)

    return url


@router.post("")
async def upload_image(file: UploadFile = File(...), admin=Depends(get_current_admin)):
    """Admin-protected upload endpoint."""
    url = await _process_upload(file)
    return {"url": url}


@router.post("/public")
async def upload_image_public(file: UploadFile = File(...)):
    """Public upload endpoint for landlord property submission photos."""
    url = await _process_upload(file)
    return {"url": url}


async def _upload_to_supabase(filename: str, contents: bytes, content_type: str) -> str:
    upload_url = f"{SUPABASE_URL}/storage/v1/object/{SUPABASE_BUCKET}/{filename}"
    headers = {
        "Authorization": f"Bearer {SUPABASE_SERVICE_KEY}",
        "Content-Type": content_type,
        "x-upsert": "true",
    }
    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(upload_url, headers=headers, content=contents)
    if resp.status_code not in (200, 201):
        raise HTTPException(502, f"Upload to storage failed: {resp.text}")

    return f"{SUPABASE_URL}/storage/v1/object/public/{SUPABASE_BUCKET}/{filename}"


def _upload_to_local_disk(filename: str, contents: bytes) -> str:
    os.makedirs(LOCAL_UPLOAD_DIR, exist_ok=True)
    path = os.path.join(LOCAL_UPLOAD_DIR, filename)
    with open(path, "wb") as f:
        f.write(contents)
    base_url = os.getenv("BACKEND_PUBLIC_URL", "http://localhost:8000")
    return f"{base_url}/static/uploads/{filename}"
