# Project Suggestions

Last updated: 2026-03-02

## Purpose

This document captures practical suggestions after scanning the current frontend prototype, backend scaffold, and project documentation.

The goal is not to list every possible idea. The goal is to identify the highest-value work that will turn this repository into a production-ready kindergarten management system.

## Overall Assessment

The repository now has a better structure than a pure prototype:

- the frontend already expresses the main product areas
- the backend scaffold establishes the correct module boundaries
- the documentation is moving in the right direction

The biggest gap is execution depth. Many important parts exist only as placeholders:

- frontend flows still depend on mock data
- backend services still return hardcoded objects
- authentication is still demo-only
- operational basics such as testing, CI, and production hardening are still missing

## Highest-Priority Suggestions

### 1. Replace demo authentication before doing more feature work

Why:

- the current backend login flow returns an admin token for any submitted credentials
- this makes all later permission work misleading until real auth exists

Relevant files:

- `backend/src/auth/auth.service.ts`
- `backend/src/auth/auth.controller.ts`

What to do:

- persist real users in PostgreSQL
- hash passwords before storage
- validate credentials against stored users
- issue refresh tokens tied to a database-backed session or token store
- add logout and password reset flows
- lock down default admin bootstrap behavior

### 2. Move backend services from stub responses to Prisma-backed persistence

Why:

- the current backend shape is good, but most services still return hardcoded objects
- the system cannot be integrated meaningfully until the backend owns the real data lifecycle

Relevant files:

- `backend/src/students/students.service.ts`
- `backend/src/users/users.service.ts`
- `backend/src/classes/classes.service.ts`
- `backend/src/attendance/attendance.service.ts`
- `backend/src/billing/billing.service.ts`
- `backend/src/curriculum/curriculum.service.ts`
- `backend/src/messages/messages.service.ts`

What to do:

- inject `PrismaService` into each domain service
- implement CRUD against the Prisma schema
- add proper not-found and forbidden handling
- map DTOs to stable response models
- stop returning demo IDs such as `new-student` and `new-user`

### 3. Make attendance one of the first real end-to-end flows

Why:

- attendance is a daily operational feature
- the frontend attendance logic is currently incorrect for historical records
- the backend schema already models the correct uniqueness rule

Relevant files:

- `views/Attendance.tsx`
- `backend/prisma/schema.prisma`
- `backend/src/attendance/attendance.service.ts`

What to do:

- switch frontend attendance reads/writes to the backend
- query attendance by both `studentId` and `date`
- preserve history instead of mutating the first matching record
- add check-in/check-out validation
- add audit logging for attendance changes

### 4. Centralize AI usage in the backend and remove direct provider logic from the frontend

Why:

- the frontend still calls Gemini directly
- the backend already has a curriculum module and provider boundary
- direct frontend provider calls are harder to secure and observe

Relevant files:

- `services/geminiService.ts`
- `views/Curriculum.tsx`
- `backend/src/curriculum/providers/gemini.provider.ts`

What to do:

- route all curriculum generation through `POST /api/curriculum/generate`
- move prompt construction and response validation into the backend
- add retries, timeouts, and safe failure messages
- store generated themes only after teacher/admin confirmation

### 5. Stop relying on browser-CDN app plumbing for the frontend

Why:

- the frontend is a Vite app but still includes CDN Tailwind and importmap-based package loading in `index.html`
- there is also a missing `index.css` reference
- this setup is brittle and makes builds harder to reason about

Relevant files:

- `index.html`
- `vite.config.ts`
- `package.json`

What to do:

- move styling into a normal Vite/Tailwind build pipeline
- remove importmap-based dependency loading from `index.html`
- add the missing CSS intentionally or remove the reference
- standardize environment handling with `import.meta.env` on the frontend and `ConfigModule` on the backend

## Product Suggestions

### Parent experience

- add a dedicated child timeline page combining attendance, meals, activities, incidents, and invoices
- add notifications for due invoices, attendance anomalies, and teacher messages
- add downloadable progress reports and receipts

