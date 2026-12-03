# MagicStream — Web Client

The web front end for MagicStream, a movie streaming catalogue. Viewers browse movies, filter by genre, watch trailers and get personalised recommendations. Admins can add movies and write reviews.

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **shadcn/ui** (Radix), **TanStack Query** and **React Router**. It talks to the MagicStream Go API (Gin + MongoDB), which lives in a separate repository.

## Features

- **Browse** all movies on the home page, with a hero banner and genre filter.
- **Movie pages** with poster, genres, ranking, admin review and the trailer, played inline with `react-player` (YouTube, using the privacy-friendly `youtube-nocookie` domain). Nothing loads from YouTube until the viewer presses play.
- **Recommendations** based on the genres the user picked at sign-up.
- **Accounts**: register, sign in and sign out. Sessions use httpOnly cookies and refresh automatically.
- **Admin tools**: add a movie, and edit a movie's admin review.

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 8)
- The MagicStream Go API running locally (default `http://localhost:8080`).

### Install and run

```bash
npm install
cp .env.example .env   # then adjust if your API runs elsewhere
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

### Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `/api` | Base URL the app calls. In development keep `/api` so requests go through the Vite proxy. In production, set it to the deployed API's URL including `/api`, or keep `/api` if the API is served from the same origin. |
| `BACKEND_URL` | `http://localhost:8080` | Where the dev proxy forwards `/api` requests (unchanged; the API's routes all live under `/api`). Used only by `npm run dev`. |

Production builds (`npm run build`) read [`.env.production`](.env.production), which keeps `VITE_API_BASE_URL=/api`. On Vercel, [`vercel.json`](vercel.json) forwards `/api/*` to the Go API at `https://magic-stream-server.onrender.com/api`, so the browser only talks to this site: no CORS, and the `SameSite=Strict` session cookies stay first-party. If you set `VITE_API_BASE_URL` in the Vercel dashboard, keep it `/api` (or delete it).

`.env` is git-ignored; never commit secrets.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload and the `/api` proxy |
| `npm run build` | Type-check (`tsc -b`) and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with Oxlint |

## Routes

| Path | Page | Access |
| --- | --- | --- |
| `/` | Home: all movies, genre filter | Everyone |
| `/login`, `/register` | Sign in / create account | Signed-out visitors only |
| `/movie/:imdbId` | Movie details and trailer | Signed-in users |
| `/recommended` | Personal recommendations | Signed-in users |
| `/admin/movies/new` | Add a movie | Admins |

Each page is lazy-loaded, so it downloads on first visit.

## API endpoints used

All calls go through the shared Axios instance in [`src/lib/api.ts`](src/lib/api.ts). Paths are relative to `VITE_API_BASE_URL`; on the server every route lives under `/api` (e.g. `GET /api/movies`).

| Method | Endpoint | Used for |
| --- | --- | --- |
| `GET` | `/movies` | Movie list |
| `GET` | `/movie/:imdbId` | Single movie |
| `GET` | `/recommendedmovies` | Recommendations for the signed-in user |
| `POST` | `/movie` | Add a movie (admin) |
| `PATCH` | `/movie/:imdbId/review` | Update the admin review (admin) |
| `GET` | `/genres`, `/rankings` | Form options and filters |
| `POST` | `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/refresh` | Session management |
| `GET` | `/me` | Current user |

## Project structure

```
src/
├── App.tsx              # Providers and routes
├── components/
│   ├── auth/            # Login/register forms, route guards
│   ├── common/          # Empty/error states, logo, page header
│   ├── layout/          # App shell, navbar, footer, user menu
│   ├── movies/          # Cards, grid, filters, form, trailer player
│   └── ui/              # shadcn/ui primitives
├── context/             # Auth context and provider
├── hooks/               # TanStack Query hooks, useAuth
├── lib/                 # Axios client, query client, helpers
├── pages/               # One file per route
├── services/            # API calls (auth, movies)
└── types/               # Shared TypeScript types
```

## Security notes

- **Auth tokens never reach JavaScript.** The API stores them in httpOnly cookies. On a `401`, the client calls `/api/auth/refresh` once, retries the request, and signs the user out if the refresh fails.
- **CSRF:** every request sends `X-Requested-With: XMLHttpRequest`, which the API requires for state-changing requests.
- **Content Security Policy:** production builds add a CSP `<meta>` tag (see `vite.config.ts`). It allows scripts and frames only from this site and YouTube, and API calls only to this site and the configured API origin. If you serve videos or images from a new host, update the policy there.

## Deployment

```bash
npm run build
```

The app is deployed on **Vercel** at https://magic-stream-client.vercel.app. [`vercel.json`](vercel.json) does two things: it forwards `/api/*` to the Render API, and it falls back to `index.html` so client-side routes like `/movie/tt0111161` work on refresh. Pushing to `main` redeploys.

For another static host (Netlify, Cloudflare Pages and so on), upload `dist/`, add the same two rules (proxy `/api/*` to the API, and fall back to `index.html`), and keep `VITE_API_BASE_URL=/api`.
