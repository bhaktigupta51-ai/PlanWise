# UI-WIREFRAMES.md — Focal

Two screens, one flow. Every screen exists for a reason — there is deliberately no third screen in v1.0.

## 1. User Flow Diagram

```mermaid
flowchart TD
    A[Open app] --> B{Session valid?}
    B -->|No| C[Login Screen]
    B -->|Yes| D[Dashboard]
    C -->|Correct credentials| D
    C -->|Wrong credentials| C
    D --> E[Type in Quick Add Bar]
    E --> F[Item appears tagged]
    D --> G[View Today's Focus]
    G --> H[Refresh Focus]
    D --> I[Complete or Delete an item]
    I --> D
    D --> J[Logout]
    J --> C
```

## 2. Screen Flow (only two screens)

| Screen | Purpose | Reachable from |
|---|---|---|
| **Login** | Authenticate the single user | App load (if no valid session); after Logout |
| **Dashboard** | Quick-add + Today's Focus + grouped item list — the entire product experience | After successful login |

No settings screen, no onboarding flow, no separate "add item" page — every one of those would be a screen without a corresponding v1.0 requirement (see PRD Section 6, Explicitly Out of Scope).

## 3. Wireframe — Login Screen (low fidelity)

```
┌──────────────────────────────────────────┐
│                                            │
│                                            │
│              F O C A L                    │
│     What matters today, at a glance.      │
│                                            │
│        ┌──────────────────────────┐       │
│        │ Username                 │       │
│        └──────────────────────────┘       │
│        ┌──────────────────────────┐       │
│        │ Password                 │       │
│        └──────────────────────────┘       │
│                                            │
│        ┌──────────────────────────┐       │
│        │        Log In            │       │
│        └──────────────────────────┘       │
│                                            │
│        (error message shows here          │
│         if login fails)                   │
│                                            │
└──────────────────────────────────────────┘
```

## 4. Wireframe — Dashboard (desktop width)

```
┌──────────────────────────────────────────────────────────┐
│  FOCAL                                          [Logout]  │
├──────────────────────────────────────────────────────────┤
│ ┌────────────────────────────────────────────┐ [Add]     │  <- Quick Add Bar (sticky top)
│ │ Type a task, note, or link and hit Enter…   │           │
│ └────────────────────────────────────────────┘           │
├──────────────────────────────────────────────────────────┤
│  ★ TODAY'S FOCUS                          [Refresh Focus] │  <- prominent panel, tinted background
│  ─────────────────────────────────────────────────────    │
│  1. Finish PRD  — due Friday, blocks tomorrow's demo prep  │
│  2. Call mom    — quick task, sitting untouched longest    │
│  3. Read article — related to your capstone research       │
├──────────────────────────────────────────────────────────┤
│  TASKS                    NOTES                 LINKS      │
│  ☐ Finish PRD  [✓][🗑]     • Idea: v2 nudges     example.com│
│  ☐ Call mom    [✓][🗑]     • Meeting notes  [🗑]  [✓][🗑]    │
│                                                              │
└──────────────────────────────────────────────────────────┘
```

## 5. Wireframe — Dashboard (phone width, stacked)

```
┌───────────────────────┐
│ FOCAL         [Logout]│
├───────────────────────┤
│ ┌───────────────────┐ │
│ │ Quick add…    [+] │ │
│ └───────────────────┘ │
├───────────────────────┤
│ ★ TODAY'S FOCUS       │
│  [Refresh]            │
│ 1. Finish PRD…        │
│ 2. Call mom…          │
│ 3. Read article…      │
├───────────────────────┤
│ TASKS                 │
│ ☐ Finish PRD  [✓][🗑]  │
│ ☐ Call mom    [✓][🗑]  │
├───────────────────────┤
│ NOTES                 │
│ • Idea: v2 nudges     │
├───────────────────────┤
│ LINKS                 │
│ example.com   [✓][🗑]  │
└───────────────────────┘
```

Sections stack vertically instead of side-by-side below ~600px width; the quick-add bar and Today's Focus panel stay at the top in both layouts since they're the highest-value real estate.

## 6. Navigation

There is no navigation menu. Navigation is limited to:
- **Logout** (top-right, always visible on Dashboard) → returns to Login.
- **Refresh Focus** (within the Today's Focus panel) → re-fetches, stays on Dashboard.
- Item action buttons (**complete**, **delete**) → update state in place, stay on Dashboard.

This is intentional: a single-user, single-purpose tool doesn't need a nav bar, and adding one would be scope creep with no PRD requirement behind it.
