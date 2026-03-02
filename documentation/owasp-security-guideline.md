# OWASP Security Guideline

Last updated: 2026-03-02

## Purpose

This document defines the security baseline for the LittleSteps kindergarten management system using OWASP guidance as the primary reference.

This project handles sensitive data:

- child profiles
- medical information
- emergency contacts
- parent and staff accounts
- billing data
- internal school communications

Because of that, the backend and frontend should be built to at least an OWASP ASVS Level 2 mindset.

## Source Standards

This guideline is based on these OWASP sources:

- OWASP Top 10:2025: https://owasp.org/Top10/2025/
- OWASP API Security Top 10:2023: https://owasp.org/API-Security/editions/2023/en/0x11-t10/
- OWASP ASVS project: https://owasp.org/www-project-application-security-verification-standard/
- OWASP REST Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
- OWASP Password Storage Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

## Security Objectives

The system must protect:

- confidentiality of student and family data
- integrity of attendance, billing, and curriculum records
- availability of teacher/admin workflows
- accountability for sensitive actions

## Project Security Baseline

### 1. Access Control

Primary OWASP risks addressed:

- Broken Access Control
- API1:2023 Broken Object Level Authorization
- API3:2023 Broken Object Property Level Authorization
- API5:2023 Broken Function Level Authorization

Requirements:

- enforce authorization on every backend endpoint
- never trust frontend role filtering as a security boundary
- parent users may only access their linked children and related invoices/messages
- teachers may only access assigned classes, rosters, attendance, and related threads
- admins may access system-wide management features
- perform ownership checks in service logic, not only in controllers
- return `403` for authorized-but-forbidden access and `404` where object existence should not be disclosed

Project rule:

- every query for `student`, `invoice`, `attendance`, `message-thread`, and `message` must be scoped by both identity and role

### 2. Authentication and Session Security

Primary OWASP risks addressed:

- Authentication Failures
- API2:2023 Broken Authentication

Requirements:

- use strong password hashing
- prefer Argon2id if supported; if not, use bcrypt with a strong work factor as a fallback
- store only password hashes, never plaintext passwords
- use short-lived access tokens and longer-lived refresh tokens
- sign JWTs with server-side secrets only
- validate `iss`, `aud`, `exp`, and `nbf` when applicable
- revoke refresh tokens on logout or compromise
- do not place secrets or tokens in frontend source code
- protect admin and teacher accounts with stronger controls and rate limiting

Implementation note:

- the current backend scaffold uses JWT. Before production, token issuance, refresh, revocation, rotation, and password reset flows must be implemented properly.

### 3. Input Validation and Output Handling

Primary OWASP risks addressed:

- Injection
- API10:2023 Unsafe Consumption of APIs

Requirements:

- validate every request body, query, and route param with DTO validation
- reject unexpected fields
- enforce server-side validation even if the frontend validates too
- treat Gemini responses and all third-party API responses as untrusted input
- encode or sanitize user-controlled content before rendering in the frontend
- never build raw SQL queries from user input

Project rule:

- all NestJS controllers must use validated DTOs
- all Prisma access must use typed query builders, not string-built SQL

### 4. Cryptography and Secrets

Primary OWASP risks addressed:

- Cryptographic Failures
- Token and secret exposure concerns in modern app architectures

Requirements:

- use HTTPS for all non-local environments
- do not commit `.env` files or secrets to git
- store API keys and JWT secrets only in environment/configuration systems
- encrypt especially sensitive data at rest where required by policy
- rotate JWT secrets and third-party API keys when compromised or during planned maintenance windows
- minimize exposed personal data in logs, API responses, and error objects

Sensitive fields in this project:

- medical info
- emergency contact data
- email addresses
- invoice/payment records

### 5. Security Misconfiguration

Primary OWASP risks addressed:

- Security Misconfiguration
- API8:2023 Security Misconfiguration
- API9:2023 Improper Inventory Management

Requirements:

- disable debug behavior in production
- keep a documented inventory of API routes and versions
- remove unused endpoints and dead screens
- use secure default headers and strict CORS rules
- allow only required HTTP methods
- document and version public API routes
- do not expose stack traces to clients in production

Recommended backend controls:

- global validation pipe
- centralized exception filter
- `helmet` or equivalent secure headers
- strict CORS allowlist
- rate limiting on auth and sensitive routes

### 6. Logging, Monitoring, and Auditability

Primary OWASP risks addressed:

- Security Logging and Alerting Failures

Requirements:

- log authentication attempts, password resets, permission failures, invoice status changes, attendance edits, and student record updates
- logs must include actor, action, timestamp, target object, and outcome
- never log passwords, JWTs, API keys, or full medical notes unnecessarily
- create audit trails for admin and teacher actions affecting child records
- alerts should exist for repeated failed login attempts and suspicious access patterns

