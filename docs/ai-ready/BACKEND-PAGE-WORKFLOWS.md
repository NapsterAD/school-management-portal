# Backend workflows by page

This is the page-by-page implementation queue for replacing Northstar's fictional browser data with production services shared by the website and a future mobile app. Use it with the [production integration contract](PRODUCTION-INTEGRATION.md). The contract owns security and release rules; this document tells a backend contributor what each screen needs.

## Working rule

Do not call storage, a database, or a vendor directly from a React screen. Add typed functions under `src/services/`, keep the current demo adapter for deterministic development, and add a production HTTP adapter against `/api/v1`. Web and mobile clients must use the same server-side authorization rules and stable resource identifiers.

Every page delivery follows the same sequence:

1. Confirm the user outcome, route, allowed roles, record scope, empty/loading/error states, and approved fields.
2. Define request and response schemas, validation errors, pagination/filtering, and cache behavior before implementation.
3. Implement the database migration and server-side policy together. Hiding a menu or trusting a query parameter is never authorization.
4. For writes, validate the authenticated actor and record scope, run the change transactionally, create the audit event on the server, and return the saved record plus its new version.
5. Connect the React page through a service interface. Show success only after the server confirms persistence; preserve entered data on validation, conflict, or network failure.
6. Test allowed and denied roles, another user's record, empty data, malformed input, duplicate submission, stale versions, retry, and a new browser session.
7. Add logs, metrics, recovery notes, API documentation, and frontend/QA evidence to the pull request.

## Shared platform work

Complete these foundations before connecting personal or operational records:

| Capability | Minimum backend workflow | Completion evidence |
| --- | --- | --- |
| Identity and session | `POST /api/v1/session`, `GET /api/v1/session`, `POST /api/v1/session/refresh`, and `DELETE /api/v1/session`; secure HTTP-only same-site cookies; rate limiting; expiry; revocation; staff role assignment. | Parent, Teacher, and each Staff subrole pass positive and negative authorization tests. No password or token is stored in browser storage. |
| School tenancy and scope | Resolve school, academic year, parent–student links, teacher–class assignments, and staff permissions from server-owned records. | Cross-school, unlinked-student, and unassigned-class requests return `403` and create a security event where appropriate. |
| Service adapters | Interfaces for session, public content, attendance, learning, results, fees, operations, documents, analytics, and audit; demo and HTTP implementations. | Switching adapters does not change page components or remove deterministic fixtures. |
| Error contract | Stable codes for `401`, `403`, validation, not found, version conflict, rate limit, dependency unavailable, and server failure; every response has a request ID. | Frontend maps each code to a useful recovery action without exposing personal data. |
| Audit and observability | Server-generated actor, role, school, entity, action, before/after reference, timestamp, request ID, and outcome; structured redacted logs and alerts. | Authorized audit query works; clients cannot forge or edit audit entries; sensitive fields are absent from URLs and logs. |

## Public website pages

Public endpoints should return approved content only, support CDN caching and revalidation, and never expose draft or portal records.

| Page | Backend workflow and proposed API | Important rules | Done when |
| --- | --- | --- | --- |
| `/` Home | `GET /api/v1/public/home` returns school profile, active notices, admissions summary, featured resources, and office summary. Content staff publish through a separate authenticated workflow. | Return only currently published, date-valid items. Use ETag or `Last-Modified`; keep the response small enough for first load. | Homepage renders approved content, handles an empty notice list, and refreshes after publish without a code deployment. |
| `/teacher-corner` Faculty | `GET /api/v1/public/faculty?department=` returns approved public profiles. | Consent and visibility are explicit fields. Do not publish private phone numbers, schedules, employee IDs, or HR data. | Department filtering and empty states work; removing publication consent removes the profile after cache revalidation. |
| `/student-corner` Student resources | `GET /api/v1/public/resources?audience=student&type=` returns published links and files. | Files require malware scanning, accessible metadata, versioning, and an owner/review date. | Broken or expired resources are excluded and downloads are logged without identifying the student. |
| `/learning` Learning hub | Public content uses `GET /api/v1/public/learning`; class-specific content remains behind authenticated learning endpoints. | Never leak class rosters, submissions, marks, or private live-class links into this response. | Public and signed-in resources are separated by automated authorization tests. |
| `/admissions` Admissions | `GET /api/v1/public/admissions` returns status, grades, steps, and approved dates. `POST /api/v1/admissions/enquiries` accepts a minimal enquiry and returns a reference ID. | Server validation, consent text/version, spam defense, rate limits, retention, duplicate handling, and admissions-only access are required. | A visitor can submit once, recover from validation/network failure, and receive a reference; Admissions staff can find the audit-linked enquiry. |
| `/calendar` Calendar | `GET /api/v1/public/calendar?from=&to=` returns published events; `GET /api/v1/public/calendar.ics` returns the same approved set. | Store timezone explicitly as `Asia/Kolkata`; define cancellation/update behavior and stable event IDs. | Web list and ICS export agree on title, date, time, location, update, and cancellation. |
| `/curriculum` Curriculum | `GET /api/v1/public/curriculum?stage=` returns approved stages, subjects, and learning areas. | Curriculum versions belong to an academic year and publishing approval. | The current academic-year version is visible and an old version can be archived without deletion. |
| `/contact` Contact | `GET /api/v1/public/contact` returns approved office channels, hours, closures, and map coordinates. | Treat contact content as configuration; protect edits and avoid third-party map keys in the browser. | Office changes publish without deployment and phone/email/map actions are valid. |
| `/school-information` Public information | `GET /api/v1/public/documents` returns published document metadata; `GET /api/v1/public/documents/{id}/download` returns a controlled file response. | Publication status, approval, version, accessibility, checksum, expiry, malware scan, and retention are recorded. | Only current approved documents download; replaced files keep internal history and public links fail safely. |

