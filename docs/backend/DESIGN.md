# Backend design and validation contract

Status: proposed implementation specification, 2026-09-15.

## High-level architecture

```mermaid
flowchart TD
  V[Public Next.js pages] --> API[Separate Fastify API]
  A[Next.js admin screens] --> AUTH[Supabase Auth]
  A -->|Bearer access token| API
  API --> GUARD[Verified identity and active-admin guard]
  GUARD --> SVC[Package and image services]
  SVC --> ORM[Drizzle repositories]
  ORM --> DB[Supabase PostgreSQL]
  SVC --> ST[Private Supabase Storage]
  SVC --> LOG[Redacted logs and audit events]
```

The backend is an independent Node service, initially in `backend/`, with its own package, PostgreSQL migration configuration, build, and environment settings. Existing frontend and Cloudflare/D1 scaffold are not implicitly migrated or removed.

## Component responsibilities

| Module | Responsibility |
| --- | --- |
| configuration | Validate environment on startup; fail closed for missing secrets/origins |
| auth | Verify signature, expiry, issuer/audience through supported Supabase verification; check active admin on every admin request |
| routes/contracts | Static request and response JSON schemas, bounded parsing, consistent errors |
| package service | Publication rules, allowed transitions, transactions, optimistic concurrency |
| image service | Decode/re-encode checks, storage operations, ready state, cleanup retries |
| repositories | Parameterized Drizzle queries and transaction-scoped persistence |
| audit/observability | Minimal mutation audit, correlation IDs, sanitized operational events |

## Database design

UUID primary keys, UTC `timestamptz` timestamps, explicit foreign keys and deletion behavior. Use PostgreSQL Drizzle table definitions and reviewed migration files.

| Table | Columns and constraints |
| --- | --- |
| `admin_users` | `user_id` PK/FK to `auth.users`, `is_active`, `created_at`; runtime role can read but cannot grant/change admin membership |
| `destinations` | `id`, unique `slug`, `name`, `description`; restrict deletion while packages reference it |
| `packages` | `id`, unique `slug`, `destination_id` FK, name/summary/description, duration minutes, schedule text, `price_amount numeric(8,2)`, currency, price unit/note, featured, status, `version`, creator/updater user FKs, timestamps; numeric/enum/length checks |
| `package_images` | `id`, `package_id` FK, unique storage path, alt text, sort order, cover boolean, state (`pending`, `ready`, `deleting`), mime type, byte count, dimensions, timestamps |
| `package_items` | `id`, `package_id` FK, type (`inclusion`, `exclusion`, `highlight`), text, sort order; bounded text and nonnegative order |
| `audit_events` | `id`, actor identifier, action, package identifier, request ID, timestamp, minimal changed-field names; append-only to runtime role |
| `idempotency_keys` | actor, route scope, key, request hash, result reference/status, expiry; unique actor/scope/key |
| `storage_cleanup_jobs` | object path, operation, attempt count, next attempt, last error code; durable retry queue for object cleanup |

Index package status/destination and stable list sort columns, all child package IDs, and cleanup job due times. Partial unique index enforces at most one ready cover image per package. Per-package image count and publication preconditions are enforced under a package row lock. Optimistic version checking rejects stale saves. Do not expose hard package deletion in phase one; archive it. This avoids orphaning files through SQL cascade deletion. Preserve audit records when an actor is removed.

Runtime database login is a dedicated non-owner role with only necessary schema/table permissions and no DDL/BYPASSRLS. Application tables reside in a backend-only schema not exposed by the Data API; revoke anonymous/authenticated/public access. Use RLS with explicit policies for that runtime role as defense in depth, tested against actual credentials. Direct Drizzle connections do not automatically carry Supabase end-user identity; the API guard and publication filters remain mandatory. Migration/admin credentials are separate and never used for routine requests.

## Validation before saving

1. Apply request size/time limits and route-specific rate limits. Admin routes verify identity and active membership before expensive processing.
2. Validate a developer-defined JSON schema: required keys, strict types, allowed fields, lengths, enums and ranges. Reject unknown fields; do not silently accept privilege fields. Do not compile schemas supplied by users.
3. Normalize permitted strings consistently (trim and canonical lowercase slug); reject unsupported formats. Do not silently truncate input. Validate prices as decimal strings with at most two fractional digits to avoid floating-point ambiguity.
4. In the service layer, validate destination existence, current package version, requested transition, image ownership and readiness, and publication completeness. Database reads happen here, outside the initial schema validator.
5. Inside a database transaction, lock the package when needed, repeat concurrency-sensitive checks, perform parameterized writes, and insert the audit/idempotency record. Database UNIQUE/FK/CHECK constraints are the final protection against races.
6. Commit only if all database work succeeds. Return an allowlisted response schema. Invalid package requests leave no business records; security logs may still record the rejected request.

Client validation provides immediate feedback but is never trusted by the API. Validate PATCH requests against the merged current record, not only the submitted subset. Creator/updater IDs are derived from verified identity, not accepted from request bodies.

## API contracts

All routes are under `/api/v1`. Public reads always filter published status. Admin routes always invoke the shared guard. Pagination defaults to 20 and caps at 50; sorting/filtering is allowlisted.

