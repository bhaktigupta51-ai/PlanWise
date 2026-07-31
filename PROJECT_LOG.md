# PROJECT_LOG.md — Focal

A running log of daily progress across the 10-day capstone.

---

## Day 1 — Requirements (Product Discovery)

**Focus:** Discover the right problem and define v1.0 scope.

- Interviewed to identify the problem: tasks/notes/links scattered with no daily view of what matters.
- Defined the core differentiator: AI auto-tags items on capture, AI ranks + groups a daily "Today's Focus."
- Locked scope: single-user, manual entry (no integrations), simple session login, one-screen web app.
- **Deliverables produced:** PRD, 9-Day Implementation Blueprint (Days 2-10), Pitch Deck.

## Day 2 — Design

**Focus:** Turn the PRD into a complete, buildable technical design.

- Created GitHub repository (`bhaktigupta51-ai/Focal`) and initial folder structure (`client/`, `server/`, `docs/`).
- Finalized tech stack: React + Vite, Node/Express, PostgreSQL (Neon), session-based auth, Anthropic API, Render hosting.
- Designed full system architecture (component diagram, request lifecycle, AI interaction flow).
- Designed database schema (`users`, `items`) and validated it against every PRD functional requirement.
- Designed the full API contract — 8 endpoints, each with request/response shape, validation, and error cases.
- Designed the UI: 2 screens only (Login, Dashboard), user flow diagram, low-fidelity wireframes for desktop and phone widths.
- Finalized project folder structure with rationale for every top-level folder.
- **Deliverables produced:** `ARCHITECTURE.md`, `SCHEMA.md`, `API.md`, `UI-WIREFRAMES.md`, `PROJECT-STRUCTURE.md`.
- **Readiness check:** No scope creep found; no blueprint changes required; Day 3 can begin implementation immediately.

---

*(Next entry added at the end of Day 3.)*
