# SETUP.md — PlanWise

Complete installation and setup guide. Follow this top-to-bottom to get the project running locally from scratch (e.g. on a new machine).

## Prerequisites

| Tool | Why | Verify with |
|---|---|---|
| Node.js (LTS or newer) | Runs both the React build tooling and the Express server | `node -v` |
| npm (bundled with Node) | Installs project dependencies | `npm -v` |
| Git | Version control, already connected to GitHub | `git --version` |
| A Neon account (free) | Hosts the PostgreSQL database | N/A — web account |
| An Anthropic account + API key | Powers AI auto-tagging and Today's Focus | N/A — web account |

## 1. Clone the repository

```
git clone https://github.com/bhaktigupta51-ai/PlanWise.git
cd PlanWise
```

## 2. Set up the backend

```
cd server
npm install
```

Create `server/.env` (never committed) with your real values:
```
DATABASE_URL=postgresql://your_neon_connection_string
SESSION_SECRET=any_random_string_you_make_up
ANTHROPIC_API_KEY=sk-ant-your_real_key
PORT=4000
```

Run the database schema once against your Neon database (paste `server/src/db/schema.sql` into Neon's SQL Editor and run it), then seed your single user account:
```
node src/db/seed.js
```

Start the backend:
```
npm run dev
```
Confirm it's working by visiting `http://localhost:4000/api/health` — you should see `{"status":"ok","db":true}`.

## 3. Set up the frontend

In a **separate terminal window** (the backend must stay running):
```
cd client
npm install
npm run dev
```
Open the printed URL (typically `http://localhost:5173`). You should see the PlanWise page displaying the backend health check result.

## 4. Both must run simultaneously

The backend (port 4000) and frontend (port 5173) are two independent processes. Keep **two terminal windows open at once** — one running the server, one running the client — for local development.

## Common Issues

| Problem | Cause | Fix |
|---|---|---|
| `ECONNREFUSED` on seed or health check | `.env` missing, empty, or in the wrong folder | Confirm `.env` sits inside `server/`, not the project root, and contains real (not placeholder) values |
| Vite proxy `ECONNREFUSED` | Backend isn't running | Start the server first, confirm `http://localhost:4000/api/health` works directly before testing through the client |
| `bcrypt` install warnings | npm blocks native build scripts by default | Run `npm rebuild bcrypt` inside `server/` |
| Notepad saves file as `.txt` or in the wrong folder | Wrong working directory, or "Save As" dialog defaults | Always confirm your terminal's current folder with `cd` before opening Notepad on a new file |
