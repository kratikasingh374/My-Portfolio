# Kratika Singh — Portfolio (React + Vite)

Same site as the CRA version, rebuilt on Vite for faster installs and dev server.

## Folder structure
```
kratika-portfolio-vite/
├── index.html              ← Vite entry HTML (lives at project root, not /public)
├── public/                 ← put your resume PDF here
├── src/
│   ├── components/*.jsx
│   ├── data.js             ← edit all resume content here
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── .env.example
```

## Run locally
```bash
npm install
npm run dev
```
Opens at http://localhost:3000

## Build for production
```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

## Connect to backend
Copy `.env.example` to `.env` and set:
```
VITE_API_URL=http://localhost:8080/api/contact
```
In Vite, env vars exposed to the browser **must** be prefixed `VITE_` (unlike CRA's `REACT_APP_`).
For production point this at your deployed Spring Boot URL, e.g.
`https://kratika-backend.onrender.com/api/contact`.

## Add your resume
Drop your resume PDF into `public/` named `Kratika_Singh_Resume.pdf`
(or update `resumeFile` in `src/data.js`).

## Deploy on Vercel
1. Push to GitHub.
2. Vercel → New Project → import repo.
3. Framework preset: Vite (auto-detected). Build command `npm run build`, output dir `dist`.
4. Add env var `VITE_API_URL`.
5. Deploy.

## Deploy on Netlify
1. Push to GitHub.
2. Netlify → Add new site → Import from Git.
3. Build command: `npm run build`, publish directory: `dist`.
4. Add env var `VITE_API_URL` under Site settings → Environment variables.
5. Deploy.
