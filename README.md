# creator-link-hub

A social link hub page for a content creator, in the style of Linkfire or Songwhip. One public page
lists the creator's official platforms; a visitor taps a card and lands on the real platform in a
new tab. It runs live for **PauHD Films** at <https://pauhdfilms.vercel.app>.

## Features

- **Two layouts:** a vertical list of pill links below 1024px, and a bento grid from 1024px up
  (brand tile, YouTube, Discord, latest video, TikTok, Instagram, Facebook, QR code).
- **Live YouTube subscriber count**, refreshed every minute while the tab is visible. It is shown
  only after the visitor agrees to the Terms of Use and Privacy Policy in a small notice, as the
  YouTube API Services Developer Policies require.
- **Latest YouTube video** tile on desktop. The thumbnail is proxied by the backend, so visitors'
  browsers never contact Google.
- **Bot-protected Discord invite:** a consent step, then a Cloudflare Turnstile check; the invite
  URL comes from the server only after the check passes, and never appears in the client bundle.
  The server can mark the Discord server as open, full or coming soon without a code change.
- **English and Italian**, detected from the browser and switchable in the page.
- **Privacy & Cookie Policy and Terms of Use** pages (`/privacy`, `/terms`) in both languages.
- **QR code page** (`/qr`, unlisted): a branded QR code of the site URL with SVG and PNG
  downloads, plus an overlay mode with a transparent background for OBS browser sources
  (`/qr?overlay=1`, optional `&size=` in px, 200–800).
- **Privacy by design:** no cookies, no analytics, no web fonts, no embeds, all icons self-hosted.
  The only third-party script is Cloudflare Turnstile, loaded inside the Discord dialog after the
  visitor presses Continue. A strict Content Security Policy enforces this.
- **Accessible:** keyboard and screen reader support, 200% zoom, and the reduced motion, reduced
  transparency, increased contrast and forced colors settings.
- **Brand-agnostic code:** every brand-specific value (name, links, contact email, terms version)
  lives in `frontend/src/config/site.js`.

## Stack

| Part | Technology | Hosting |
| --- | --- | --- |
| Frontend | Vite, React (JavaScript), React Router, plain CSS | Vercel |
| Backend | Node.js 24, Express 5 (ES modules) | Render |
| Bot protection | Cloudflare Turnstile (Managed mode) | Cloudflare |
| Data | YouTube Data API v3 | Google Cloud |

There is no database and there are no user accounts. Runtime dependencies are kept small:
`react`, `react-dom`, `react-router` and `qrcode` on the frontend; `express`, `cors`, `helmet`
and `express-rate-limit` on the backend.

## Repository layout

```
creator-link-hub/
├─ frontend/            Vite + React app (Vercel root directory)
│  ├─ public/           favicon, apple-touch-icon, robots.txt
│  ├─ src/
│  │  ├─ api/           fetch client for the backend
│  │  ├─ assets/        logo and platform icons
│  │  ├─ config/        site.js (brand values) and other settings
│  │  ├─ components/    one folder per component, JSX + CSS
│  │  ├─ pages/         home, privacy, terms, QR
│  │  ├─ hooks/         data fetching and UI state
│  │  ├─ i18n/          English and Italian dictionaries, legal texts
│  │  ├─ utils/         small helpers (legal text markup, QR files)
│  │  └─ styles/        design tokens, reset, global styles
│  ├─ vercel.json       SPA rewrite and security headers (CSP)
│  └─ vite.config.js
└─ backend/             Express API (Render root directory)
   └─ src/
      ├─ config/        environment validation
      ├─ routes/        health, youtube, discord
      ├─ services/      YouTube API and Turnstile verification
      └─ utils/         in-memory cache
```

## API

| Method | Route | Response |
| --- | --- | --- |
| GET | `/api/health` | `{ ok: true }` |
| GET | `/api/youtube/stats` | `{ subscriberCount, hidden, fetchedAt, stale }` |
| GET | `/api/youtube/latest` | `{ videoId, title, publishedAt, thumbnailPath, stale }` or `{ video: null }` |
| GET | `/api/youtube/thumbnail/:videoId` | the JPEG thumbnail, only for the current latest video |
| GET | `/api/discord/status` | `{ status }`: `open`, `full` or `coming_soon` |
| POST | `/api/discord/verify` | body `{ token }`, returns `{ inviteUrl }`, or `400`/`403`/`429`/`503` with `{ error }` |

The YouTube GET routes answer `503` when no usable value (at most 24 hours old) is available.
YouTube data is cached in memory (stats 5 minutes, latest video 10 minutes) and never kept for more
than 24 hours.

## Local setup

Requirements: Node.js 24 and npm. You need two terminals, one for each part.

1. **Clone** the repository and install dependencies:

   ```sh
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Create the environment files** from the examples and fill in your own values (see
   [Environment variables](#environment-variables)):

   ```sh
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

   For local work, use Cloudflare's published
   [Turnstile test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/)
   (the "always passes" pair). They work on `localhost`.

