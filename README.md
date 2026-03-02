# LittleSteps Kindergarten Management System

LittleSteps is being rebuilt into a proper full-stack kindergarten management system for administrators, teachers, and parents.

The repository now contains:

- a React frontend prototype
- a NestJS backend scaffold in [backend](backend)
- project planning and architecture docs in [documentation](documentation)

## Product Scope

The target system covers:

- authentication and role-based access
- student and guardian management
- class and roster management
- daily attendance
- curriculum planning and AI-assisted theme generation
- billing and invoice tracking
- parent-teacher messaging
- admin reporting

## Current State

### Frontend

The current frontend in the repository is still a prototype. It demonstrates:

- role-based views for `ADMIN`, `TEACHER`, and `PARENT`
- student, class, attendance, billing, and curriculum screens
- local-state interactions backed by mock data

Main limitation:

- it is not yet connected to a real backend or database

### Backend

A new NestJS backend scaffold now exists in [backend](backend) with:

- `auth`
- `users`
- `students`
- `classes`
- `attendance`
- `billing`
- `curriculum`
- `messages`
- Prisma configuration and schema

This backend is a foundation layer. It still needs:

- dependency installation
- database migration
- real persistence logic in services
- production auth flows
- frontend API integration

## Repository Structure

```text
.
├─ backend/
│  ├─ prisma/
│  └─ src/
├─ components/
├─ documentation/
├─ services/
├─ views/
├─ index.tsx
└─ types.ts
```

## Key Documentation

- [documentation/project-review.md](documentation/project-review.md)
- [documentation/todo.md](documentation/todo.md)
- [documentation/backend-architecture.md](documentation/backend-architecture.md)
- [documentation/backend-api-map.md](documentation/backend-api-map.md)

## Frontend Run Notes

This frontend currently uses the existing Vite setup in the repository.

Typical local commands:

```bash
npm install
npm run dev
```

Note:

- build validation was not completed in this environment because the current shell reports a `WSL 1 is not supported` Node runtime issue

## Backend Run Notes

After installing backend dependencies:

```bash
cd backend
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate:dev
npm run start:dev
```

Expected local backend URLs:

- API base: `http://localhost:3001/api`
- Swagger docs: `http://localhost:3001/docs`

## Recommended Next Build Order

1. Install and boot the NestJS backend.
2. Connect Prisma to PostgreSQL.
3. Implement real auth and user persistence.
4. Replace frontend mock data screen by screen.
5. Add validation, tests, and CI for both frontend and backend.
