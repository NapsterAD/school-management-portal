# Miro whiteboard · frontend and backend delivery map

Board: [Northstar School Portal](https://miro.com/app/board/uXjVEItQwbs=/)

This is the paste-ready planning source for the team whiteboard. Miro is used for journeys, architecture, dependencies, and decisions. GitHub issues remain the source of truth for assignment, acceptance criteria, implementation, and release status.

## Board legend

Create the frames below from left to right. Use one sticky per bullet.

| Color | Meaning |
| --- | --- |
| Green | Implemented in the browser demo; still requires production verification |
| Blue | Frontend/web/mobile client work |
| Yellow | Backend/API/data work |
| Purple | Shared contract, design system, or web-to-app concern |
| Red | Security, privacy, risk, or unresolved decision |
| Grey | QA, documentation, release, or operations |

Add one of these prefixes to every sticky: `[NOW]`, `[NEXT]`, `[LATER]`, `[DECISION]`, or `[RISK]`. Solid arrows mean an implemented relationship. Dashed arrows mean planned work.

## Frame 01 · Product vision and boundaries

- `[NOW] Public website` — prospective families find admissions, calendar, curriculum, school information, contacts, faculty, and student resources.
- `[NOW] Parent portal` — families see linked-student attendance, homework, results, fees, announcements, and upcoming priorities.
- `[NOW] Teacher portal` — teachers manage assigned-class attendance, homework, announcements, roster views, and classroom activity.
- `[NOW] Staff operations demo` — admissions, learning, exams, fees, transport, HR, security, documents, and analytics are navigable with fictional data.
- `[NEXT] Production web platform` — replace browser-only authentication and storage with authorized shared services.
- `[LATER] Mobile app` — reuse domain contracts and design tokens; build platform-appropriate navigation, notifications, camera/files, and offline behavior.
- `[RISK] Demo boundary` — current accounts, records, payroll, payments, GPS, grades, and gate passes are synthetic prototypes.
- `[RISK] Real data gate` — no real student, parent, applicant, staff, payroll, payment, visitor, or vehicle data before privacy and security approval.

## Frame 02 · Current architecture → target architecture

### Current demo · green

- `[NOW] React + Vite single-page application` — pathname routing is owned by `src/main.jsx`.
- `[NOW] Plain CSS + Lucide icons` — shared public, family, staff, responsive, and print styling.
- `[NOW] Browser sessionStorage` — password-free demo session survives reload in the same tab only.
- `[NOW] Browser localStorage` — attendance and operations reviews persist on the current browser and origin.
- `[NOW] Static fictional fixtures` — school, portal, and operations datasets are bundled with the frontend.
- `[NOW] Vercel static deployment` — SPA rewrites route requests to `index.html`.

### Target production · yellow/purple

- `[NEXT] Web client` → shared service interface → authenticated API.
- `[LATER] Mobile client` → the same versioned domain API; no direct database access.
- `[NEXT] Identity/session service` → secure HTTP-only same-site cookies for web and platform-safe tokens for mobile.
- `[NEXT] API/BFF boundary` → validation, authorization, request IDs, consistent errors, and API versioning.
- `[NEXT] Domain services` → admissions, academics, attendance, fees, transport, HR, security, documents, notifications, analytics, and audit.
- `[DECISION] Backend runtime/framework` — owner approval required before implementation.
- `[DECISION] Primary database and hosting region` — choose only after data residency, backup, and operating ownership are agreed.
- `[NEXT] Object storage` — authorized school documents, receipts, reports, and uploads with expiry and audit.
- `[NEXT] Queue/jobs` — emails, notifications, report generation, exports, webhook reconciliation, and scheduled reminders.
- `[NEXT] Observability` — structured logs, metrics, error tracking, health checks, alerts, and audit review.

## Frame 03 · Users, roles, and record scope

- `[NOW] Visitor` — public pages only; no student roster or private records.
- `[NEXT] Parent/guardian` — read only linked students and school-approved documents; no unrelated student access.
- `[NEXT] Teacher` — read assigned classes; write attendance, homework, remarks, and notices only for those assignments.
- `[NEXT] Administrator` — privileged configuration through explicit audited actions; no blanket browser database access.
- `[NEXT] Admissions officer` — applicant enquiries, documents, interviews, decisions; no payroll, fee, or gate data.
- `[NEXT] Accounts officer` — fee ledger, receipts, payment reconciliation, approved salary documents; no gate data.
- `[NEXT] Transport coordinator` — assigned routes, stops, vehicles, drivers, incidents; no academics or payroll.
- `[NEXT] HR officer` — staff directory, leave, payroll review, salary documents; no student gate data.
- `[NEXT] Security desk` — approved visitor and student movement records; no salary documents.
- `[NEXT] Data analyst` — de-identified approved datasets and aggregates; read-only, no personal-record export.
- `[RISK] Client menus are not authorization` — every request must enforce role, school, relationship, and record scope on the server.

## Frame 04 · Frontend · public website

- `[NOW] Homepage` — dated notices, admissions, academics, activities, statistics, contact, and portal entry.
- `[NOW] Admissions` — status, entry grades, preparation steps, and an email-draft enquiry flow.
- `[NOW] Calendar` — term dates/events and `.ics` download.
- `[NOW] Curriculum` — stage-by-stage curriculum and learning areas.
- `[NOW] Contact` — phone, email, office hours, and directions.
- `[NOW] School information` — public information register and document availability states.
- `[NOW] Faculty` — public faculty directory at `/teacher-corner`.
- `[NOW] Student resources` — calendars, forms, notices, and learning links at `/student-corner`.
- `[NOW] Learning hub` — notes, assignments, study material, and learning resources.
- `[NEXT] Approved content replacement` — real school brand, affiliation, contacts, dates, policies, fees, notices, faculty, and disclosure documents.
- `[NEXT] Admissions submission UI` — consent, validation, success, duplicate, unavailable, and retry states for an approved staff queue.
- `[NEXT] Search and content freshness` — owner, review date, expiry/archive state, and broken-link handling.
- `[NEXT] SEO and sharing` — route-specific metadata, canonical URLs, social preview, sitemap, robots rules, and structured data.
- `[NEXT] Public performance` — responsive images, font strategy, code splitting, Core Web Vitals, and low-bandwidth checks.
- `[NEXT] Public accessibility` — landmarks, heading order, contrast, keyboard, screen reader, 200% zoom, reduced motion, and touch targets.

## Frame 05 · Frontend · parent portal

- `[NOW] Parent sign-in` — clear role selection and fictional demo credential helper.
- `[NOW] Linked student header` — current child context is visible.
- `[NOW] Needs attention` — upcoming homework, fee due date, and urgent notices.
- `[NOW] Attendance history` — teacher-saved demo marks appear for the linked child in the same browser.
- `[NOW] Homework and announcements` — family-facing task and notice summaries.
- `[NOW] Results summary` — fictional academic snapshot and dated schedule.
- `[NOW] Fees` — paid/due states and honest school-office action when receipts/payment are unavailable.
- `[NEXT] Multiple children` — selector, per-child permissions, preserved context, and safe deep links.
- `[NEXT] Server states` — loading, empty, stale, offline, unauthorized, validation, conflict, unavailable, and retry.
- `[NEXT] Document centre` — authorized receipts, report cards, certificates, policies, and download history.
- `[NEXT] Communication preferences` — email/push/SMS opt-ins, language, quiet hours, and critical-message exceptions.
- `[LATER] Mobile parent experience` — bottom navigation, push deep links, biometric re-entry, cached read-only summary, and offline messaging.

## Frame 06 · Frontend · teacher portal

- `[NOW] Teacher dashboard` — today’s class, schedule, unfinished work, and recent activity.
- `[NOW] Attendance` — date-scoped Unmarked/Present/Absent workflow, mark-all-present, save, correction, and persisted demo result.
- `[NOW] Responsive roster` — phone layout keeps each student and attendance choices together.
- `[NOW] Homework` — add/manage homework with accessible dialog behavior.
- `[NOW] Announcements` — create/publish fictional notices with activity feedback.
- `[NOW] Students and saved views` — search, filter, responsive tables, selection, bulk actions, and CSV export.
- `[NOW] Teacher operations access` — Learning and Exams modules are role-scoped.
- `[NEXT] Assigned-class switcher` — term, subject, section, timetable, substitute-teacher, and academic-year context.
- `[NEXT] Attendance production states` — version conflict, late correction, reason, leave, holiday, lock date, and approval trail.
- `[NEXT] Learning workflow` — draft/publish/schedule assignment, attachments, rubric, submission status, and feedback.
- `[NEXT] Examination workflow` — marks entry, validation, moderation, missing marks, publish approval, and parent release.
- `[NEXT] Guardian communication` — templates, consent, delivery status, replies, escalation, and audit.
- `[LATER] Mobile teacher experience` — fast attendance, camera/file upload, offline draft queue, sync status, and conflict resolution.

## Frame 07 · Frontend · staff operations

- `[NOW] Admissions CRM` — applicant queue, stage, owner, review, and activity prototype.
- `[NOW] Learning operations` — course delivery, schedule, search, completion, and submission health.
- `[NOW] Exams` — mark completion, exceptions, review, and report preview.
- `[NOW] Fees` — ledger, billing selection, dues, and safe payment-request prototype.
- `[NOW] Transport` — fleet state, route progress, stops, vehicle queue, and alerts.
- `[NOW] HR/payroll` — payroll register, leave review, and salary documents.
- `[NOW] Security` — visitor register, student movement, approval inputs, and pass preparation.
- `[NOW] Analytics` — read-only summary for the Analyst role.
- `[NOW] Document centre` — salary formats, payslips, visitor passes, and student gate passes.
- `[NOW] Record review` — browser-local update plus immutable-shaped audit activity in the demo.
- `[NEXT] Production table patterns` — server pagination, sorting, filters, saved views, bulk selection, export jobs, and URL state.
- `[NEXT] Operational actions` — explicit draft/review/approve/reject/publish/void state machines per module.
- `[NEXT] Permission feedback` — distinguish hidden, read-only, forbidden, expired-session, and approval-required states.
- `[NEXT] Print/download states` — authorized render model, watermark, version, generated-at time, expiry, and download audit.

## Frame 08 · Frontend foundation and design system

- `[NOW] Warm family/public visual mode` and `[NOW] denser professional staff visual mode` share one school identity.
- `[NEXT] Design tokens` — semantic color, typography, spacing, radius, elevation, grid, focus ring, and motion tokens.
- `[NEXT] Component inventory` — header, navigation, breadcrumb, tabs, cards, tables, forms, dialogs, toasts, empty/error states, pagination, filters, and print blocks.
- `[NEXT] State matrix for every screen` — default, loading, empty, partial, success, error, disabled, read-only, unauthorized, offline, and conflict.
- `[NEXT] Form standards` — labels, help, required/optional, validation timing, error summary, save state, dirty-state warning, and keyboard order.
- `[NEXT] Responsive standards` — 320/390 phone, tablet, desktop, 200% zoom, landscape, long text, and safe-area insets.
- `[NEXT] Accessibility gate` — WCAG 2.2 AA, semantic HTML, focus management, visible focus, screen-reader names, and reduced motion.
- `[NEXT] Frontend service boundary` — `src/services/` interfaces with demo and production adapters; components never call storage or vendor APIs directly.
- `[NEXT] Error handling` — global recovery boundary plus route/module-level retry and support reference ID.
- `[NEXT] Internationalization readiness` — externalized content, locale dates/numbers/currency, Hindi/English expansion, and RTL-safe primitives if required later.

## Frame 09 · Backend foundation

- `[DECISION] Runtime and framework` — document owner, version policy, deployment model, and support skills.
- `[DECISION] Database` — relational schema recommended for identity relationships, attendance, fees, approvals, and audit; final selection requires approval.
- `[NEXT] Multi-school boundary` — stable school/tenant ID on every scoped record and query.
- `[NEXT] API versioning` — `/api/v1`, backward-compatibility policy, validation schema, and generated contract documentation.
- `[NEXT] Standard error model` — unauthenticated, forbidden, not found, validation, conflict, unavailable, and rate limited.
- `[NEXT] Request context` — authenticated actor, role, school, request ID, device/session, and purpose.
- `[NEXT] Optimistic concurrency` — version/ETag on attendance and operational updates.
- `[NEXT] Background jobs` — notification delivery, document generation, exports, scheduled reminders, retention, and reconciliation.
- `[NEXT] Cache policy` — approved aggregates/reference data only; never bypass authorization or expose stale sensitive records.
- `[NEXT] File/object service` — type/size checks, malware scan, signed access, expiry, retention, and audit.

## Frame 10 · Backend domain services

- `[NEXT] Identity and access` — users, roles, school membership, parent–student links, teacher–class assignments, staff scopes, sessions, and revocation.
- `[NEXT] Student information` — students, guardians, enrollment, classes, sections, academic years, and status history.
- `[NEXT] Attendance` — daily class sessions, marks, reasons, corrections, locks, approvals, versions, and summaries.
- `[NEXT] Learning/homework` — courses, lessons, assignments, attachments, submissions, feedback, and publication state.
- `[NEXT] Exams/results` — assessments, subjects, marks, moderation, grade rules, report generation, and release.
- `[NEXT] Admissions` — enquiries, applicants, documents, interviews, stage transitions, decisions, consent, and retention.
- `[NEXT] Fees/payments` — fee plans, invoices, concessions, ledger entries, payment intents, webhooks, reconciliation, refunds, and receipts.
- `[NEXT] Transport` — routes, stops, vehicles, drivers, assignments, trip state, location events, incidents, and guardian visibility.
- `[NEXT] HR/payroll` — staff profiles, employment, attendance/leave, payroll runs, deductions, approvals, and salary documents.
- `[NEXT] Security/gate` — visitors, purpose, host approval, identification reference, permitted zones, entry/exit, student pickup, and pass revocation.
- `[NEXT] Documents` — templates, render models, versions, approval, watermark, signature status, signed URL, and download history.
- `[NEXT] Notifications` — templates, recipients, consent, channel, queue, delivery result, retries, and quiet hours.
- `[NEXT] Analytics` — approved aggregates, de-identification, metric definitions, freshness, lineage, and restricted export.
- `[NEXT] Audit` — append-only actor/action/entity/outcome events created server-side for sensitive reads and all writes.

## Frame 11 · API contract map

- `[NEXT] session.get / signIn / signOut / refresh / revoke`.
- `[NEXT] profile.get / updatePreferences / listSessions`.
- `[NEXT] students.listLinked / get / listGuardians`.
- `[NEXT] classes.listAssigned / getRoster / getSchedule`.
- `[NEXT] attendance.list(classId,date) / save(classId,date,marks,version) / history(studentId)`.
- `[NEXT] homework.list / get / create / update / publish / archive`.
- `[NEXT] announcements.list / create / publish / archive`.
- `[NEXT] admissions.list / get / createEnquiry / updateStage / attachDocument / decide`.
- `[NEXT] exams.list / getMarks / saveMarks / submitReview / publishResults`.
- `[NEXT] fees.getAccount / listInvoices / createPaymentIntent / listReceipts / requestSupport`.
- `[NEXT] transport.getAssignment / getTrip / listStops / reportIncident`.
- `[NEXT] hr.listStaff / getLeave / reviewLeave / getPayroll / approvePayroll`.
- `[NEXT] security.listPasses / createPass / approve / checkIn / checkOut / revoke`.
- `[NEXT] operations.list(module,filters) / get(module,id) / update(module,id,patch,version)`.
- `[NEXT] documents.get(type,id) / render / requestDownload`.
- `[NEXT] analytics.summary(period,scope) / exportApprovedDataset`.
- `[NEXT] audit.list(entityType,entityId)` — read permission required; creation is never client-controlled.
- `[NEXT] Common response metadata` — request ID, server time, version, pagination, data freshness, and deprecation warning.

## Frame 12 · Core data model

- `[NEXT] School` → academic years, terms, campuses, departments, policies, and public content owners.
- `[NEXT] User` ↔ school memberships ↔ roles/scopes ↔ sessions/devices.
- `[NEXT] Student` ↔ guardians; student ↔ enrollment ↔ class/section/academic year.
- `[NEXT] Teacher` ↔ subject/class assignments ↔ timetable.
- `[NEXT] Attendance session` → class/date → student marks → reason/correction/version/audit.
- `[NEXT] Course` → lesson → assignment → submission → feedback.
- `[NEXT] Assessment` → subject → marks → moderation → report/version/release.
- `[NEXT] Applicant` → enquiry → consent → documents → interview → stage history → decision.
- `[NEXT] Fee plan` → invoice → ledger → payment/reconciliation → receipt/refund.
- `[NEXT] Route` → stops → vehicle/driver assignment → trip/location/incident.
- `[NEXT] Employee` → employment/leave → payroll run → earning/deduction → payslip.
- `[NEXT] Visitor/student movement` → approval → pass → check-in/out → revocation.
- `[NEXT] Document` → template/render/version/approval/storage/expiry/download event.
- `[NEXT] Notification` → template/recipient/channel/consent/delivery/retry.
- `[NEXT] Audit event` → actor/role/school/entity/action/before-after reference/time/request ID/outcome.
- `[RISK] Avoid personal data in URLs, analytics events, application logs, screenshots, and client error text.`

## Frame 13 · End-to-end workflow swimlanes

### Teacher attendance

- `[NEXT] Teacher selects assigned class/date` → frontend loads saved marks + version → teacher edits draft → API validates scope → transaction saves marks → audit event → summary refresh → parent sees linked-student result.
- `[NEXT] Conflict path` — stale version returns conflict; UI compares server result, preserves draft, and asks teacher to reload or resolve.
- `[NEXT] Offline mobile path` — encrypted local draft → queued sync → visible pending state → server conflict handling; never show durable success before confirmation.

### Admissions

- `[NEXT] Family submits enquiry + consent` → validation/rate limit → admissions queue → owner assignment → document request → interview → decision → retention/archive.

### Fees

- `[NEXT] Invoice published` → parent reviews → hosted/tokenized payment flow → signed provider webhook → reconciliation → ledger update → receipt generation → notification + audit.
- `[RISK] Browser/app never stores card or UPI credentials and never marks paid from client redirect alone.`

### Exams

- `[NEXT] Teacher enters marks` → validation → subject review/moderation → class completion check → authorized publish → versioned report → parent notification.

### Gate pass

- `[NEXT] Request` → host/guardian approval → security review → pass issue → identity check → check-in/out or student release → revoke/expire → audit/retention.

### Transport

- `[NEXT] Route assignment` → trip starts → location/stop events → guardian-safe status → delay/incident alert → trip closes → retention.

## Frame 14 · Security, privacy, and compliance

- `[DECISION] Data owner, privacy approver, incident owner, and support owner`.
- `[DECISION] Retention/deletion periods` — applicants, attendance, results, fees, payroll, visitor logs, vehicle history, exports, backups, and audit.
- `[NEXT] Authentication controls` — secure cookies/tokens, expiry, refresh rotation, revocation, session list, step-up verification, and sign-in rate limits.
- `[NEXT] Authorization tests` — allow and deny cases for every role, relationship, module, document, export, and write.
- `[NEXT] Web protections` — CSRF for cookie auth, CSP, secure headers, input/output validation, dependency review, and secret scanning.
- `[NEXT] Encryption` — TLS in transit, managed encryption at rest, controlled keys, and secret rotation outside Git.
- `[NEXT] Audit protection` — tamper-resistant append-only storage and restricted review access.
- `[NEXT] Export controls` — purpose, approval, minimum fields, expiry, watermark, download audit, and revocation.
- `[NEXT] Upload controls` — allowed file types, size limit, malware scan, quarantine, signed download, and content retention.
- `[NEXT] Privacy UX` — consent, notice, correction request, deletion request, and clear support contact.
- `[RISK] Real records must never enter fixtures, demo storage, Git, issues, screenshots, analytics, or test recordings.`

## Frame 15 · Quality, testing, and acceptance

- `[NOW] Fast regression suite` — attendance, authentication, permissions, and operations state tests.
- `[NOW] Build gate` — `npm test` and `npm run build`.
- `[NEXT] Frontend unit tests` — formatters, permissions presentation, adapters, reducers, validation, and error mapping.
- `[NEXT] Component tests` — forms, dialogs, tables, filters, mobile navigation, focus return, and state variants.
- `[NEXT] End-to-end tests` — parent sign-in, teacher attendance save/reload/correction, homework, staff role access, document authorization, and direct route refresh.
- `[NEXT] API contract tests` — schema compatibility between web, future app, and backend.
- `[NEXT] Backend integration tests` — database transactions, concurrency, jobs, webhooks, documents, and audit.
- `[NEXT] Security tests` — broken access control, session expiry/revocation, rate limit, CSRF, input validation, export access, and file upload abuse.
- `[NEXT] Accessibility tests` — keyboard, screen reader, 200% zoom, contrast, reduced motion, and 320/390 phone layouts.
- `[NEXT] Performance tests` — public Core Web Vitals, portal/API latency, large rosters/tables, export jobs, and peak attendance time.
- `[NEXT] Recovery tests` — backup restore, job retry, dependency outage, payment webhook replay, and rollback.
- `[NEXT] Real-device matrix` — supported Windows/macOS browsers plus agreed Android/iOS devices for the future app.

## Frame 16 · DevOps, environments, and release

- `[NEXT] Environments` — local, test, preview, staging, and production with separate data and credentials.
- `[NEXT] CI` — install, lint/format, unit/integration, accessibility checks, build, dependency/security scan, and artifact report.
- `[NEXT] Pull-request previews` — fictional/sanitized data only; direct-route and responsive smoke tests.
- `[NEXT] Database migrations` — reviewed, reversible where possible, versioned, tested on representative synthetic data, and separately approved for destructive changes.
- `[NEXT] Deployment` — immutable build, environment validation, health check, smoke test, progressive rollout where practical, and rollback.
- `[NEXT] Observability` — request IDs, structured logs, latency/error dashboards, health checks, uptime alerts, queue depth, and job failure alerts.
- `[NEXT] Client monitoring` — redacted errors, release version, route/module, and support reference; never raw form or student fields.
- `[NEXT] Backup and restore` — encrypted backups, tested restore target, recovery time/recovery point objectives, and drill evidence.
- `[NEXT] Incident runbook` — severity, owner, communication, containment, recovery, data assessment, and post-incident actions.
- `[NEXT] Release evidence` — merged issues, CI result, tested deployment URL/date, screenshots, known gaps, rollback owner, and release notes.

## Frame 17 · Analytics and data governance

- `[NEXT] Metric dictionary` — name, question answered, formula, source tables, grain, filters, owner, freshness, and caveats.
- `[NEXT] Product events` — sign-in success/failure category, navigation, task completion, error/retry, and notification outcome with no personal payload.
- `[NEXT] Operational metrics` — attendance completion, missing marks, application ageing, fee reconciliation, route delays, payroll review, pass closure, and document generation.
- `[NEXT] Public metrics` — page performance, admissions enquiry completion, calendar download, contact action, and broken links.
- `[NEXT] Data quality rules` — required fields, valid ranges, duplicates, relationship integrity, freshness, reconciliation, and exception queue.
- `[NEXT] Analyst workspace` — de-identified aggregates, approved dimensions, minimum-group thresholds, data freshness, lineage, and read-only export controls.
- `[NEXT] Dashboard trust states` — last updated, definition link, partial data warning, unavailable state, and drill-down permission.
- `[RISK] Analytics is not a second unrestricted database` — access follows approved purpose and minimum necessary fields.

## Frame 18 · Web + mobile sharing strategy

- `[NEXT] Share domain contracts, schemas, copy keys, design tokens, icons, and validation rules where platform-compatible.`
- `[NEXT] Keep platform UI separate` — web tables/hover/print differ from mobile navigation, gestures, camera, files, and push.
- `[NEXT] Backend remains the shared source of truth` — no business rule that exists only in a web component or only in the app.
- `[NEXT] Mobile offline policy per feature` — read cache, editable draft, queued write, prohibited offline action, conflict behavior, and expiry.
- `[NEXT] Deep-link map` — notification → authorized screen → sign-in/step-up → intended record with safe fallback.
- `[NEXT] Version compatibility` — minimum app version, API deprecation window, forced/optional update, and feature flags.
- `[NEXT] Device security` — encrypted storage, no sensitive logs/screenshots, session revocation, compromised-device policy, and remote logout.
- `[NEXT] Mobile release` — internal testing, staged rollout, crash monitoring, privacy declarations, support, and rollback/hotfix path.

## Frame 19 · Team ownership and handoff

- `[NOW] Priyanshu · backend and release owner` — architecture decisions, APIs, database, authorization, security, deployment, and production approval.
- `[NOW] NapsterAD · frontend and UX owner` — journeys, design system, responsive web, accessibility, frontend adapters, screenshots, and design review.
- `[NOW] Hari · data and analytics owner` — entity definitions, metric dictionary, fictional datasets, reconciliation rules, dashboards, and data-quality acceptance.
- `[NOW] Manish · QA owner` — test plan, device/browser matrix, bug reproduction, regression evidence, release smoke checks, and verification sign-off.
- `[NEXT] One issue = one accountable owner` — reviewers and helpers do not replace ownership.
- `[NEXT] Handoff card must contain` — user outcome, current evidence, approved design/flow, API/data dependency, states, acceptance criteria, test evidence, and known gaps.
- `[NEXT] WIP limit` — maximum two active items per person unless the owner explicitly approves an exception.

## Frame 20 · Delivery sequence and dependencies

1. `[NOW] Stabilize and document the current demo` — preserve the verified public, parent, teacher, operations, and print journeys.
2. `[NEXT] Approve production decisions` — identity, runtime, database, hosting region, owners, retention, backups, and incident process.
3. `[NEXT] Create frontend service interfaces and demo adapters` — remove direct storage/vendor coupling from screens without changing behavior.
4. `[NEXT] Implement identity + relationship model + server authorization` — prerequisite for every real private record.
5. `[NEXT] Deliver attendance vertical slice` — web API, persistence, audit, concurrency, parent read view, tests, monitoring, and recovery.
6. `[NEXT] Deliver communications and learning vertical slice` — homework, notices, attachments, notification preferences, and delivery status.
7. `[NEXT] Deliver admissions and approved public-content workflow`.
8. `[NEXT] Deliver exams/results and document service`.
9. `[NEXT] Deliver fees with hosted payment/reconciliation` only after security and finance ownership are approved.
10. `[NEXT] Deliver transport, HR/payroll, and security workflows` as separately approved domains.
11. `[LATER] Start mobile implementation` after stable identity, attendance APIs, design tokens, notification contract, and offline policy exist.

## Frame 21 · Decision parking lot

- `[DECISION] Backend runtime/framework and maintainer`.
- `[DECISION] Database, object storage, queue, and hosting region`.
- `[DECISION] Identity provider versus owned authentication`.
- `[DECISION] Single-school versus multi-school tenancy at launch`.
- `[DECISION] Parent–student and teacher–class assignment/verification process`.
- `[DECISION] Approved public content owner and review cadence`.
- `[DECISION] Admissions queue owner and consent/retention policy`.
- `[DECISION] Payment provider, finance reconciliation owner, and refund policy`.
- `[DECISION] Transport location provider, update frequency, guardian visibility, and retention`.
- `[DECISION] Digital signature/legal validity requirements for reports, payroll, and gate passes`.
- `[DECISION] Notification channels, provider, quiet hours, emergency override, and language support`.
- `[DECISION] Supported browsers/devices, accessibility acceptance owner, and launch SLA`.
- `[DECISION] Mobile framework, offline scope, app-store ownership, and minimum supported OS`.

## Definition of ready

- User and journey are named.
- Current evidence or problem is attached.
- Design/flow and all visible states are approved.
- API/data/security dependencies are known.
- One owner, one priority, one target, and an estimate are set.
- Acceptance criteria can be observed and tested.

## Definition of done

- Acceptance criteria pass on the agreed role, data scope, viewport, and device.
- Loading, empty, error, permission, offline, and conflict states are handled where applicable.
- Authorization is tested on the server for private data; menu visibility alone is not accepted.
- Accessibility, responsive behavior, performance, privacy, logs, and audit impact are reviewed.
- Automated checks and required manual journeys pass.
- Documentation, screenshots, API contract, metric definitions, and release notes are updated.
- The pull request is reviewed and merged; the deployment is smoke-tested; follow-up gaps have issues.

## Whiteboard maintenance rule

When the team approves a whiteboard decision, create or update the GitHub issue and link both ways. Do not use a sticky-note position as the only record of priority or completion. Review this map at the start of each milestone and archive superseded flows instead of silently deleting their history.
