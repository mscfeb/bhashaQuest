# CONTEXT

Bhasha Quest serves daily multilingual speaking challenges, scores audio with Gemini, and tracks XP, progress, and leaderboards.

## Stack

- React ^19.2.8, Router ^7.18.4, Vite ^8.3.0, Tailwind ^4.3.3, ESLint ^10.10.0, Google OAuth ^0.13.5.
- API: FastAPI/Uvicorn, PostgreSQL/psycopg, SQLAlchemy >=2.0, Alembic, Gemini, APScheduler. Other backend deps unpinned.
- Deploy: Vercel SPA (`vercel.json`), FastAPI host unspecified.

## Map

```text
frontend/
├─ index.html → src/main.jsx → src/app/App.jsx
├─ src/pages/           # route views
├─ src/components/      # layout, UI, challenge, progress
├─ src/services/        # API, auth, normalizers
├─ src/index.css        # Tailwind entry
├─ vite.config.js
└─ vercel.json          # SPA rewrite
../backend/             # separate repo
├─ app/main.py          # API, CORS, scheduler
├─ app/api/routes/      # contracts
└─ migrations/versions/
```

## Conventions & Env

- PascalCase components + `*Page.jsx`, camelCase JS, snake_case API fields.
- BrowserRouter auth guard + localStorage user profile ID. Page hooks for state. `fetch` + normalizers. Cached GETs deduped per tab, invalidated on submit.
- Frontend env: `VITE_API_BASE_URL`, `VITE_GOOGLE_CLIENT_ID`. Dev root `.env.development.local`. Prod Vercel env or `config/production/.env.production.local`.
- AppShell: viewport-sized header/main/nav grid. Main owns page scrolling.
- Backend required: `DATABASE_URL`, `GEMINI_API_KEY`, `GOOGLE_CLIENT_ID`, `SESSION_SECRET`.
- Backend deploy: `APP_ENV`, `FRONTEND_ORIGIN`, `SESSION_COOKIE_SECURE`.