Project rule:

- changes to attendance, billing, student medical data, and class assignments should be auditable

### 7. Availability and Resource Protection

Primary OWASP risks addressed:

- Mishandling of Exceptional Conditions
- API4:2023 Unrestricted Resource Consumption

Requirements:

- set request size limits
- set pagination defaults and maximum page sizes
- rate-limit login, messaging, and AI generation endpoints
- add request timeouts and safe error handling
- ensure failed external dependencies do not crash the API process
- use queues or background jobs later for expensive tasks such as AI generation or receipt creation

### 8. Insecure Design and Workflow Abuse

Primary OWASP risks addressed:

- Insecure Design
- API6:2023 Unrestricted Access to Sensitive Business Flows

Requirements:

- enforce workflow state on the backend
- do not allow invoice state changes from invalid transitions
- do not allow attendance confirmation without valid student/class context
- do not allow parents to trigger staff-only administrative workflows
- do not assume the frontend sequence is the real business control

Project examples:

- invoice flow should be `draft -> pending -> paid/void`
- attendance must be unique per `studentId + date`
- class management actions must require admin privileges

### 9. Software Supply Chain Security

Primary OWASP risks addressed:

- Software Supply Chain Failures
- Software or Data Integrity Failures

Requirements:

- pin and review dependencies regularly
- scan dependencies for known vulnerabilities
- keep Node, NestJS, Prisma, React, and build tooling updated
- restrict who can change CI/CD and deployment configuration
- sign or verify build artifacts if release processes mature later
- do not trust third-party packages or external APIs without review

### 10. Error Handling

Primary OWASP risks addressed:

- Mishandling of Exceptional Conditions

Requirements:

- return consistent error shapes
- do not leak stack traces, SQL details, secrets, or internal paths
- handle database, auth, and external-provider failures gracefully
- provide safe user-facing errors while preserving useful server-side logs

## Backend Implementation Checklist

- use `JwtAuthGuard` and `RolesGuard` on protected routes
- add resource ownership checks inside services
- add pagination and filtering limits on list endpoints
- add rate limiting on `/auth/*`, `/curriculum/generate`, and message posting routes
- validate content types and only accept expected formats
- add centralized exception handling
- add audit logging for student, attendance, invoice, and admin changes
- implement secure password hashing before storing any user credentials
- add token revocation/rotation for refresh tokens
- add secure headers and strict CORS config

## Frontend Implementation Checklist

- never treat hidden buttons or tabs as security
- remove mock-login role switching before production
- avoid storing sensitive tokens in insecure client storage if a safer strategy is available
- sanitize or safely render AI-generated or user-generated content
- show generic error messages to users for security-sensitive failures
- avoid exposing internal identifiers or privileged-only data in UI responses

## AI and Gemini-Specific Rules

Even though Gemini is used for curriculum generation, model output must not be trusted automatically.

Requirements:

- treat AI output as untrusted content
- do not allow AI output to bypass teacher/admin review for sensitive workflows
- never send unnecessary personal student data to the model
- avoid sending medical info, emergency contact data, or billing details to AI providers unless there is a reviewed legal and security basis
- log AI generation requests at a metadata level, but not with sensitive prompt content unless necessary and approved

## Secure Defaults for This Project

These defaults should be adopted:

- ASVS-oriented implementation target: Level 2
- HTTPS required outside local development
- PostgreSQL with least-privilege DB credentials
- JWT access tokens short-lived
- refresh tokens rotated and revocable
- Argon2id preferred for passwords
- strict DTO validation on all write endpoints
- audit logs for sensitive record changes
- role and ownership checks on every protected resource

## Definition of Done for Security-Critical Features

A feature touching auth, students, attendance, billing, messages, or medical data is not done until:

- access control rules are implemented server-side
- DTO validation exists
- error handling is safe
- logs or audit events exist where appropriate
- tests cover allowed and forbidden access paths
- secrets/config are documented

## Immediate Security Tasks for LittleSteps

- replace demo login behavior with real authenticated flows
- implement password hashing and secure credential storage
- add role and ownership enforcement across all backend services
- add refresh-token rotation and revocation
- add audit logging for attendance, billing, and student updates
- add rate limiting for auth and curriculum generation
- document data-retention and privacy rules for child-related records

## Suggested Security Testing

- authorization tests for parent, teacher, and admin roles
- object-level access tests for students, invoices, and message threads
- invalid input tests for all write endpoints
- token expiry and refresh flow tests
- dependency scanning in CI
- manual review of sensitive data exposure in logs and API responses
