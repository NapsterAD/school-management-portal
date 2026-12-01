# Production integration contract

This document is the handoff between the current fictional browser demo and a future production service. The current screens validate navigation, content hierarchy, role visibility, responsive behavior, and failure messages. They do not authenticate a real person, protect real records, transfer money, publish grades, track vehicles, or authorize campus access.

Use [BACKEND-PAGE-WORKFLOWS.md](BACKEND-PAGE-WORKFLOWS.md) as the implementation queue for each public page, portal view, operations module, and printable document. This contract remains the source of truth for shared security and release requirements.

## Decisions required before backend work

The maintainers must approve the identity provider, backend runtime, database, hosting region, school data owner, retention periods, backup targets, and incident owner. They must also define parent–student, teacher–class, and staff-role assignment processes. Do not add real records until these decisions and a privacy review are recorded.

## Role and permission baseline

| Role | Minimum production scope |
| --- | --- |
| Parent | Read only the linked students, their school-facing records, and allowed documents. |
| Teacher | Read assigned classes; write attendance, homework, remarks, and notices only for those assignments. |
| Administrator | Configure school operations through explicit privileged actions; no blanket database access from the browser. |
| Admissions | Read and update applicant records; no payroll, fees, or gate records. |
| Accounts | Read and update fee ledgers, receipts, and approved salary documents; no gate records. |
| Transport | Read assigned fleet and route operations; no academic or financial records. |
| HR | Read and update staff, leave, payroll review, and salary documents; no student gate records. |
| Security | Read and update approved visitor/student movement records; no salary documents. |
| Analyst | Read de-identified, approved reporting datasets; no operational writes or direct personal-record export. |

Every request must enforce role plus record scope on the server. Hiding a menu, route query, client session, or disabled button is never authorization.

## Service boundary

Keep React screens independent of a particular vendor. Add an `src/services/` interface with separate demo and production adapters. A practical first contract is:

- `session.get`, `session.signIn`, `session.signOut`, and `session.refresh` using secure, HTTP-only, same-site cookies.
- `attendance.list(classId, date)` and `attendance.save(classId, date, marks, version)` with optimistic concurrency.
- `operations.list(module, filters)`, `operations.get(module, id)`, and `operations.update(module, id, patch, version)`.
- `documents.get(type, id)` returning an authorized render model or a short-lived download URL.
- `analytics.summary(period, scope)` returning an approved aggregate, never raw unrestricted tables.
- `audit.list(entityType, entityId)` for authorized reviewers. Audit creation happens server-side from the authenticated actor.

Use consistent error codes for unauthenticated, forbidden, validation, conflict, unavailable, and rate-limited states. Preserve the current visible retry and recovery language, but replace “Saved to this browser demo” only after the server confirms a durable write.

## Data and security controls

- Encrypt traffic and managed storage; rotate secrets outside the repository.
- Validate every payload on the server and use stable opaque identifiers.
- Record actor, role, school, entity, action, before/after references, timestamp, request ID, and outcome in tamper-resistant audit storage.
- Define retention and deletion for applicants, attendance, payroll, visitor logs, exports, backups, and audit events.
- Protect exports with authorization, expiry, purpose, and audit logging. Avoid personal data in URLs, logs, analytics, screenshots, or client error messages.
- Add CSRF protection where cookie authentication is used, rate limits on sign-in and sensitive actions, session expiry, device/session revocation, and step-up verification for privileged work.
- Integrate a payment provider only through its hosted or tokenized flow. Never collect or store card or UPI credentials in this React app. Reconcile payments from signed provider webhooks before marking a ledger paid.

## Reliability and monitoring

Use structured server logs with request IDs, health checks, uptime alerts, latency/error dashboards, backup verification, and an incident runbook. Client monitoring must redact personal fields and receive school approval. Test restore procedures on synthetic data; a backup that has not been restored in a drill is not verified.

## Release gates

Before production data, all of these must pass:

1. Automated authorization tests for every role, record scope, document type, and write operation—including denied cases.
2. Shared persistence tests across new sessions and different browsers, concurrency/conflict tests, and audit verification.
3. Accessibility checks with keyboard, screen reader, 200% zoom, reduced motion, and phone layouts.
4. Security review covering dependencies, secrets, session handling, input validation, exports, logs, and abuse controls.
5. Recovery drill, monitoring alerts, support ownership, privacy approval, and a rollback plan.
6. Real-device checks for the supported web browsers and future mobile app shells.

The local `npm test` suite and UI smoke checks remain fast regression gates. They supplement—never replace—the production checks above.