3. **Start the backend** (port 3001, restarts on changes):

   ```sh
   cd backend
   npm run dev
   ```

   Check it at <http://localhost:3001/api/health>. The server refuses to start, with a clear
   message, if a required variable is missing.

4. **Start the frontend** (port 5173):

   ```sh
   cd frontend
   npm run dev
   ```

   Open <http://localhost:5173>. The backend accepts requests from this origin in development.

5. **Test the production build** with the same security headers as on Vercel:

   ```sh
   cd frontend
   npm run build
   npm run preview
   ```

   The preview also runs on port 5173, so stop the dev server first. Its Content Security Policy
   allows the API origin from `VITE_API_BASE_URL`.

Other scripts: `npm run lint` and `npm run format` in `frontend/`, `npm run format` in `backend/`.

## Environment variables

Never commit `.env` files; only the `.env.example` files are tracked. Real keys go into the Render
and Vercel dashboards.

### Backend (`backend/.env`, Render)

| Variable | Purpose |
| --- | --- |
| `PORT` | Port the server listens on (Render sets it automatically) |
| `NODE_ENV` | `development` locally, `production` on Render |
| `CLIENT_ORIGIN` | Public frontend URL, the only origin allowed by CORS |
| `YOUTUBE_API_KEY` | YouTube Data API v3 key (secret) |
| `YOUTUBE_HANDLE` | Channel handle, e.g. `@channelname` |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key (secret) |
| `DISCORD_INVITE_URL` | Current Discord invite (secret; required while the status is `open`) |
| `DISCORD_STATUS` | `open`, `full` or `coming_soon` |
| `TRUST_PROXY_HOPS` | Number of proxies in front of the app, for per-IP rate limits |
| `DEBUG_CLIENT_IP` | `true` only to check the proxy setting via `/api/debug/ip`; keep it `false` |

### Frontend (`frontend/.env`, Vercel)

These values end up in the public bundle, so they must never hold secrets.

| Variable | Purpose |
| --- | --- |
| `VITE_API_BASE_URL` | Backend URL (the Render service URL in production) |
| `VITE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key (public) |
| `VITE_SITE_URL` | Public site URL, encoded in the QR code (falls back to the current origin) |

## Deployment

### 1. Backend on Render

1. Create a **Web Service** from this repository.
2. Settings: root directory `backend`, build command `npm install`, start command `npm start`,
   health check path `/api/health`. The Node version comes from `backend/.node-version`.
3. Add the backend environment variables with real values. Set `NODE_ENV=production` and
   `CLIENT_ORIGIN` to the Vercel URL (no trailing slash).
4. Set `TRUST_PROXY_HOPS` to the number of proxies in front of the app. To verify it, deploy once
   with `DEBUG_CLIENT_IP=true`, compare `/api/debug/ip` with your own IP address, then set it back
   to `false`.
5. Deploy. A free instance sleeps after 15 minutes without traffic and takes about a minute to
   wake; the frontend shows its links immediately and loads live data when the server answers.

### 2. Frontend on Vercel

1. Create a **Project** from this repository: root directory `frontend`, framework preset Vite.
2. Add the frontend environment variables: `VITE_API_BASE_URL` (the Render URL),
   `VITE_TURNSTILE_SITE_KEY` and `VITE_SITE_URL` (the public Vercel URL).
3. Deploy. `vercel.json` adds the SPA rewrite, so `/privacy`, `/terms` and `/qr` work on reload,
   and the security headers.
4. **Keep the Content Security Policy in step with the backend:** the `Content-Security-Policy`
   header in `frontend/vercel.json` names the Render origin in `img-src` and `connect-src`. If the
   backend URL changes, update both places there and redeploy.
5. Back on Render, make sure `CLIENT_ORIGIN` matches the final Vercel URL.

### 3. Cloudflare Turnstile

1. In the Cloudflare dashboard, add a Turnstile widget in **Managed** mode.
2. Add the Vercel domain (and `localhost` for local testing) as hostnames.
3. Put the site key in Vercel (`VITE_TURNSTILE_SITE_KEY`) and the secret key in Render
   (`TURNSTILE_SECRET_KEY`), then redeploy both.

### Changing the Discord status

Edit `DISCORD_STATUS` (and `DISCORD_INVITE_URL` when it changes) in the Render dashboard. The
service restarts with the new values; no code change or frontend deploy is needed.

## Privacy notes

The site sets no cookies. Browser storage holds at most the chosen language (`clh.lang`), the
acceptance of the Terms (`clh.terms`, after pressing Agree) and, only after the visitor runs the
Turnstile check, Cloudflare's own `cf.turnstile.u`. Any new third-party script, embed, font or
analytics tool would require updating the privacy policy first, and the Content Security Policy
blocks such additions until it is changed on purpose.

## Author

Paulo Del Poso
