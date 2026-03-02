# Project To-Do List

Last updated: 2026-03-02

## Immediate

- Adopt [OWASP security guideline](./owasp-security-guideline.md) as the baseline for backend and frontend work.
- Target OWASP ASVS Level 2 for the authenticated application surface.
- Create the NestJS backend workspace and module skeleton.
- Choose PostgreSQL + Prisma as the initial backend persistence stack.
- Fix attendance state to read and write records by `studentId + date`, not `studentId` alone.
- Add `try/catch/finally` and a visible error message for curriculum generation failures.
- Either implement an admin settings screen or remove the `Settings` navigation item until it exists.
- Remove the missing `/index.css` reference or add the file intentionally.
- Standardize environment variable usage around a single Vite-compatible key.

## Short Term

- Replace generic AI Studio README content with real project documentation.
- Decide whether `views/Messages.tsx` is a real feature. If yes, wire it into navigation. If no, remove it.
- Add a small shared app shell or route map so screen availability is explicit and easier to maintain.
- Replace `Math.random()` IDs with deterministic temporary IDs or proper backend-generated IDs.
- Add loading, empty, and error states to every data-heavy screen.

## Product and Data

- Define the core data model for users, students, attendance, classes, invoices, and curriculum themes.
- Introduce a real persistence layer for student, class, attendance, and billing changes.
- Separate teacher, parent, and admin capabilities into clearer permissions instead of purely UI-based role filtering.
- Add audit-safe handling for medical info, allergies, and emergency contact data.
- Clarify which dashboard numbers are mock placeholders versus real metrics.

## Frontend Quality

- Move styling away from runtime Tailwind CDN usage into a normal app stylesheet setup.
- Add a dedicated design token layer for colors, spacing, and typography instead of mixing constants and inline classes.
- Improve accessibility on icon-only buttons with labels where needed.
- Review responsive behavior for data tables and modals on narrow mobile screens.

## Engineering

- Add backend API documentation and keep it aligned with the frontend screens.
- Add automated authorization and object-level access tests aligned with OWASP API Security guidance.
- Add dependency and secret scanning to CI.
- Add linting and a consistent formatting setup.
- Add a test baseline for the most important behaviors:
  - attendance updates
  - curriculum generation error handling
  - role-based navigation
  - admin-only actions
- Add a simple CI check for install, typecheck, and build.
- Document the expected local environment, especially Node version and WSL requirements.

## Later

- Introduce routing instead of a single tab-based app shell.
- Add authentication and real user sessions.
- Add invoice generation, payment tracking, and receipt download flows.
- Add messaging with real conversation state and send actions.
- Add class planner persistence and teacher activity history.