### Teacher experience

- add a daily classroom dashboard with attendance, upcoming activities, and quick student alerts
- add a student note/observation workflow tied to progress reporting
- add class planner templates and reusable weekly schedules

### Admin experience

- add user management with onboarding and deactivation flows
- add room/class capacity monitoring
- add financial summary reporting by month, class, and student
- add compliance-oriented audit views for medical and attendance changes

## Architecture Suggestions

### Introduce a proper API client in the frontend

Why:

- the frontend is still tab-based and local-state driven
- once backend integration starts, direct fetch logic in views will become hard to maintain

What to do:

- create a shared API client layer
- centralize auth token handling
- centralize error mapping
- introduce screen-level data hooks or query abstractions

### Separate domain types from UI types

Why:

- current frontend types are still prototype-oriented
- backend responses will evolve independently

What to do:

- define API response types separately from presentation-specific types
- introduce request/response contracts for students, classes, attendance, invoices, and curriculum

### Add routing

Why:

- the app is still a single-state shell with tab switching
- proper auth, deep linking, and guarded screens will be easier with routing

Relevant file:

- `index.tsx`

What to do:

- add a router
- separate public pages from protected app areas
- add route guards by role
- move each feature into a dedicated route segment

## Security Suggestions

These build on the existing OWASP document rather than replacing it.

### Add production middleware and operational protections

Relevant files:

- `backend/src/main.ts`
- `documentation/owasp-security-guideline.md`

What to do:

- add `helmet`
- add rate limiting
- add centralized exception filtering
- reduce Swagger exposure outside development or restrict it
- add structured logging with request correlation IDs

### Add resource-level authorization tests

Why:

- role decorators alone are not enough
- the real risk in this domain is object-level access to child, billing, and medical data

What to do:

- write tests proving parents cannot access other parents' children
- write tests proving teachers cannot edit classes they do not own
- write tests proving invoice and message thread access is correctly scoped

## Quality and Delivery Suggestions

### Add a real testing baseline

Relevant files:

- `package.json`
- `backend/package.json`

Current issue:

- the frontend has no lint or test scripts
- the backend declares a lint script but does not currently declare ESLint tooling

What to do:

- add ESLint and Prettier to frontend and backend
- add unit tests for services and guards
- add integration tests for auth, students, attendance, and billing
- add a small end-to-end test suite for the main user flows

### Add CI

What to do:

- run install, lint, typecheck, and test in CI
- add dependency scanning
- add secret scanning
- fail builds on schema drift or type errors

### Add seed data

Why:

- realistic development and demos will be much easier with seeded classes, users, students, invoices, and attendance data

What to do:

- add Prisma seed scripts
- include separate dev/demo datasets
- avoid mixing seed logic with production bootstrap logic

## Documentation Suggestions

### Add implementation-status tracking

Why:

- the repo now has architecture docs, but contributors still need a single view of what is scaffolded, in progress, or production-ready

What to do:

- create a `status.md` document
- track each module as `prototype`, `scaffolded`, `integrated`, or `production-ready`

### Add API contract examples

What to do:

- document sample requests and responses for auth, students, attendance, and billing
- keep them aligned with Swagger once endpoints become real

## Suggested Build Order

### Phase 1

- implement real auth
- implement Prisma-backed users and students
- implement classes and attendance persistence
- connect frontend attendance and students flows

### Phase 2

- implement billing workflows
- implement curriculum generation through the backend
- add route-based frontend architecture
- add audit logging and security middleware

### Phase 3

- implement messaging if confirmed in scope
- add reporting and analytics
- improve parent and teacher workflows
- add CI, test coverage targets, and deployment automation

## Summary

The right next move is not adding more screens. The right next move is turning the current architecture into real working flows:

1. real auth
2. real database-backed services
3. attendance and student management integration
4. frontend cleanup around routing, API access, and build tooling
5. testing, CI, and security hardening
