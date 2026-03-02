# Frontend to NestJS API Map

Date: 2026-03-02

## Purpose

This document maps the current frontend screens to the backend modules, entities, and endpoints they will need once the project moves to NestJS.

## Landing and Session Entry

Current frontend:

- [Landing](../views/Landing.tsx)

Current state:

- role selection is hardcoded to mock users

Planned backend:

- `POST /auth/login`
- `GET /auth/me`

Entities:

- `User`

Frontend migration:

- replace mock role entry buttons with real login flow
- fetch authenticated user profile after login

## Dashboard

Current frontend:

- [index.tsx](../index.tsx)
- [DashboardStats](../components/DashboardStats.tsx)

Current state:

- all dashboard metrics are hardcoded

Planned backend:

- `GET /dashboard/summary`

Suggested response shape:

- role-specific summary cards
- upcoming class activities
- alerts

Entities:

- derived from `Student`, `AttendanceRecord`, `Invoice`, `ClassActivity`

## Students Screen

Current frontend:

- [Students](../views/Students.tsx)

Planned backend:

- `GET /students`
- `GET /students/:id`
- `POST /students`
- `PATCH /students/:id`

Optional later:

- `GET /parents/:id/students`

Entities:

- `Student`
- `StudentAllergy`
- `User`

Notes:

- parents should only see linked students
- teachers should only see students in assigned classes

## Classes Screen

Current frontend:

- [Classes](../views/Classes.tsx)

Planned backend:

- `GET /classes`
- `GET /classes/:id`
- `POST /classes`
- `PATCH /classes/:id`
- `DELETE /classes/:id`
- `GET /classes/:id/students`
- `GET /classes/:id/activities`
- `POST /classes/:id/activities`
- `DELETE /classes/:id/activities/:activityId`

Entities:

- `Class`
- `ClassActivity`
- `Student`

## Attendance Screen

Current frontend:

- [Attendance](../views/Attendance.tsx)

Planned backend:

- `GET /attendance?date=YYYY-MM-DD&classId=...`
- `PUT /attendance/:studentId/:date`
- `POST /attendance/check-in`
- `POST /attendance/check-out`

Entities:

- `AttendanceRecord`
- `Student`

Important backend rule:

- each student should have a single attendance record per date

## Curriculum Screen

Current frontend:

- [Curriculum](../views/Curriculum.tsx)

Planned backend:

- `GET /curriculum/current`
- `GET /curriculum`
- `POST /curriculum/generate`
- `POST /curriculum`

Entities:

- `CurriculumTheme`

Notes:

- `POST /curriculum/generate` should call Gemini from the backend
- frontend should not hold direct provider logic long-term

## Billing Screen

Current frontend:

- [Billing](../views/Billing.tsx)

Planned backend:

- `GET /billing/summary`
- `GET /billing/invoices`
- `GET /billing/invoices/:id`
- `POST /billing/invoices`
- `PATCH /billing/invoices/:id`
- `POST /billing/invoices/:id/mark-paid`
- `GET /billing/invoices/:id/receipt`

Entities:

- `Invoice`

Notes:

- parent users should only access invoices tied to their child

## Messages Screen

Current frontend:

- [Messages](../views/Messages.tsx)

Current state:

- exists in code but is not wired into navigation

Planned backend if feature is kept:

- `GET /message-threads`
- `GET /message-threads/:id/messages`
- `POST /message-threads`
- `POST /message-threads/:id/messages`

Entities:

- `MessageThread`
- `Message`

## Cross-Cutting API Concerns

### Auth

- use JWT bearer auth for protected routes
- expose role info in `GET /auth/me`

### Validation

- validate request DTOs in NestJS controllers
- reject unauthorized resource access in services

### Pagination

- add pagination to `GET /students`, `GET /classes`, `GET /billing/invoices`, and `GET /message-threads`

### Error Handling

- return consistent error shape:

```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

## Recommended First API Milestone

Implement these first:

1. `POST /auth/login`
2. `GET /auth/me`
3. `GET /students`
4. `GET /classes`
5. `GET /attendance?date=...`
6. `PUT /attendance/:studentId/:date`

That milestone is enough to start replacing the riskiest mock-data flows in the current frontend.
