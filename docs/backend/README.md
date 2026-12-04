# Backend delivery plan

Prepared: 2026-09-15. Status: pre-implementation design; no backend implementation or test execution is represented by these documents.

## Documents

- [Software Requirements Specification](SRS.md)
- [Architecture, validation, and security design](DESIGN.md)
- [Integration testing plan and report](INTEGRATION-TEST-REPORT.md)
- [User acceptance testing plan and report](UAT-REPORT.md)

## A. Requirement gathering

Baseline: a separate backend for the existing travel website, with Supabase PostgreSQL, admin login, and management of package details and images. The SRS separates required behavior from proposed limits and future features. Stakeholder review must resolve business assumptions; documentation does not imply a meeting has taken place.

## B. Feasibility

- Technical: feasible with the existing TypeScript frontend and installed Drizzle dependency. Existing database scaffolding is D1/SQLite, so create a separate PostgreSQL configuration. Supabase account access, staging resources, backend hosting, and deployment compatibility remain to be verified.
- Financial: not yet established. Budget separately for backend compute, Supabase database/Auth/Storage, image bandwidth, email delivery for account recovery, backups, monitoring, and any independent penetration testing. Obtain current quotes against expected traffic before choosing plans; no paid resources have been provisioned.
- Time: provisional estimate of 15–22 working days for one developer, including documentation, implementation, QA, and fixes. This is a planning estimate, not a commitment. Depends on scope confirmation, account availability, review turnaround, and test findings.

## C. Planning

Use lightweight Agile/Kanban: Backlog → Ready → In progress → Review → Testing → Accepted. Track work locally first; choose Jira/Trello/Notion only if the owner wants an external tool.

| Milestone | Estimate | Exit evidence |
| --- | --- | --- |
| Requirements and design | 2–3 days | Reviewed SRS, open decisions recorded, design and test cases |
| API, database, authentication | 4–6 days | Migrations, validation, permission checks, integration results |
| Admin interface and public integration | 4–5 days | Working draft/upload/publish flow and system tests |
| QA and stakeholder UAT | 3–5 days | Integration report, defect retests, genuine UAT decision |
| Staging release and handover | 2–3 days | Deployment, restore/rollback evidence, operating notes |

Roles: product owner supplies rules and accepts UAT; developer implements and maintains the system; reviewer examines changes; QA executes tests; deployment owner manages secrets and releases. These roles may overlap on a small project, but automated checks cannot substitute for stakeholder acceptance. Named owners, launch date, budget, and UAT participants are pending.

## D–E. System and detailed design

See DESIGN.md for service boundaries, database relationships, API contracts, validation rules, component responsibilities, and admin screen outlines. Wireframes are textual at this stage; no Figma prototype or external design has been created.

## F. Implementation process

1. Develop a separately runnable `backend/` project without relocating existing frontend files unnecessarily.
2. Use feature branches under `codex/`, small commits, and reviewable pull requests. Preserve unrelated working-tree changes.
3. Read applicable AGENTS.md instructions and local Next.js guides before frontend code changes.
4. Use strict TypeScript, versioned migrations, deterministic dependency installation, linting, explicit response schemas, and centralized error handling.
5. Keep routes thin; put authorization, business rules, persistence, and storage behind distinct modules.
6. Add meaningful unit tests for rules and integration tests for database/auth/storage behavior as features are implemented.
7. Attach requirement IDs and test evidence to each feature review. A feature is done only when its acceptance criteria and relevant tests pass.

## G. Quality gates

Before implementation: prepare test scenarios and expected outcomes. After implementation: run unit, integration, and full-system tests against the exact candidate revision, then populate reports with evidence. Run tests during development and in the release pipeline; an executable application is needed to produce results.

- Unit: validation boundaries, publication rules, normalization, and error mapping.
- Integration: real PostgreSQL plus isolated Supabase Auth/Storage; actual constraints, tokens, permissions, and file lifecycle. Mocks alone do not qualify.
- System: browser login → create → upload → publish → public visibility → unpublish, including mobile admin usability.
- Security: secret/dependency scanning, permission bypass tests, upload abuse, XSS/SQL injection regression checks, rate limits, and configuration review. Record tool/version, scope, findings, and remediation. Do not label scanning as a penetration test; any penetration testing requires an explicitly authorized staging scope and qualified tester.
- UAT: stakeholder-led execution and recorded acceptance. See UAT-REPORT.md.

Release gate: required checks pass; no unresolved critical/high security findings; no open release-blocking defects; staging integration and system reports identify the candidate commit and environment; stakeholder UAT is accepted; backup restore and rollback are demonstrated. Any accepted lower-severity risk needs a named owner and remediation date.

## H. Deployment

Keep development, staging, and production database/storage resources and secrets separate. Select an independent Node-compatible API host after budget and current frontend hosting are verified; do not silently migrate the existing Sites/Cloudflare integration.

CI sequence: install locked dependencies → lint/typecheck → unit tests → build candidate → integration tests in an isolated environment → security checks → deploy staging → browser/system tests → UAT and release gate → production migration/deployment → smoke test. Test the final build before release; do not confuse producing a build artifact with permission to deploy it.

Use HTTPS, an explicit frontend origin allowlist, environment-specific secrets, and health/readiness endpoints. Apply backward-compatible migrations before application changes where possible. Back up before risky schema changes. Roll back application versions only while schema-compatible; use tested forward fixes or a restore procedure for database failures. Record DNS/TLS configuration and verify all public API connections use TLS.

## I. Maintenance

Collect structured logs with request IDs, error rates, latency, failed logins, upload failures, and database pool saturation. Redact credentials, tokens, passwords, signed URLs, and sensitive payloads. Select an error tracker and uptime monitor after budget review.

Proposed initial objectives: alerts for sustained elevated errors or downtime, weekly dependency/security review, monthly restore exercise, and review of unused image cleanup. Database backups and image-object backups require separate coverage. Confirm retention, recovery time, and recovery point targets with the owner and verify the selected hosting plans can meet them.

Track defects and feedback in the backlog. Re-run the affected regression tests for patches. Scale from measured API/database/storage utilization rather than assumed traffic.