## Sign-in and portal pages

The server derives the role and record scope from the authenticated session. The `role` and `view` query parameters may choose presentation only; they grant nothing.

| Page or view | Backend workflow and proposed API | Authorization and write behavior | Done when |
| --- | --- | --- | --- |
| `/portal` Sign in | Use the shared session endpoints. After authentication, return display name, allowed workspace, school, and safe navigation capabilities. | Rate-limit attempts, use generic credential errors, rotate the session after sign-in, and log security-relevant outcomes. | Refresh restores an authorized session; sign-out revokes it; changing the URL cannot change role. |
| Parent overview | `GET /api/v1/parent/students/{studentId}/overview` returns needs-attention cards, next deadlines, latest attendance summary, fee summary, and notices. | `studentId` must belong to the signed-in guardian. Avoid a large unrestricted aggregate. | A parent with one or multiple linked students sees only permitted summaries and useful empty states. |
| Teacher overview | `GET /api/v1/teacher/overview?date=` returns assigned classes, attendance status, deadlines, and recent activity. | Class scope comes from teacher assignments. Activity is server-generated from real changes. | Counts reconcile with attendance/homework data and another teacher's class is forbidden. |
| Attendance | `GET /api/v1/classes/{classId}/attendance?date=` returns roster, saved marks, status, and `version`. `PUT` to the same resource saves marks plus the expected version. Parent history uses `GET /api/v1/parent/students/{studentId}/attendance?from=&to=`. | Teacher must be assigned to the class. Save transactionally, reject invalid student IDs, use optimistic concurrency, retain corrections and server audit. New dates start Unmarked. | Teacher saves and reopens marks in another browser; stale writes receive a resolvable conflict; dashboard and parent summary derive from the same records. |
| Homework | `GET /api/v1/classes/{classId}/assignments`; `POST` creates; `PATCH /{assignmentId}` edits/publishes; `DELETE` performs audited soft removal; a restore endpoint or status change supports undo. | Teachers write only assigned classes. Validate deadline, attachments, audience, and publish state. Parents read assignments for linked students only. | Create/edit/remove/restore persists across devices, duplicate submits are idempotent, and attachment failures do not lose the draft. |
| Results | Parent: `GET /api/v1/parent/students/{studentId}/results?term=`. Teacher marks entry belongs to the Exams workflow below. | Publish state and release date are enforced on the server; drafts and moderation notes stay hidden from parents. | Parent receives only released results and totals or grades match the approved calculation version. |
| Fee details | `GET /api/v1/parent/students/{studentId}/fees`; `GET /api/v1/fees/receipts/{receiptId}` for an authorized receipt. Payment initiation is a separate provider-backed endpoint added only after approval. | Accounts owns ledger changes. Never trust client totals or mark paid from a browser callback; reconcile signed provider webhooks. | Ledger and receipts reconcile; unauthorized student or receipt access fails; pending, failed, and reversed payment states are explicit. |
| Announcements | `GET /api/v1/announcements?scope=`; teachers or staff use `POST`, `PATCH`, publish, archive, and optional scheduling endpoints. | Validate audience against assigned classes or staff permission. Record draft, publisher, publish time, edits, and expiry. | Scheduled and immediate notices appear for the correct audience; edits and archive are audited. |
| Students | `GET /api/v1/classes/{classId}/students?query=&cursor=` returns the minimum roster fields needed by the teacher. | Assigned-class scope and field-level privacy are mandatory. Search is server-side and paginated. | Teachers cannot enumerate other classes and exports require an explicit permission and audit event. |

## Operations pages

`/operations?module=<id>&record=<id>` uses one shell, but each module is an independent backend domain. Deliver and release modules separately.

