# ARCHITECTURE.md — Focal

System architecture for the v1.0 build. This is the single source of truth for how the pieces fit together — reference this before writing any code.

## 1. Tech Stack (Locked)

| Layer | Choice | Why |
|---|---|---|
| Frontend | React + Vite, plain CSS | Fast dev loop, minimal config, matches intermediate skill level |
| Backend | Node.js + Express | One language across the stack, simple and well-documented |
| Database | PostgreSQL, hosted free on Neon (neon.tech) | Free tier, genuinely persistent (not an ephemeral disk), no credit card required |
| Auth | express-session + bcrypt, single seeded user | v1.0 is single-user — no need for full auth infrastructure |
| AI | Anthropic API (model: `claude-sonnet-5`), server-side only | Powers auto-tagging and Today's Focus ranking; API key never touches the browser |
| Hosting | Render.com free Web Service | One service serves both API and built frontend — free, simple, avoids production CORS issues |
| Source control | GitHub | Already set up (`bhaktigupta51-ai/Focal`) |

## 2. Component Diagram

```mermaid
graph TD
    subgraph Browser
        A[React App - Vite build]
    end

    subgraph "Render Web Service (single process)"
        B[Express Server]
        B1[Auth Routes]
        B2[Items Routes]
        B3[Focus Route]
        B4[Static File Server - client/dist]
    end

    subgraph External Services
        C[(Neon PostgreSQL)]
        D[Anthropic API]
    end

    A -- HTTPS fetch, credentials included --> B
    B --> B1
    B --> B2
    B --> B3
    B --> B4
    B1 -- SQL --> C
    B2 -- SQL --> C
    B3 -- SQL --> C
    B2 -- classify item --> D
    B3 -- rank and group --> D
```

## 3. Request Lifecycle

Every authenticated request follows the same path:

```mermaid
sequenceDiagram
    participant U as Browser
    participant E as Express Server
    participant S as Session Store
    participant DB as Neon Postgres
    participant AI as Anthropic API

    U->>E: fetch /api/... (cookie attached)
    E->>S: check req.session.userId
    alt no valid session
        E-->>U: 401 Unauthorized
    else valid session
        E->>DB: query (scoped to user_id)
        opt AI-dependent route
            E->>AI: POST /v1/messages
            AI-->>E: JSON text response
            E->>E: defensive parse + validate
        end
        DB-->>E: rows
        E-->>U: 200 + JSON body
    end
```

## 4. Data Flow — Quick Add

```mermaid
flowchart LR
    A[User types free text] --> B[POST /api/items]
    B --> C{AI classify}
    C -->|success| D[type + deadline extracted]
    C -->|failure| E["fallback: type=note, deadline=null"]
    D --> F[INSERT into items table]
    E --> F
    F --> G[Return created item to client]
    G --> H[Dashboard renders tagged item]
```

## 5. Data Flow — Today's Focus

```mermaid
flowchart LR
    A[Dashboard loads / Refresh Focus clicked] --> B[GET /api/focus]
    B --> C{Any active items?}
    C -->|no| D["Return empty:true immediately - no AI call"]
    C -->|yes| E[Fetch compact item list from DB]
    E --> F[Send to Anthropic API - group + rank prompt]
    F --> G{Valid JSON response?}
    G -->|yes| H[Validate itemIds against real DB rows]
    G -->|no / error| I["Fallback: sort by nearest deadline, no AI"]
    H --> J[Return groups + ranked focus to client]
    I --> J
```

## 6. AI Interaction Details

- All AI calls happen in `server/src/ai/` and are **never** reachable from the browser — the `ANTHROPIC_API_KEY` lives only in server environment variables.
- Two call sites: `tagItem.js` (one item, on creation) and `getFocus.js` (all active items, on dashboard load / manual refresh — not polled).
- Both call sites use a shared `ai/client.js` helper and both defensively parse the model's JSON response (extract first `{` to last `}`, `JSON.parse` in a try/catch) since the model may occasionally add stray explanatory text despite instructions.
- Both have non-AI fallbacks so a failed AI call never breaks the app: tagging falls back to `{type:"note", deadline:null}`; focus falls back to a simple deadline-sort.

## 7. External Services

| Service | Purpose | Tier | Failure handling |
|---|---|---|---|
| Neon (PostgreSQL) | Persistent data storage | Free | If unreachable, all routes return 500 with a generic error — no silent data loss |
| Anthropic API | Item classification + focus ranking | Usage-billed, low volume for single-user | Fallback logic in both `tagItem.js` and `getFocus.js` (see above) |
| Render | Hosting (API + static frontend) | Free Web Service | N/A — this is the app itself |

## 8. Security Notes (v1.0-appropriate, not enterprise-grade)

- Every `/api/items/*` and `/api/focus` route is behind `requireAuth` session middleware.
- Passwords are bcrypt-hashed, never stored or logged in plaintext.
- Session cookie is `secure: true` and `sameSite: "lax"` in production (Render serves over HTTPS by default).
- All item queries are scoped with `WHERE user_id = $1` — even though v1.0 has one user, this habit prevents any accidental cross-user leakage if extended later.
