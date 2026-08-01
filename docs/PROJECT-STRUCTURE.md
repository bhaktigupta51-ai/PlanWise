# PROJECT-STRUCTURE.md — PlanWise (Updated Day 3)

Reflects the actual structure as scaffolded today. One change from the Day 2 design: `.env` and `.env.example` live inside `server/`, not the repo root (see note below).

```
PlanWise/                         (renamed from Focal on Day 3)
├── client/                       Vite React app
│   ├── src/
│   │   ├── pages/                (created today, empty — filled in Day 6)
│   │   ├── components/           (created today, empty — filled in Day 6)
│   │   ├── api/
│   │   │   └── client.js         Fetch helper stub — getHealth() added today
│   │   ├── App.jsx               Currently shows the health-check "Hello World"
│   │   ├── main.jsx
│   │   └── App.css / index.css
│   ├── vite.config.js            Includes the /api → localhost:4000 dev proxy (added today)
│   ├── index.html
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── routes/                (created today, empty — filled in Day 4)
│   │   ├── ai/                    (created today, empty — filled in Day 4-5)
│   │   ├── db/
│   │   │   ├── pool.js           Neon Postgres connection (done)
│   │   │   ├── schema.sql        users + items tables (applied to Neon today)
│   │   │   └── seed.js           Creates the single user account (done)
│   │   ├── middleware/
│   │   │   └── requireAuth.js    Session-check stub (created today, wired in Day 4)
│   │   └── index.js              Express entry point + /api/health route (done)
│   ├── .env                      Real secrets — NOT committed (lives here, not repo root)
│   ├── .env.example              Same variable names, no values — committed
│   └── package.json              dev/start scripts added today
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── SCHEMA.md
│   ├── API.md
│   ├── UI-WIREFRAMES.md
│   ├── PROJECT-STRUCTURE.md      (this file)
│   ├── SETUP.md                  (new today)
│   ├── ENVIRONMENT.md            (new today)
│   ├── DAY3-SUMMARY.md           (new today)
│   └── PROJECT_LOG.md
│
├── .gitignore
├── LICENSE
└── README.md
```

## Correction from Day 2 Design

**Day 2's PROJECT-STRUCTURE.md placed `.env` at the repo root.** During today's setup, we discovered the standard (and correct) convention is for `.env` to live inside `server/`, since that's the working directory the Node process actually runs from — `dotenv` looks for `.env` relative to where the command is run, not the repo root. This was the source of today's longest debugging session. The Implementation Blueprint's Day 4+ instructions are unaffected, since they already assumed commands run from within `server/`.

## What's Genuinely Done vs. Still Empty

| Folder | Status |
|---|---|
| `server/src/db/` | Fully working — connection, schema applied, user seeded |
| `server/src/index.js` | Working — health check endpoint confirmed end-to-end |
| `server/src/middleware/requireAuth.js` | Stub created, not yet wired into any route (Day 4) |
| `server/src/routes/`, `server/src/ai/` | Empty — Day 4-5 |
| `client/src/App.jsx` | Working "Hello World" — will be replaced with LoginPage/Dashboard routing on Day 6 |
| `client/src/pages/`, `client/src/components/` | Empty — Day 6 |
