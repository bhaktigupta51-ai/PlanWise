# ENVIRONMENT.md — PlanWise

All environment variables, tools, and configuration used in the project.

## Environment Variables (`server/.env`)

| Variable | Purpose | Example format | Committed? |
|---|---|---|---|
| `DATABASE_URL` | Connection string for the Neon PostgreSQL database | `postgresql://user:pass@ep-xxxxx.aws.neon.tech/dbname?sslmode=require` | No — real value in `.env` only |
| `SESSION_SECRET` | Random string used to sign session cookies | any long random string, no spaces | No |
| `ANTHROPIC_API_KEY` | Authenticates server-side calls to Claude for tagging/ranking | `sk-ant-api03-...` | No |
| `PORT` | Port the Express server listens on locally | `4000` | Yes (safe default, no secret) |

`server/.env.example` mirrors these variable names with empty values, and **is** committed — it tells anyone setting up the project which variables they need without exposing real secrets.

## Local Development Tools

| Tool | Version installed | Purpose |
|---|---|---|
| Node.js | v24.18.1 | JavaScript runtime for both client build tooling and the server |
| npm | 11.16.0 | Package manager |
| nodemon | dev dependency | Auto-restarts the server when server code changes |
| Vite | via `create-vite` | Frontend dev server + build tool for the React client |

## External Services

| Service | Account | Free tier used | Notes |
|---|---|---|---|
| Neon (neon.tech) | `bhaktigupta51@gmail.com` | Yes | Project name: `Planwise`. Hosts the PostgreSQL database. |
| Anthropic Console (console.anthropic.com) | linked to project | Usage-billed, no permanent free tier | API key created (`planwise-dev`). Cost for this project's usage pattern is expected to stay minimal (fractions of a cent per call). |
| GitHub | `bhaktigupta51-ai` | Yes | Repository: `github.com/bhaktigupta51-ai/PlanWise` |
| Render (not yet set up) | — | Yes (free Web Service) | Will be configured on Day 9 for deployment |

## Configuration Files

| File | Purpose |
|---|---|
| `client/vite.config.js` | Configures the React dev server, including the `/api` proxy to `http://localhost:4000` |
| `server/package.json` → `scripts` | Defines `npm run dev` (nodemon) and `npm start` (plain node, used in production) |
| `.gitignore` (repo root) | Excludes `node_modules/`, `.env`, `client/dist` from version control |

## Local Run Checklist

1. `server/.env` filled in with real values.
2. Database schema applied in Neon (`server/src/db/schema.sql`).
3. User seeded (`node src/db/seed.js` from `server/`).
4. Terminal 1: `cd server && npm run dev` → confirms `Server running on http://localhost:4000`.
5. Terminal 2: `cd client && npm run dev` → confirms `Local: http://localhost:5173`.
6. Both terminals must stay open and running at the same time for the app to work locally.
