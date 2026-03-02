# LittleSteps Backend

NestJS backend scaffold for the LittleSteps kindergarten management system.

## Planned Modules

- `auth`
- `users`
- `students`
- `classes`
- `attendance`
- `billing`
- `curriculum`
- `messages`
- `prisma`

## Run Later

1. Copy `.env.example` to `.env`.
2. Install dependencies with `npm install`.
3. Generate Prisma client with `npm run prisma:generate`.
4. Run database migrations with `npm run prisma:migrate:dev`.
5. Start the API with `npm run start:dev`.

## Notes

- API prefix: `/api`
- Swagger docs path: `/docs`
- Current code is a scaffold and still needs persistence and real auth integration.
