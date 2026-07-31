# PROJECT-STRUCTURE.md — Focal

The complete folder structure for the project, and why it's shaped this way.

```
Focal/
├── client/                       Vite React app — everything the browser runs
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx     The login screen
│   │   │   └── Dashboard.jsx     The dashboard screen (quick-add + focus + list)
│   │   ├── components/
│   │   │   ├── QuickAddBar.jsx
│   │   │   ├── ItemList.jsx
│   │   │   ├── TodaysFocus.jsx
│   │   │   └── ErrorBanner.jsx
│   │   ├── api/
│   │   │   └── client.js         All fetch() calls to the backend live here, nowhere else
│   │   ├── App.jsx               Decides LoginPage vs Dashboard based on session check
│   │   ├── main.jsx              Vite/React entry point
│   │   └── index.css             All styling — single stylesheet, no CSS framework
│   ├── index.html
│   ├── vite.config.js            Includes the local dev proxy to the Express server
│   └── package.json
│
├── server/                       Node.js + Express app — everything that runs on Render
│   ├── src/
│   │   ├── routes/
│   │   │   ├── auth.js           /login, /logout, /session
│   │   │   ├── items.js          /items CRUD
│   │   │   └── focus.js          /focus
│   │   ├── ai/
│   │   │   ├── client.js         Shared helper for calling the Anthropic API
│   │   │   ├── tagItem.js        Classification prompt + defensive parsing
│   │   │   └── getFocus.js       Ranking/grouping prompt + defensive parsing + fallback
│   │   ├── db/
│   │   │   ├── pool.js           pg Pool connected via DATABASE_URL
│   │   │   ├── schema.sql        Table definitions (see SCHEMA.md)
│   │   │   └── seed.js           One-time script to create the single user account
│   │   ├── middleware/
│   │   │   └── requireAuth.js    Session check applied to protected routes
│   │   └── index.js              Express app entry point; in production, also serves client/dist
│   └── package.json
│
├── docs/                         Design & planning artifacts (this file lives here)
│   ├── ARCHITECTURE.md
│   ├── SCHEMA.md
│   ├── API.md
│   ├── UI-WIREFRAMES.md
│   ├── PROJECT-STRUCTURE.md
│   └── TEST_PLAN.md              (added Day 8)
│
├── .env                          Local secrets — NEVER committed
├── .env.example                  Same variable names, no real values — committed
├── .gitignore                    Excludes node_modules/, .env, client/dist
└── README.md                     Setup instructions for running the project locally
```

## Why this structure

- **`client/` and `server/` are fully separate** with their own `package.json` files, even though they deploy as one Render service. This keeps frontend and backend dependencies from tangling, while `server/src/index.js` serves `client/dist` in production so only one service is needed (see ARCHITECTURE.md).
- **`routes/`, `ai/`, `db/`, `middleware/` are separated by responsibility**, not by feature — with only ~8 endpoints total in v1.0, feature-based folders would be overkill and just add navigation overhead.
- **`ai/client.js` is shared** by both `tagItem.js` and `getFocus.js` so the Anthropic API call pattern (headers, error handling, model name) exists in exactly one place — if the model name or API version ever changes, it's a one-line fix.
- **`client/src/api/client.js` centralizes every fetch call** so `credentials: 'include'` and base-path logic exist once, not scattered across every component.
- **`docs/` lives at the repo root**, not inside `client/` or `server/`, because design artifacts describe the whole system, not one half of it.

## Where future code will live

Nothing in this structure needs to change through Day 10. Every file named in the Implementation Blueprint's Day 4-9 sections maps directly onto a path shown above — Day 4 fills in `routes/`, `ai/`, `middleware/`; Day 5 adds to `ai/` and `routes/focus.js`; Day 6 fills in all of `client/src/`; Day 7 adds `ErrorBanner.jsx` and polishes existing files; Day 8 adds `docs/TEST_PLAN.md`; Day 9 only touches `server/src/index.js` (static serving) and `package.json` scripts.
