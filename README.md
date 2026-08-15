# Real Estate Property Management System

Role-based (Owner / Team Leader / Sales Employee) property management platform:
React frontend, Node/Express + Firebase backend.

## Status: scaffold, not production-ready

This is a **complete project structure with working code stubs for every module**
described in the spec — not a finished, fully tested application. What's real vs.
what's a stub:

**Functional now** (once you plug in your own Firebase project — see `docs/DEPLOYMENT.md`):
- Firebase Auth login/logout/password reset
- Role-based routing (Owner / Team Leader / Sales Employee see different nav + are blocked from each other's write actions)
- Property CRUD + search/filter/sort
- Lead CRUD, status pipeline, timeline/follow-up log
- Employee directory + creation (Owner/Team Leader)
- Revenue & lead-conversion reports with charts
- Digital visiting card with QR code
- Company settings

**Stubbed / needs wiring** (structure and function signatures are in place, business logic or integration is not):
- Photo upload compression + watermarking (`storageService.uploadImage` exists; compression/watermark step is not implemented)
- Google Maps property location + nearby-places panel (component not yet built; `VITE_GOOGLE_MAPS_API_KEY` is wired in env)
- WhatsApp/SMS/Email reminder sending (follow-up *logging* works; the actual reminder dispatch does not)
- Push notifications (`notificationService` on the backend is ready to call; nothing triggers it yet, and the frontend Notifications page is a static placeholder)
- Server-rendered PDF reports and visiting-card PDF (`pdfService` is implemented but not yet mounted on a route)
- Commission calculator (`commissionService`/`commissionCalculator` exist; not yet triggered on a sale)
- Document Vault, offline sync, dark mode, Tamil localization, property comparison, EMI calculator — not started
- Android app — not started (see `docs/DEPLOYMENT.md` §6 for the recommended path)

## Structure
```
real-estate-management/
├── frontend/          React + Vite + Tailwind
├── backend/           Node + Express + Firebase Admin
└── docs/
    ├── FIRESTORE_SCHEMA.md   data model + security rules summary
    ├── API_ENDPOINTS.md      full REST API reference
    └── DEPLOYMENT.md         Firebase + hosting setup, step by step
```

## Quick start
See `docs/DEPLOYMENT.md` for full setup. Short version:
```
# Backend
cd backend && npm install && cp .env.example .env   # fill in Firebase Admin creds
npm run dev

# Frontend
cd frontend && npm install && cp .env.example .env  # fill in Firebase web config
npm run dev
```

## Tech stack
React 18 · React Router · Tailwind · Chart.js · Node/Express · Firebase (Auth, Firestore, Storage, FCM) · PDFKit · qrcode

## Recommended next steps
1. Wire your Firebase project (docs/DEPLOYMENT.md §1).
2. Seed one Owner account directly in Firebase Console (Auth + matching `employees` doc with `role: "owner"`) — every other account is created through the app from there.
3. Pick one stubbed feature at a time (photo compression is a good first one) and finish it end to end before moving to the next.
