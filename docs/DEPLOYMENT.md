# Deployment Guide

## 1. Firebase project setup
1. Create a project at https://console.firebase.google.com.
2. Enable **Authentication** → Email/Password provider.
3. Enable **Firestore Database** (production mode) and **Storage**.
4. Enable **Cloud Messaging** for push notifications.
5. Project Settings → General → add a Web App, copy the config into `frontend/.env` (see `.env.example`).
6. Project Settings → Service Accounts → Generate new private key → use its `project_id`, `client_email`, `private_key` in `backend/.env`.

## 2. Firestore security rules & indexes
- Write `firestore.rules` based on the summary in `FIRESTORE_SCHEMA.md`, then:
  ```
  firebase deploy --only firestore:rules
  ```
- Create the composite indexes listed in `FIRESTORE_SCHEMA.md` (Firestore will also prompt with a direct link the first time an unindexed query runs).

## 3. Backend (Node/Express)
```
cd backend
npm install
cp .env.example .env   # fill in Firebase Admin credentials
npm run dev             # local dev, http://localhost:5000
```
Production options:
- **Cloud Run**: containerize (`Dockerfile` not included yet — standard `node:20-alpine` + `npm ci --omit=dev` + `CMD ["node","src/server.js"]`), deploy with `gcloud run deploy`.
- **Render / Railway**: point to `backend/`, build command `npm install`, start command `npm start`, set env vars from `.env.example`.

## 4. Frontend (React + Vite)
```
cd frontend
npm install
cp .env.example .env    # fill in Firebase web config + Google Maps key + API base URL
npm run dev              # local dev, http://localhost:5173
npm run build             # production build → dist/
```
Deploy `dist/` to **Firebase Hosting**:
```
npm install -g firebase-tools
firebase login
firebase init hosting   # public dir: dist, single-page app: yes
firebase deploy --only hosting
```

## 5. Google Maps API
Enable "Maps JavaScript API" + "Places API" in Google Cloud Console for the same project, restrict the key to your Hosting domain, put it in `VITE_GOOGLE_MAPS_API_KEY`.

## 6. Android app
The spec calls for Web + Android. The React frontend can be wrapped as an installable PWA (add a manifest + service worker) for a fast path, or ported into a React Native / Capacitor shell reusing the same `services/` and Firebase config for a native Android build. Neither wrapper is included in this scaffold yet.

## 7. Environment checklist before go-live
- [ ] Firestore rules deployed and tested per role
- [ ] Backend `.env` secrets stored in a secret manager, not committed
- [ ] Daily Firestore backup scheduled (Cloud Scheduler + export to Cloud Storage)
- [ ] FCM tokens collected on login and stored on `employees.fcmTokens`
- [ ] Company logo + commission rules configured in `settings/company`