| Method/path | Request | Result |
| --- | --- | --- |
| GET `/packages` | bounded destination/page/limit query | 200 list plus pagination/count metadata |
| GET `/packages/:slug` | validated slug | 200 published details or 404 |
| GET `/admin/packages` | bounded pagination/status filters | 200 admin list |
| GET `/admin/packages/:id` | UUID | 200 editable record and version |
| POST `/admin/packages` | editable fields; `Idempotency-Key` header | 201 new draft and version |
| PATCH `/admin/packages/:id` | writable fields and expected version; optional status transition | 200 updated record/version |
| POST `/admin/packages/:id/images` | single bounded multipart image and alt text; idempotency key | 201 validated ready metadata |
| PATCH `/admin/packages/:id/images/:imageId` | alt/order/cover and expected package version | 200 updated metadata/version |
| DELETE `/admin/packages/:id/images/:imageId` | expected version | 202 if cleanup pending, 204 when complete |

Representative create request (draft defaults on the server):

```json
{"name":"Ancient Anuradhapura","slug":"ancient-anuradhapura","destinationId":"<uuid>","summary":"Guided tour of ancient sites.","description":"A private guided visit.","durationMinutes":360,"scheduleText":"8:30 AM to 2:30 PM","priceAmount":"13.00","currency":"USD","priceUnit":"per_person","priceNote":"Entrance tickets excluded","featured":false,"items":[{"type":"inclusion","text":"Tour guide","sortOrder":0}]}
```

Errors use `{ "error": { "code": "VALIDATION_ERROR", "message": "Check the highlighted fields.", "fields": { "priceAmount": "Must be a nonnegative decimal with at most two decimal places." }, "requestId": "..." } }`. Statuses: 400 validation, 401 unauthenticated, 403 forbidden, 404 unavailable resource, 409 duplicate/stale/business conflict, 413 body too large, 415 unsupported type, 429 rate limit, 503 temporary dependency failure. Do not return stack traces, SQL, keys, or bucket internals.

Same idempotency key and same payload returns the original outcome; a changed payload returns 409. Concurrent same-key requests must serialize through a database unique record; document expiry (proposed 24 hours). UI buttons also prevent accidental repeated submissions, but server behavior is authoritative.

## Images and non-transactional storage

Bound the input stream; check extension, detected type and actual decoder result. Do not trust client MIME headers. Enforce the SRS size/dimension/frame limits. Decode and re-encode accepted raster images to strip metadata; generate UUID object keys and never use filenames as paths. No SVG, executable uploads, or arbitrary remote URL fetches in phase one.

Validate file bytes and package authorization before inserting upload metadata. Reserve a pending image slot transactionally, write the validated object, then mark it ready in a second transaction. Pending images are never public and cannot be covers. PostgreSQL and Storage cannot share an atomic transaction: on failure, compensate and enqueue durable cleanup. Reconcile stale pending uploads and unreferenced objects after a grace period; never delete active uploads or referenced ready objects.

Image deletion first excludes the image from reads and schedules object removal; retry removal safely if Storage is unavailable. A published package cannot lose its cover or required alt text without atomically choosing another eligible cover or unpublishing. Cover changes, reorder and upload-count checks lock the package row to prevent concurrent rule violations.

Use a private bucket; API issues short-lived image URLs only after checking published package status or active admin access. Authenticated admin requests must not be cached publicly. Public response caching cannot exceed the agreed visibility target; signed URL expiry must exceed any cache lifetime. Unpublishing stops new URLs; previously issued URLs remain usable until expiry. Downloaded copies cannot be revoked.

## Security and reliability controls

- Supabase handles passwords; provision admins through an owner-controlled process. Never grant membership based on editable user metadata, request roles, or a frontend flag. Recommend MFA for production admins.
- Use supported Supabase session handling and in-memory bearer access tokens where practical; do not invent persistent localStorage credential handling. If cookie-based API authentication is introduced, add secure/HttpOnly/SameSite settings plus CSRF protection and revise tests. Bearer CORS allowlisting is not authorization.
- Scope privileged Storage credentials to a backend adapter; Supabase secret/service-role keys bypass RLS and must never be returned to the browser or logged.
- Parameterize SQL; allowlist dynamic sorting; render plain text with normal React escaping and avoid raw HTML insertion. Validation alone does not prevent SQL injection or XSS.
- Apply HTTPS, explicit origins, restrictive content/security headers compatible with current images, body limits, upload concurrency limits, and shared rate-limit state if the API runs on multiple instances. Configure trusted proxies precisely.
- Bound database connection pools, queries, storage timeouts, and retry counts. Retry only operations made safe through idempotency or known read semantics.
- Use optimistic concurrency and transactions, never last-write-wins overwrites without warning. Return request IDs for troubleshooting. Log rejected security events with minimal metadata.
- Staging and production have distinct secrets/resources. Review dependencies, redact logs, rotate compromised credentials, and back up both database and storage objects.

## Admin screen wireframes

- Login: email, password, sign-in action, recovery link, accessible error/status messages.
- Package list: status tabs, search, destination filter, create action, package rows with edit/preview/archive controls.
- Editor: details section; pricing/schedule section; ordered inclusions/exclusions/highlights; image grid with upload, alt text, cover and order controls; preview/save/publish actions; field errors and stale-edit warning.
- Preview: render the draft using the public design through an authenticated route; never share draft responses in the public cache.

## Design references

- [Fastify validation and serialization](https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/): use trusted schemas and perform asynchronous business/database checks outside initial validation.
- [OWASP input validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html): apply allowlists and server-side semantic checks; validation is only one defense.
- [OWASP file uploads](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html): verify file content, bound uploads, and use safe storage naming.
- [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) and [Storage access control](https://supabase.com/docs/guides/storage/security/access-control): privileged access can bypass policies; never rely on a public key distinction as authorization.
