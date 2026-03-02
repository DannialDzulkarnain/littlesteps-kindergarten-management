# Project Review

Review date: 2026-03-02

## Scope

This review covers the current React + Vite prototype in this repository, with emphasis on:

- build and runtime reliability
- feature completeness
- maintainability
- documentation quality

## High-Priority Findings

### 1. Attendance updates overwrite historical records instead of creating a record for the current day

File reference: `/views/Attendance.tsx`

- `toggleStatus` looks up an existing entry only by `studentId`.
- If a student already has any prior attendance record, the code mutates that record regardless of `date`.
- The table also reads the first matching record by `studentId`, so older data can be displayed as if it were today.

Relevant lines:

- `views/Attendance.tsx:11`
- `views/Attendance.tsx:13`
- `views/Attendance.tsx:15`
- `views/Attendance.tsx:66`

Impact:

- historical attendance becomes unreliable
- daily attendance can show stale data
- this blocks any move from demo data to real reporting

### 2. Curriculum generation has no failure recovery and can leave the UI stuck in loading state

File reference: `/views/Curriculum.tsx`

- `handleGenerate` awaits `generateCurriculumTheme(topic)` without `try/catch/finally`.
- If the Gemini request throws, `setIsLoading(false)` is never reached.
- The user gets no visible error state or retry guidance.

Relevant lines:

- `views/Curriculum.tsx:12`
- `views/Curriculum.tsx:15`
- `views/Curriculum.tsx:24`

Impact:

- broken AI requests degrade the whole screen
- the loading button can remain disabled after a failed request

### 3. Admin navigation exposes a Settings page that does not exist

File references:

- `/constants.tsx`
- `/index.tsx`

- The sidebar includes a `settings` navigation item for admins.
- The main app switch does not handle `settings`.
- Clicking the menu item drops the user into the generic fallback placeholder.

Relevant lines:

- `constants.tsx:33`
- `index.tsx:37`
- `index.tsx:118`

Impact:

- broken admin path
- misleading navigation for the highest-privilege user flow

## Medium-Priority Findings

### 4. `index.html` references a stylesheet that does not exist

File reference: `/index.html`

- The document links to `/index.css`, but no `index.css` file exists in the repository.

Relevant line:

- `index.html:27`

Impact:

- guaranteed 404 request in the browser
- makes the asset pipeline look incomplete

### 5. Environment-variable handling is brittle and mixes AI Studio patterns with Vite patterns

File references:

- `/services/geminiService.ts`
- `/vite.config.ts`
- `/README.md`

- The service reads `process.env.API_KEY`.
- The README instructs developers to set `GEMINI_API_KEY`.
- `vite.config.ts` works around this by string-replacing both `process.env.API_KEY` and `process.env.GEMINI_API_KEY`.
- This is functional as a prototype, but it is not the normal Vite approach and will be confusing to maintain.

Relevant lines:

- `services/geminiService.ts:5`
- `services/geminiService.ts:32`
- `vite.config.ts:13`
- `README.md:18`

Impact:

- confusing local setup
- harder future migration to typed env access
- greater chance of broken configuration during deployment

### 6. The repository contains a Messages screen that is unreachable

File references:

- `/views/Messages.tsx`
- `/constants.tsx`
- `/index.tsx`

- A full `Messages` view exists.
- There is no navigation item for it.
- The root switch never renders it.

Relevant lines:

- `views/Messages.tsx:6`
- `constants.tsx:26`
- `index.tsx:37`

Impact:

- dead code increases maintenance surface
- unclear whether messaging is planned, abandoned, or accidentally omitted

## Low-Priority Findings

### 7. The README is still the generic AI Studio export and does not describe the actual project

File reference: `/README.md`

- The current README explains how to run an AI Studio app, but not the LittleSteps product, feature set, roles, architecture, or limitations.

Relevant lines:

- `README.md:5`
- `README.md:7`
- `README.md:9`

Impact:

- onboarding is weaker than it should be
- contributors must infer the product from code

### 8. The app is currently a frontend prototype with mostly local state and mock data

Representative file references:

- `/services/mockData.ts`
- `/views/Students.tsx`
- `/views/Classes.tsx`
- `/views/Billing.tsx`

Notes:

- most actions update local component state only
- no persistence layer exists
- billing actions are presentational only
- role flows are demo-oriented rather than production-ready

This is acceptable for a prototype, but it should be documented explicitly.

## Validation Notes

- Attempted command: `npm run build`
- Result: could not validate build output in this environment because Node exited immediately with `WSL 1 is not supported. Please upgrade to WSL 2 or above.`

## Overall Assessment

The project is a clean, visually coherent prototype with clear role-based intent for parents, teachers, and admins. The main gaps are not visual quality; they are reliability and completeness. Before adding more features, the highest-value work is fixing attendance correctness, hardening the AI flow, cleaning up configuration, and aligning navigation with implemented screens.