| Module | Backend workflow and proposed API | Owner and controls | Done when |
| --- | --- | --- | --- |
| Admissions | `GET/POST /api/v1/admissions/applications`, `GET/PATCH /{id}`, stage-transition endpoint, document checklist, assignment, notes, and activity. | Admissions role; validated stage transitions; applicant consent and retention; export permission. | List, detail, assignment, stage change, document state, and audit work across sessions with denied-role tests. |
| Learning | `GET/POST /api/v1/courses`, course detail, lessons, assignments, submission status, and publish or schedule actions. | Teacher assignment or Admin; signed attachment URLs; content versioning. | Teacher and learner views reconcile, and drafts never appear to the wrong audience. |
| Exams and reports | Assessment setup, roster and mark entry, validation, moderation, lock, publish, and report generation under `/api/v1/exams`. | Teacher can enter assigned subjects; moderator or administrator approves publication. Every edit after submission is audited. | Missing or invalid marks block publish, concurrent edits are safe, and released parent results match the locked version. |
| Accounts and fees | Student ledgers, invoice items, concessions, reconciliation, receipts, reversals, and provider webhook endpoints under `/api/v1/fees`. | Accounts role; maker-checker approval for sensitive adjustments; immutable financial history. | Ledger totals reconcile, duplicate webhooks are idempotent, and receipt or reversal trails are complete. |
| Transport | Routes, stops, vehicles, assignments, trips, location events, delays, and notifications under `/api/v1/transport`. | Transport role; location retention and provider outage policy; parent reads only the linked route. | Stale or offline locations are clearly labelled and no live location is invented from old data. |
| HR and payroll | Staff profile scope, leave, payroll periods, review, approval, and salary-document generation under `/api/v1/hr`. | HR and limited Accounts access; field-level encryption; maker-checker approval; strict retention and exports. | Payroll totals reconcile, role boundaries pass, and salary documents require re-authorization. |
| Security and passes | Visitor pre-approval, host confirmation, check-in/out, pass issue/revoke, and student pickup authorization under `/api/v1/security`. | Security role; minimum identity fields; expiry; duplicate, denied, and revoked states; campus incident procedure. | A pass is verifiable, expires correctly, cannot be reused after checkout or revoke, and every decision is audited. |
| Document centre | `GET /api/v1/documents?type=&entityId=` and authorized short-lived render or download responses. | Re-check permission at download time; watermark where approved; no permanent public object URLs. | Direct URL reuse after expiry or role change fails and download events are auditable. |
| Analytics | `GET /api/v1/analytics/summary?metric=&period=&scope=` from approved semantic definitions. | Analyst reads de-identified aggregates only; minimum group-size rules; no operational writes or raw personal export. | Hari validates metric definitions and totals against source modules; suppression and freshness are visible. |

## Printable operations documents

`/operations-document?type=<id>` is only a presentation route. The backend must supply an authorized render model for each document and must not trust names, amounts, IDs, or status passed from the URL.

| Document | Required backend source and control |
| --- | --- |
| Payslip and salary format | Approved payroll period and employee scope; HR or Accounts authorization; version, issue time, checksum, and download audit. |
| Visitor pass | Approved visitor record, host, valid window, current pass status, and verification identifier; Security authorization. |
| Student gate pass | Student, authorized guardian or pickup decision, valid window, approver, and current status; Security authorization and expiry or revoke checks. |

The print page must show a clear unavailable or expired state when authorization or source status changes. Browser print or PDF is a convenience, not a security boundary.

## Recommended delivery order

1. Identity, session, role assignment, service interfaces, error contract, and audit foundation.
2. Attendance vertical slice: Teacher write, Parent read, dashboard summaries, conflict handling, audit, tests, monitoring, and recovery.
3. Homework and announcements, then Student roster.
4. Results with the Exams approval flow.
5. Public content APIs and Admissions enquiry queue.
6. Fees ledger and authorized receipts; add payments only after provider and reconciliation approval.
7. Learning, Documents, Analytics, Transport, HR/payroll, and Security as separately reviewed domains.

For each vertical slice, Priyanshu owns API, database, security, and release readiness; the frontend owner connects the service adapter and UI states; Manish verifies role, device, error, and regression scenarios; Hari validates metric definitions, reconciliation, and analytics outputs. One module is done only when all four handoffs are recorded in the pull request.

## Per-page issue template

Copy this block into a GitHub issue before backend work starts:

```text
Route / view / module:
User outcome:
Allowed roles and record scope:
Current component and demo data source:
Read endpoint(s):
Write endpoint(s):
Request / response schema link:
Database migration and indexes:
Validation and state transitions:
Audit events:
Loading / empty / validation / conflict / unavailable states:
Privacy, retention, export, and logging rules:
Frontend service method and adapter:
Automated allowed + denied tests:
Manual web + mobile-width checks:
Monitoring, recovery, and rollback:
Frontend owner / Backend owner / QA owner / Data owner:
```
