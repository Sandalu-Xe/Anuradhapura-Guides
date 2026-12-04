# Integration test plan and report

Prepared: 2026-09-15. Execution status: NOT RUN — backend not yet implemented.

This is a pre-implementation test specification and report template. It is not evidence of passing tests. Populate actual results only after running the candidate application.

## Execution record

| Field | Value |
| --- | --- |
| Run ID / date / tester | Pending |
| Commit and build artifact | Pending |
| Environment and region | Pending |
| Node, PostgreSQL, Supabase and test-tool versions | Pending |
| Migration version | Pending |
| Auth/Storage topology (local or hosted staging) | Pending |
| Start/end time | Pending |
| Evidence directory / CI run | Pending |

## Setup and method

Use a disposable database or isolated staging Supabase project with real PostgreSQL, Auth and Storage. Apply migrations from empty, then seed two active admins, an inactive admin, a non-admin user, destinations, draft/published/archived packages, and test images. Use synthetic accounts, never production data. Keep all test tokens and credentials out of report attachments.

Exercise the HTTP API with actual tokens and actual persistence. Use independent connections to inspect database state. Test with the runtime DB role as well as migration setup credentials; a test run using only a privileged owner cannot establish runtime permission safety. Mock/fault injection may supplement dependency-failure cases, but core Auth/database/Storage flows must use actual services. Clearly label any simulated case.

For each invalid mutation, compare before/after business rows and Storage objects, not just HTTP status. Security logs are permitted; unintended package/image changes are not. Storage pending/cleanup records are permitted only for documented compensated failures. Run concurrency tests with genuinely overlapping requests.

## Cases

Every case begins NOT RUN. For execution, add actual outcome, evidence link, defect ID if applicable, and retest result; do not mark a case passed from code inspection alone.

| ID | Requirement | Action / fixture | Expected result | Status |
| --- | --- | --- | --- | --- |
| IT-01 | FR-01, NFR-01 | Sign in as active admin; call admin list | Valid token accepted and correct list returned | NOT RUN |
| IT-02 | FR-01, NFR-01 | Missing, expired, tampered, wrong-issuer/audience token | 401; no mutation | NOT RUN |
| IT-03 | FR-01, NFR-01 | Non-admin, inactive admin, forged metadata role; deactivate an admin with a still-valid token | 403; no mutation; membership rechecked | NOT RUN |
| IT-04 | FR-02 | Create valid draft, reload, update details/items | Exact normalized data persists; creator derived from identity | NOT RUN |
| IT-05 | FR-03, NFR-02 | Missing/empty required fields, overlong strings, invalid enum/UUID, unexpected fields and privilege fields | 400; precise safe field errors; no business changes | NOT RUN |
| IT-06 | FR-03 | Price boundaries, negative/too-large price, excess decimals, string/number mismatch; duration limits | Allowed boundaries persist exactly; invalid values rejected | NOT RUN |
| IT-07 | FR-03, FR-07 | Unknown destination; duplicate slug; concurrent same-slug creates | Invalid reference rejected; one duplicate wins, other 409; no partial items | NOT RUN |
| IT-08 | FR-03, FR-05 | Publish missing cover/description/alt text; invalid partial edit of published package | Conflict without mutation; valid completed draft publishes | NOT RUN |
| IT-09 | FR-05, FR-06 | Read draft/archived package via slug, ID-like paths, filters, pagination, image metadata | Unpublished content unavailable to visitors; counts exclude it | NOT RUN |
| IT-10 | FR-04 | Upload valid JPEG/PNG/WebP within limits | Re-encoded object and ready metadata agree; metadata stripped | NOT RUN |
| IT-11 | FR-03, FR-04, NFR-02 | Oversized bytes/dimensions, too many pixels, forged MIME, SVG, truncated raster, animation, traversal filename | 400/413/415 as defined; no ready record or exposed object | NOT RUN |
| IT-12 | FR-04, FR-07 | Concurrent upload at 12-image limit; concurrent cover selection; reorder; cross-package image ID | Limit maintained; at most one cover; wrong association rejected; stable order | NOT RUN |
| IT-13 | FR-04, FR-05 | Delete cover from published package | Rejected unless replacement/unpublish is atomic; public package retains valid cover | NOT RUN |
| IT-14 | FR-09, NFR-04 | Storage timeout after pending reservation; final DB write failure after upload | No public broken image; durable cleanup/reconciliation removes orphan safely | NOT RUN |
| IT-15 | FR-04, FR-09 | Storage deletion failure and retry; repeated delete | Metadata hidden, cleanup retried safely, no unrelated object removed | NOT RUN |
| IT-16 | FR-07, NFR-04 | Fail midway through package/item/audit transaction | All changes roll back together | NOT RUN |
| IT-17 | FR-07 | Two admins save the same version concurrently | One save succeeds, stale save gets 409; no lost update | NOT RUN |
| IT-18 | FR-09 | Repeated and simultaneous idempotency keys, different payload same key, lost response retry | One created resource; original outcome replayed; mismatch 409 | NOT RUN |
| IT-19 | FR-08 | Successful create/update/publish/archive; denied request | Successful action audit accurate and append-only; denied request has no success audit | NOT RUN |
| IT-20 | NFR-01 | Browser/Data API attempts application table access; runtime tries DDL or admin grants; direct private-object access | Access denied; only intended API/storage paths work | NOT RUN |
| IT-21 | NFR-02 | SQL fragments, XSS strings, unexpected sort keys, oversized JSON and pagination | Parameterized data behavior, escaped output/system check, bounded request handling, safe errors | NOT RUN |
| IT-22 | NFR-01, NFR-08 | Cross-origin requests, exceeded limits, backend dependency outage | Origin policy enforced; 429/503 as appropriate; no leaked internals; service recovers | NOT RUN |
| IT-23 | FR-05, FR-06 | Publish/unpublish with public cache and previously signed image URLs | Catalogue changes within target; no new draft URLs; old URLs expire as documented | NOT RUN |
| IT-24 | NFR-04 | Fresh migrations and upgrade from prior staging schema; seed existing three packages twice | Schema valid, grants correct, seed idempotent, slugs preserved | NOT RUN |
| IT-25 | NFR-03, NFR-08 | Inspect serialized responses, logs and built frontend assets | No DB credentials, privileged keys, tokens or stack traces | NOT RUN |

## Required companion evidence

Attach unit results, browser/system test results (including recovery and logout), dependency and secret scan results, security review findings, staging load results against NFR-05, and database plus Storage restore/rollback evidence. Record skipped checks explicitly. A local Supabase pass does not replace final hosted-staging verification.

## Result summary

Planned integration cases: 25. Executed: 0. Passed: 0. Failed: 0. Blocked: 0. Not run: 25. No pass percentage is available.

| Defect ID | Case | Severity | Description | Owner | Fix revision | Retest evidence |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | No executed results yet; no findings asserted | — | — | — |

Conclusion: NOT EVALUATED. Release recommendation: NOT READY FOR ASSESSMENT. Actual execution and remaining quality-gate evidence are required.
