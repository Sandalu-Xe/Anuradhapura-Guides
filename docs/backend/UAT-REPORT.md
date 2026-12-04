# User acceptance test plan and report

Prepared: 2026-09-15. Status: NOT RUN / NOT ACCEPTED.

UAT means the owner or representative users validate the delivered business workflow. Developer tests and generated reports cannot provide stakeholder sign-off. This document defines the scenarios before implementation; record results after a working staging release exists.

## Participants and environment

- Product owner / decision maker: pending.
- Admin test participant(s): pending.
- Visitor test participant: pending.
- Facilitator: pending.
- Staging URL, candidate commit, browser/device, date: pending.
- Integration/system report and known defects presented to testers: pending.

Entry conditions: staging version available, integration/system gate passed, synthetic admin accounts provisioned, current three packages imported, known limitations explained, and a stakeholder available. Use a sample package clearly marked as test content. Do not publish test content to production.

## Scenarios

For each case, record actual observation, Pass/Fail/Blocked, evidence screenshot or recording, participant name, date, and any defect ID. All cases below are NOT RUN.

| ID | Requirement | User steps | Expected business outcome | Status |
| --- | --- | --- | --- | --- |
| UAT-01 | FR-01 | Sign in as provisioned admin, sign out, try protected page | Admin reaches package list; after logout protected actions are unavailable | NOT RUN |
| UAT-02 | FR-01 | Use wrong password; complete account recovery | Helpful safe message; recovery permits sign-in with new password | NOT RUN |
| UAT-03 | FR-02 | Create a draft with destination, text, duration, currency/price and package items; reload | Entered details remain accurate and editable | NOT RUN |
| UAT-04 | FR-03 | Submit blank name, negative price, duplicate slug and too-long text | Clear errors; nothing invalid saved; valid user input remains available for correction | NOT RUN |
| UAT-05 | FR-04 | Upload multiple allowed images, add alt text, reorder and choose cover | Preview matches selected cover/order; progress and success are understandable | NOT RUN |
| UAT-06 | FR-03, FR-04 | Upload oversized and unsupported files | Clear explanation and retry path; no broken gallery image | NOT RUN |
| UAT-07 | FR-05 | Preview an incomplete draft and try publishing; complete content and publish | Incomplete package cannot publish; complete package appears publicly | NOT RUN |
| UAT-08 | FR-06 | As visitor, filter destination and view published package on mobile/desktop | Correct details, pricing, counts, cover and gallery; existing package links work | NOT RUN |
| UAT-09 | FR-02, FR-05 | Edit published price/details; unpublish; archive | Public changes appear within target; unpublished/archived content disappears; admin can still locate it | NOT RUN |
| UAT-10 | FR-04, FR-05 | Remove a gallery image; attempt removal of published cover | Gallery updates; cover removal gives clear replacement/unpublish guidance | NOT RUN |
| UAT-11 | FR-07, FR-09 | Two admins edit same package; simulate save failure and retry | Stale edit warning prevents overwrite; retry does not duplicate package; error is understandable | NOT RUN |
| UAT-12 | NFR-07 | Complete editor with keyboard and on a narrow mobile screen | Labels, focus, errors and controls are usable; no obstructing layout problems | NOT RUN |

## Feedback and defects

| Item | Scenario | Observation | Severity / business impact | Owner | Resolution and retest |
| --- | --- | --- | --- | --- | --- |
| — | — | No execution or user feedback recorded yet | — | — | — |

## Summary and acceptance

Planned: 12. Executed: 0. Passed: 0. Failed: 0. Blocked: 0. Not run: 12.

Decision: **PENDING — no acceptance given.**

Acceptance criteria: all required business scenarios pass, release-blocking defects are resolved and retested, and any lower-priority accepted issues have an owner and target date. Record the exact tested revision; material changes after UAT require affected scenarios to be repeated.

- Decision (accept / accept with recorded minor conditions / reject): pending.
- Accepted limitations and remediation dates: pending.
- Product owner name and explicit approval reference: pending.
- Date and candidate revision: pending.

The assistant must not fill stakeholder identity or acceptance on their behalf.
