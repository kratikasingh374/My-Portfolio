# Kratika Singh — Full Stack Portfolio (Monorepo)

One folder containing both the frontend and backend.

```
kratika-fullstack/
├── frontend/     ← React.js (Vite, .jsx) — the portfolio website
└── backend/      ← Spring Boot + MySQL — contact form API
```

## Quick start

### 1. Backend (Spring Boot + MySQL)
```bash
cd backend
# set DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD — see backend/README.md
mvn spring-boot:run
```
Runs at http://localhost:8080 — see `backend/README.md` for free MySQL hosting options
(Railway, Aiven, Clever Cloud, FreeSQLDatabase.com) and full deployment steps.

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Runs at http://localhost:3000 — see `frontend/README.md` for details.

Point the frontend at your backend by setting, in `frontend/.env`:
```
VITE_API_URL=http://localhost:8080/api/contact
```
(swap in your deployed backend URL once it's live).

## Deploying both
- **Frontend** → Vercel or Netlify (build command `npm run build`, output dir `dist`).
- **Backend** → Render or Railway (see `backend/README.md`), using a free online MySQL database.

Each subfolder has its own detailed README with copy-pasteable steps.
