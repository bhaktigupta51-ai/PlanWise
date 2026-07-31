# SCHEMA.md — Focal

Database schema for PostgreSQL (hosted on Neon). Two tables — deliberately minimal for v1.0.

## Entity Relationship

```mermaid
erDiagram
    USERS ||--o{ ITEMS : owns
    USERS {
        serial id PK
        text username
        text password_hash
    }
    ITEMS {
        serial id PK
        integer user_id FK
        text raw_text
        text type
        date deadline
        boolean completed
        timestamp created_at
    }
```

## Table: `users`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `SERIAL` | `PRIMARY KEY` | |
| `username` | `TEXT` | `UNIQUE NOT NULL` | your single account |
| `password_hash` | `TEXT` | `NOT NULL` | bcrypt hash — plaintext password is never stored |

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL
);
```

## Table: `items`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | `SERIAL` | `PRIMARY KEY` | |
| `user_id` | `INTEGER` | `NOT NULL, REFERENCES users(id) ON DELETE CASCADE` | owner |
| `raw_text` | `TEXT` | `NOT NULL` | exactly what the user typed |
| `type` | `TEXT` | `NOT NULL, CHECK (type IN ('task','note','link'))` | set once by AI at creation, never recomputed |
| `deadline` | `DATE` | nullable | extracted by AI if clearly present in the text |
| `completed` | `BOOLEAN` | `NOT NULL DEFAULT FALSE` | |
| `created_at` | `TIMESTAMP` | `NOT NULL DEFAULT NOW()` | used for "staleness" ordering and focus ranking |

```sql
CREATE TABLE items (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  raw_text TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('task', 'note', 'link')),
  deadline DATE,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_items_user_active ON items (user_id, completed);
```

The index on `(user_id, completed)` speeds up the two most frequent queries — the active items list and the focus data pull — both of which filter on exactly these two columns.

## Validation Against PRD User Stories / Functional Requirements

| FR (from PRD) | Covered by |
|---|---|
| FR-1 — login with seeded account | `users.username` + `users.password_hash` |
| FR-2 — submit free text via quick-add | `items.raw_text` stores it verbatim |
| FR-3 — AI classifies item as Task/Note/Link | `items.type`, constrained via `CHECK` |
| FR-4 — deadline extraction | `items.deadline`, nullable |
| FR-5 — dashboard lists active items, grouped | `items.completed = false` filter + `type` for grouping |
| FR-6 — AI-ranked Today's Focus | Derived at request time from `items` (no dedicated table needed — ranking is not persisted, it's recomputed on demand) |
| FR-7 — mark item complete | `items.completed` |
| FR-8 — delete an item | `DELETE` on `items` row |
| FR-9 / FR-10 | No schema impact — handled in application logic |

No user story requires a third table. A `groups` or `focus_history` table was considered and deliberately excluded — Today's Focus is a computed view, not stored state, which keeps the schema simple and avoids a stale-cache problem.

## Constraints & Integrity Rules

- `ON DELETE CASCADE` on `items.user_id`: if the user row were ever deleted, their items go with it — irrelevant for a single hardcoded user in practice, but correct behavior.
- `type` is restricted via `CHECK` to exactly the three values the whole system understands — an unexpected AI output can never silently corrupt this column, since the fallback logic in `tagItem.js` always resolves to one of the three before insertion.
- `deadline` intentionally uses `DATE`, not `TIMESTAMP` — v1.0 only reasons about which day something is due, not a specific time.
