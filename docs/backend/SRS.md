# Software Requirements Specification

Version: 0.1 — 2026-09-15. Status: draft for stakeholder review.

## Purpose and scope

Let authorized administrators maintain travel packages and related images without editing website source code. Visitors see the current published catalogue. Deliver a separate TypeScript/Fastify API using Supabase PostgreSQL, Drizzle ORM, Supabase Auth, and Supabase Storage, integrated with the current Next.js frontend.

Phase one excludes customer accounts, payments, booking persistence, automatic messaging, and changes to place/homestay/review content management. These require separate requirements.

## Actors

- Visitor: reads published packages without login.
- Active administrator: creates and maintains packages and images.
- Deployment/account owner: provisions initial admins, manages environments and secrets. Admin role management is not exposed in the ordinary package editor.
- UAT participant: checks business behavior and records acceptance.

## Functional requirements

| ID | Requirement | Acceptance criteria |
| --- | --- | --- |
| FR-01 | Admin sign-in, logout, recovery | Valid provisioned admin can access management screens; invalid credentials fail safely; non-admin and inactive accounts cannot use admin APIs. Recovery is exercised in staging. |
| FR-02 | Create and edit package details | Name, unique slug, destination, summary, description, duration/schedule, price/currency/unit/note, featured flag, inclusions, exclusions, and highlights persist and reload correctly. |
| FR-03 | Validate before mutation | Invalid fields, unknown writable fields, invalid references, and forbidden actions fail before business-data mutation. No partial package or image metadata is committed. |
| FR-04 | Package image management | Admin uploads allowed images, sets alt text/cover, reorders and removes them; unsafe files and cross-package image IDs are rejected. |
| FR-05 | Publication lifecycle | Create draft, publish only when required content and a ready cover image exist, unpublish to draft, or archive. Visitors cannot retrieve unpublished records by ID, slug, or filters. |
| FR-06 | Public catalogue | Published data drives listing, destination filters/counts, and package detail views. Existing links retain their slugs during migration. |
| FR-07 | Persistent integrity | Concurrent duplicate slugs or stale edits produce a conflict without overwriting another save; ordered item replacement is atomic. |
| FR-08 | Audit changes | Record actor, action, package identifier, timestamp, and request ID for successful admin mutations without passwords/tokens/full sensitive payloads. |
| FR-09 | Failure recovery | Failed saves return actionable messages; retry does not duplicate a successfully created package; storage failures do not create publicly visible broken images. |

## Non-functional requirements

| ID | Requirement / proposed target | Verification |
| --- | --- | --- |
| NFR-01 | Enforce authentication and authorization server-side; secrets remain server-only | Negative API/security tests and build/config review |
| NFR-02 | Bounded inputs, parameterized SQL, escaped text rendering, restricted upload decoding | Validation, SQL injection, XSS, and file abuse tests |
| NFR-03 | Maintainable strict TypeScript and separate route/service/repository modules | Typecheck, lint, migration review, PR review |
| NFR-04 | Atomic writes and safe recovery from partial file operations | Transaction rollback, concurrency, retry, and cleanup tests |
| NFR-05 | Proposed public API p95 ≤500 ms at 20 concurrent clients and 1,000 seeded packages for 10 minutes, excluding cold start and image transfer | Staging load report with region, hardware, sample count, error rate, and cold-start measurements separately recorded |
| NFR-06 | Proposed 99.5% monthly availability, RPO ≤24 hours, RTO ≤4 hours | Owner/plan confirmation, uptime measurement, database plus object restore drill |
| NFR-07 | Keyboard-accessible forms with labels, field errors, loading state and mobile layout | Browser/system testing and stakeholder UAT |
| NFR-08 | Bounded queries, pooled connections, structured redacted logs, health checks | Integration/load tests and operational review |

Performance/availability/recovery numbers are proposed targets, not measured results or service guarantees.

## Proposed business limits

Name 3–120 characters; lowercase slug 3–100; summary 10–500; description at most 10,000; duration 1–10,080 minutes; price 0–999,999.99; initially USD and LKR; price unit `per_person` or `per_group`; schedule/price note at most 300 characters each. Descriptions are plain text initially. Optional description may be empty in draft but must be nonempty before publication.

Images: JPEG/PNG/WebP, at most 5 MiB per file, decoded dimensions 320–6000 pixels on each axis and at most 24 megapixels, at most 12 ready images per package. Nonempty alt text at most 200 characters is required before publication. Reject animated or multi-frame files initially. These defaults require business review and must be defined once and shared with frontend hints.

Maximum 50 package items, each 1–500 characters; destination must exist; one cover image required for publication. Publishing requires price, duration, name, summary, description, and destination. Zero-priced packages are allowed unless the owner decides otherwise. Additional charges are described with price notes; complex pricing and availability calendars are future scope.

## Open decisions

- Confirm budget, launch date, expected traffic, named UAT participants and operational owner.
- Confirm supported currencies, free packages, upload limits, price display and required publication fields.
- Confirm all admins share access to all packages (initial assumption), admin provisioning and MFA enrollment policy (MFA recommended for production admins).
- Confirm publication visibility delay target (proposed ≤30 seconds) and acceptable expiry window for previously issued image URLs (proposed five minutes). Downloaded images cannot be recalled.
- Select API hosting and monitoring based on budget and existing deployment integration.

Until resolved, estimates and numeric defaults remain provisional. Credential values must be configured through appropriate local/deployment secret settings, not committed to documentation or requested in chat.
