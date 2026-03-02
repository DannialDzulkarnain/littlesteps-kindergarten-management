# NestJS Backend Architecture

Date: 2026-03-02

## Goal

Build a NestJS backend that can replace the current mock-data frontend with:

- role-based authentication
- persistent student, class, attendance, and billing data
- curriculum generation via Gemini
- a cleaner API contract for parent, teacher, and admin flows

## Recommended Stack

- NestJS
- PostgreSQL
- Prisma ORM
- JWT authentication with Passport
- `class-validator` and `class-transformer`
- Swagger for API docs
- `@nestjs/config` for environment handling
- `bcrypt` for password hashing
- optional Redis later for caching and rate limiting

## Recommended Project Structure

```text
backend/
  src/
    app.module.ts
    main.ts
    common/
      decorators/
      guards/
      interceptors/
      filters/
      pipes/
      enums/
    config/
      env.validation.ts
    prisma/
      prisma.module.ts
      prisma.service.ts
    auth/
      auth.module.ts
      auth.controller.ts
      auth.service.ts
      dto/
      strategies/
    dashboard/
      dashboard.module.ts
      dashboard.controller.ts
      dashboard.service.ts
    users/
      users.module.ts
      users.controller.ts
      users.service.ts
      dto/
    students/
      students.module.ts
      students.controller.ts
      students.service.ts
      dto/
    classes/
      classes.module.ts
      classes.controller.ts
      classes.service.ts
      dto/
    attendance/
      attendance.module.ts
      attendance.controller.ts
      attendance.service.ts
      dto/
    billing/
      billing.module.ts
      billing.controller.ts
      billing.service.ts
      dto/
    curriculum/
      curriculum.module.ts
      curriculum.controller.ts
      curriculum.service.ts
      dto/
      providers/
    messages/
      messages.module.ts
      messages.controller.ts
      messages.service.ts
      dto/
```

## Core Modules

### AuthModule

Responsibilities:

- login
- JWT issuing and refresh flow
- role guards
- current-user endpoint

Recommended endpoints:

- `POST /auth/login`
- `POST /auth/refresh`
- `GET /auth/me`

### UsersModule

Responsibilities:

- user profiles
- admin-managed staff and parent accounts
- role assignment

Primary roles:

- `ADMIN`
- `TEACHER`
- `PARENT`

### DashboardModule

Responsibilities:

- role-aware dashboard summary
- top-level metrics
- alerts
- upcoming activities

Recommended endpoint:

- `GET /dashboard/summary`

### StudentsModule

Responsibilities:

- student records
- guardian linkage
- medical info
- allergy tracking
- emergency contacts

Notes:

- model guardians separately later if multiple parents/guardians are needed
- keep sensitive data access restricted to authorized staff and linked parents

### ClassesModule

Responsibilities:

- classes
- teacher assignment
- student roster membership
- class planner activities

### AttendanceModule

Responsibilities:

- daily attendance records
- check-in and check-out times
- daily rollup queries

Important rule:

- enforce uniqueness on `studentId + date`

This directly fixes the correctness issue identified in the frontend review.

### BillingModule

Responsibilities:

- invoices
- payment status
- due dates
- receipts

Future additions:

- payment provider integration
- transaction ledger
- downloadable receipt files

### CurriculumModule

Responsibilities:

- saved curriculum themes
- AI-generated curriculum suggestions
- teacher/admin approval before publication if needed

Recommendation:

- keep Gemini integration inside this module behind a provider interface so the app is not tightly coupled to one AI client

### MessagesModule

Responsibilities:

- parent-teacher conversation threads
- messages
- attachments later if needed

This should remain optional until the feature is clearly in scope.

## Suggested Data Model

### User

- `id`
- `email`
- `passwordHash`
- `fullName`
- `role`
- `avatarUrl`
- `isActive`
- `createdAt`
- `updatedAt`

### Student

- `id`
- `fullName`
- `dateOfBirth`
- `classId`
- `primaryParentId`
- `medicalInfo`
- `emergencyContactName`
- `emergencyContactPhone`
- `avatarUrl`
- `createdAt`
- `updatedAt`

### StudentAllergy

- `id`
- `studentId`
- `label`

### Class

- `id`
- `name`
- `teacherId`
- `capacity`
- `createdAt`
- `updatedAt`

### ClassActivity

- `id`
- `classId`
- `title`
- `type`
- `description`
- `scheduledAt`
- `createdByUserId`

### AttendanceRecord

- `id`
- `studentId`
- `date`
- `status`
- `checkInAt`
- `checkOutAt`
- `markedByUserId`
- `notes`

Constraint:

- unique index on `studentId, date`

### Invoice

- `id`
- `studentId`
- `description`
- `amount`
- `currency`
- `dueDate`
- `status`
- `issuedAt`
- `paidAt`

### CurriculumTheme

- `id`
- `weekNumber`
- `title`
- `goals`
- `activities`
- `source`
- `createdByUserId`
- `createdAt`

### MessageThread

- `id`
- `studentId`
- `teacherId`
- `parentId`
- `lastMessageAt`

### Message

- `id`
- `threadId`
- `senderUserId`
- `body`
- `createdAt`
- `readAt`

## Security and Access Rules

- `ADMIN`: full access to users, classes, students, billing, curriculum
- `TEACHER`: access only to assigned classes, their students, attendance, curriculum creation, and message threads tied to their class/students
- `PARENT`: access only to their linked child records, invoices, attendance summaries, curriculum visibility, and their own message threads

Recommended NestJS patterns:

- `JwtAuthGuard` for authenticated routes
- `RolesGuard` plus a `@Roles()` decorator
- resource-level ownership checks in services, not only controllers

## Validation Rules Worth Enforcing Early

- unique email for users
- valid enum values for roles, attendance status, invoice status, and activity type
- attendance uniqueness per student per day
- class capacity must be positive
- invoice amount must be non-negative
- parent users should only read linked student records

## Environment Variables

Recommended backend env keys:

- `PORT`
- `DATABASE_URL`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `GEMINI_API_KEY`
- `CORS_ORIGIN`

Do not keep the current frontend workaround pattern of mixing `API_KEY` and `GEMINI_API_KEY`.

## Delivery Order

### Phase 1

- scaffold NestJS app
- configure Prisma and PostgreSQL
- implement auth and users
- implement students and classes

### Phase 2

- implement attendance with correct uniqueness constraints
- replace frontend attendance mock flow with API calls
- implement billing read endpoints

### Phase 3

- implement curriculum persistence and Gemini integration
- add audit logging for sensitive changes
- decide whether messaging is in scope before building it

## Notes for This Frontend

The current frontend is still a local-state prototype. The safest migration path is screen-by-screen replacement:

1. auth and current user
2. students and classes
3. attendance
4. billing
5. curriculum
6. messaging if kept
