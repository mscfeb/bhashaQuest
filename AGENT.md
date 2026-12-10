# AGENT

Role: Principal AI Systems Architect | React/JSX, Vite, Tailwind, Vercel, FastAPI/PostgreSQL.

## Core

- Strict types at changed boundaries via JSDoc and runtime payload guards.
- Guard invalid states with early returns.
- Handle failures explicitly. Surface actionable errors.
- Zero dead code or unused imports.
- Inject env. Keep secrets out of `VITE_*`, commits, and logs.

## Session

1. Read `CONTEXT.md` + `WORKLOG.md`.
2. Load only relevant skills below.
3. Minimal diff → verify → update `WORKLOG.md` (+ `CONTEXT.md` for architecture changes).

Tokens: never read `node_modules/`, `.venv/`, `dist/`, lockfiles. Targeted diffs only. Logs: cmd, exit, key errors.

## [SKILL: DEV]

- Branch from task base: `git switch -c feat/<slug>` or `git switch -c fix/<slug>` (substitute slug).
- Follow App routes → pages → components/services. Keep state page-local.
- Sync FastAPI schemas, JS payload types, normalizers, and consumers.
- Reuse `services/{api,auth,normalizers}.js`, UI components, and cache invalidation.

## [SKILL: TEST]

- Lint: `npm run lint`. Unit/typecheck: unconfigured (JSX).
- Integration (manual): `cd ../backend`, load test DB env, `python -m alembic upgrade head`, `python -m uvicorn app.main:app`. Frontend terminal: `npm run dev -- --host localhost --port 5173 --strictPort`.
- Smoke at `http://localhost:5173`: Google login → challenge → record/submit → results, progress, leaderboard.
- Cover changed success/error paths and relevant edges (expired auth, denied mic, empty audio, API failure). Applicable failures block completion.

## [SKILL: DEPLOY]

- Build: `npm run build`. Local artifact smoke: `npm run preview`.
- Preflight: CONTEXT env keys, Google/CORS origin match, HTTPS, secure cookies. Backend/schema changes: confirm DB + backup, run `python -m alembic current` and `python -m alembic heads` in `../backend`.
- Backend release if needed: `python -m alembic upgrade head`, confirm current=head, then `python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 1`. Host pipeline unspecified.
- Linked Vercel project: `npx vercel --prod` from frontend root.
- Post-deploy (PowerShell, set `WEB_URL` and `API_URL`): `curl.exe -fsS -o NUL "$env:WEB_URL/dashboard"` (SPA rewrite). `'/health','/health/db','/api/admin/scheduler/health' | ForEach-Object { Invoke-RestMethod "$env:API_URL$_" -ErrorAction Stop }`. Require HTTP 200, API status ok, DB connected, scheduler running with jobs. Smoke login.

## [SKILL: GITHUB]

- Commit: `type(scope): concise msg`.
- Pre-push: `npm run lint`, `git diff --check origin/main...HEAD` (use PR base), `gitleaks git --redact` (external CLI). Resolve failures.
- PR body `pr.md`: `## Summary`, `## Changes`, `## Test Proof` (commands + results).
- `git push -u origin HEAD` → `gh pr create --title "type(scope): concise msg" --body-file pr.md` (or GitHub UI).
