# Bhasha Quest frontend

React/Vite client for daily multilingual speaking challenges. The FastAPI backend lives in `../backend`.

## Development

Copy [.env.example](.env.example) to `.env.development.local` for local overrides. Set `VITE_API_BASE_URL` to the local API and `VITE_GOOGLE_CLIENT_ID` to a Google OAuth web client ID authorized for your local frontend origin. Vite still reads the existing root `.env` as a development fallback. Run `npm run dev` and restart it after env changes.

## Production

Set `VITE_API_BASE_URL` and `VITE_GOOGLE_CLIENT_ID` in the Vercel environment being deployed. For a local production build, create `config/production/`, copy the example there as `.env.production.local`, and set the production values. Production builds read that directory and injected variables. The API URL should be the deployed HTTPS origin. Authorize the deployed frontend origin in Google OAuth and the backend CORS settings.

Run `npm run build` to compile and `npm run preview` to inspect the build. Rebuild after env changes. Vite exposes all `VITE_*` values to the browser.
