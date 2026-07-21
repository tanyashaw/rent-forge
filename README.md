# RentForge Ventures — Website + Admin Panel

Full-stack project: React (Vite) frontend + FastAPI backend, with a password-protected
admin dashboard for managing deals, viewing contact-form enquiries, and editing site text.

## Structure
```
backend/    FastAPI app (auth, deals, leads, content APIs)
frontend/   React app (public site + /admin dashboard)
```

## Local development

**Backend**
```
cd backend
pip install -r requirements.txt --break-system-packages
cp .env.example .env      # edit SECRET_KEY, admin email/password
uvicorn app.main:app --reload --port 8000
```
On first run it auto-creates an admin login using `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`
from `.env` (defaults to owner@rentforgeventures.com / ChangeMe123! — change this immediately).

**Frontend**
```
cd frontend
npm install
npm run dev
```
Visit `http://localhost:5173` for the public site, `/admin/login` for the dashboard.

## Deployment (matches your usual stack)
- **Database**: Supabase (Postgres) — set `DATABASE_URL` in backend `.env`
- **Backend hosting**: Render — set env vars (`DATABASE_URL`, `SECRET_KEY`, `CORS_ORIGINS`, seed admin vars)
- **Frontend hosting**: Vercel or Netlify — set `VITE_API_URL` to your deployed backend URL
- **Domain**: point your registrar's DNS at the frontend host; add a subdomain (e.g. `api.yourdomain.com`) for the backend if desired

## What's built so far
- Public site: hero, 3 services (Rent-to-Rent / Commercial JV / Deal Package), filterable live deals, about, contact form
- Admin dashboard: login, Deals CRUD (with photo upload), Enquiries inbox, Site Text editor
- Contact form submissions save to the database and show up under Admin → Enquiries
- Photo upload: admin picks a file from her computer on the deal form; it uploads to Supabase
  Storage (or local disk in dev) and the URL is saved automatically — no manual links needed

### Image uploads — setup
Without any config, uploads save to `backend/static/uploads/` (fine for local dev, but files
are lost on redeploy). For production, create a **public** bucket in Supabase Storage and set
in the backend's `.env`:
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key   # server-side only, never expose this key to the frontend
SUPABASE_BUCKET=rentforge-photos
```

## Not yet built (next steps)
- Password reset flow for the admin account
- Email notifications when a new enquiry comes in
