# API.md — Focal

Every endpoint required for v1.0. No implementation yet — this is the contract Day 4-5 will build against exactly.

Base path: `/api`. All responses are JSON. All routes except `POST /login` require a valid session cookie.

---

## POST /api/login

**Purpose:** Authenticate the single seeded user and start a session.

**Auth required:** No

**Request body:**
```json
{ "username": "string", "password": "string" }
```

**Validation:**
- Both fields required, non-empty strings.
- Reject with 400 if either is missing.

**Success response — 200:**
```json
{ "ok": true }
```
(Session cookie is set via response headers.)

**Error cases:**
| Status | Condition |
|---|---|
| 400 | Missing username or password |
| 401 | Username not found, or password does not match hash |

---

## POST /api/logout

**Purpose:** Destroy the current session.

**Auth required:** Yes

**Request body:** none

**Success response — 200:**
```json
{ "ok": true }
```

**Error cases:**
| Status | Condition |
|---|---|
| 401 | No active session to destroy |

---

## GET /api/session

**Purpose:** Let the frontend check login state on load (decides whether to show LoginPage or Dashboard).

**Auth required:** No (this route's whole job is to answer that question)

**Success response — 200:**
```json
{ "loggedIn": true }
```
or
```json
{ "loggedIn": false }
```

**Error cases:** None — this route always returns 200.

---

## POST /api/items

**Purpose:** Quick-add — create a new item and have the AI classify it.

**Auth required:** Yes

**Request body:**
```json
{ "text": "string" }
```

**Validation:**
- `text` required, non-empty after trimming.
- Max length: reject anything over ~2000 characters with 400 (protects against pathological AI prompt sizes).

**Success response — 201:**
```json
{
  "id": 14,
  "raw_text": "Finish PRD by Friday",
  "type": "task",
  "deadline": "2026-08-07",
  "completed": false,
  "created_at": "2026-08-03T09:12:00.000Z"
}
```

**Error cases:**
| Status | Condition |
|---|---|
| 400 | Empty or oversized `text` |
| 401 | No valid session |
| 500 | Database insert failed (AI failure alone does NOT cause a 500 — it falls back to `type: "note"`, `deadline: null` per ARCHITECTURE.md) |

---

## GET /api/items

**Purpose:** List all active (non-completed) items for the logged-in user, newest first.

**Auth required:** Yes

**Request:** none (no query params in v1.0 — no pagination needed at this scale)

**Success response — 200:**
```json
[
  { "id": 14, "raw_text": "Finish PRD by Friday", "type": "task", "deadline": "2026-08-07", "completed": false, "created_at": "2026-08-03T09:12:00.000Z" },
  { "id": 13, "raw_text": "https://example.com/article", "type": "link", "deadline": null, "completed": false, "created_at": "2026-08-02T18:03:00.000Z" }
]
```

**Error cases:**
| Status | Condition |
|---|---|
| 401 | No valid session |
| 500 | Database query failed |

---

## PATCH /api/items/:id/complete

**Purpose:** Mark a single item complete.

**Auth required:** Yes

**Request:** `:id` as a URL param; no body.

**Validation:**
- `:id` must be a valid integer.
- The item must belong to the logged-in user (`WHERE id = $1 AND user_id = $2`) — updating 0 rows means either it doesn't exist or isn't yours; treat both as 404.

**Success response — 200:**
```json
{ "ok": true }
```

**Error cases:**
| Status | Condition |
|---|---|
| 400 | `:id` is not a valid integer |
| 401 | No valid session |
| 404 | Item not found, or not owned by this user |

---

## DELETE /api/items/:id

**Purpose:** Permanently delete an item.

**Auth required:** Yes

**Request:** `:id` as a URL param; no body.

**Validation:** Same as PATCH above.

**Success response — 200:**
```json
{ "ok": true }
```

**Error cases:**
| Status | Condition |
|---|---|
| 400 | `:id` is not a valid integer |
| 401 | No valid session |
| 404 | Item not found, or not owned by this user |

---

## GET /api/focus

**Purpose:** Return the AI-ranked "Today's Focus" shortlist plus item groupings.

**Auth required:** Yes

**Request:** none

**Success response — 200 (items exist):**
```json
{
  "empty": false,
  "groups": [
    { "label": "Capstone Project", "itemIds": [14, 9, 3] },
    { "label": "Personal Errands", "itemIds": [11] }
  ],
  "focus": [
    { "itemId": 14, "reason": "Due Friday and directly blocks tomorrow's demo prep" },
    { "itemId": 11, "reason": "Quick task that's been sitting untouched the longest" }
  ]
}
```

**Success response — 200 (no active items):**
```json
{ "empty": true, "groups": [], "focus": [] }
```

**Error cases:**
| Status | Condition |
|---|---|
| 401 | No valid session |
| 200 (not an error) | AI call fails — falls back to a deadline-sorted list per ARCHITECTURE.md rather than erroring |
| 500 | Database query itself failed (distinct from an AI failure) |

---

## Cross-Cutting Rules (apply to every route above)

- **Auth:** enforced via `requireAuth` middleware checking `req.session.userId`; applied to every route except `POST /login` and `GET /session`.
- **Ownership:** every query touching `items` is scoped by `user_id`, sourced from the session — never from a client-supplied field.
- **Error body shape:** all non-2xx responses return `{ "error": "short human-readable message" }` for consistent frontend error handling.
