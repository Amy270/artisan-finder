# Artisan Finder (SD-06)

Trusted artisans are hard to find. Artisan Finder is a directory where people
can search local tradespeople — electricians, plumbers, tailors, carpenters,
and more — by trade or area, see a verified "stamp" for artisans who've been
vetted, and send a booking request straight from the artisan's profile.

## Core MVP features

- **Profiles** — every artisan has a profile with trade, location, bio, years
  of experience, price range, rating, and a "Verified Artisan" stamp for
  vetted tradespeople.
- **Search** — filter the directory by keyword, trade (category chips),
  area, and verified-only.
- **Booking** — a "job request ticket" form (name, phone, job description,
  preferred date/time) that creates a booking and returns a confirmation
  ticket with a unique code.
- **Deploy** — single Node service serves both the API and the built React
  frontend, so it deploys as one app (see [Deploying](#deploying)).

## Tech stack

| Layer    | Choice                                                   |
|----------|-----------------------------------------------------------|
| Frontend | React 18 + Vite, React Router                             |
| Backend  | Node.js + Express                                          |
| Database | SQLite (via `better-sqlite3`), file-based, auto-seeded     |
| Styling  | Plain CSS with design tokens (no framework)                 |

No external services or API keys are required — the whole app runs on one
process and a local SQLite file.

## Project structure

```
artisan-finder/
├── server/               Express API + static file server
│   ├── index.js          App entry point
│   ├── db.js             SQLite connection + schema
│   ├── seed.js           Sample data (auto-runs on first boot if DB empty)
│   └── routes/
│       ├── artisans.js   GET /api/artisans, /api/artisans/:id, /api/artisans/trades
│       └── bookings.js   POST /api/bookings, GET /api/bookings/:id
└── client/                React app (Vite)
    └── src/
        ├── pages/         Home, ArtisanProfile, BookingForm, BookingConfirmation
        ├── components/    Header, SearchBar, ArtisanCard, StarRating, VerifiedStamp
        └── api.js         fetch() helpers for the API
```

## Running locally

**Requirements:** Node.js 18+.

### Option A — one command (production-style)

This builds the React app and serves it from the Express server on a single
port, exactly like it will run when deployed.

```bash
npm run build   # installs client + server deps, builds the frontend
npm start       # starts the server on http://localhost:4000
```

Open **http://localhost:4000** — the database is created and seeded with 10
sample Abuja-based artisans automatically on first boot.

### Option B — two dev servers (hot reload)

```bash
# terminal 1
cd server && npm install && npm start      # API on :4000

# terminal 2
cd client && npm install && npm run dev    # Vite dev server on :5173
```

Vite proxies `/api` requests to `:4000` (see `client/vite.config.js`), so
open **http://localhost:5173** for the app with hot reload.

## API reference

| Method | Path                    | Description                                  |
|--------|--------------------------|-----------------------------------------------|
| GET    | `/api/artisans`          | Search. Query params: `q`, `trade`, `location`, `verifiedOnly` |
| GET    | `/api/artisans/trades`   | Distinct list of trades, for filter chips     |
| GET    | `/api/artisans/:id`      | Single artisan profile                        |
| POST   | `/api/bookings`          | Create a booking (returns the ticket + code)  |
| GET    | `/api/bookings/:id`      | Fetch a booking (used by the confirmation page)|

## Deploying

The app is a single Node service, so it deploys cleanly to any Node host
(Render, Railway, Fly.io, a VPS, etc.). Example for **Render**:

1. Push this repo to GitHub.
2. Create a new **Web Service** on Render, pointing at the repo.
3. **Build command:** `npm run build`
4. **Start command:** `npm start`
5. Leave the port unset — the server reads `process.env.PORT`, which Render
   sets automatically.

The SQLite file is created in `server/` on first boot and re-seeded only if
empty, so redeploys won't duplicate data. Note that most free-tier hosts use
an ephemeral filesystem, so the database resets on redeploy — fine for an
MVP demo; swap in a hosted Postgres/Turso database before handling real
bookings long-term.

## Demo video outline (2–3 min)

1. **The problem** (15s) — trusted artisans are hard to find; word-of-mouth
   doesn't scale.
2. **Search** (40s) — land on the home page, filter by trade chip and area,
   point out the verified stamp on trusted profiles.
3. **Profile** (30s) — open an artisan's profile, show rating, experience,
   price range, and contact info.
4. **Booking** (45s) — click "Book this artisan," fill the job request
   ticket, submit, and show the confirmation ticket with its unique code.
5. **Under the hood** (20s) — quick look at the repo structure and a note
   that it's one Node service (API + frontend) ready to deploy.

## Notes for graders

Sample data (10 artisans across 9 trades in Abuja) is generated by
`server/seed.js` and loads automatically — no manual setup needed beyond
`npm run build && npm start`.
