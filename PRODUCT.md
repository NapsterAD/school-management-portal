# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Northstar serves prospective families browsing school information, parents checking one linked student's school record, and teachers completing daily classroom tasks. Additional staff roles shown in the Stitch export remain proposed product scope.

## Product Purpose

The public website helps families find current admissions, calendar, curriculum, contact, faculty, and learning information. The portal gives parents a daily view of attendance, homework, results, fees, and announcements. It gives teachers a reliable way to record attendance and manage classroom information. Success means each audience can find or complete its primary task quickly on a phone and desktop.

## Operating Context

The current application is a React and Vite demo deployed as a website. Parent and Teacher sign-ins use demo credentials. Attendance, homework, announcements, saved views, and recent activity use browser-local storage. Results and fee values are synthetic fixtures. A future mobile app is expected to reuse the same product concepts and eventual APIs.

## Capabilities and Constraints

- Preserve all current public routes, direct route loading, calendar download, study planner, email enquiry, role sign-in, attendance save and retry, CSV export, and portal navigation.
- Keep demo records synthetic until server authentication, role permissions, shared persistence, audit history, and school data policies exist.
- Treat payment processing, live transport, staff Admissions CRM, payroll, gate passes, and report-card publishing as future workflows.
- Support phone widths from 320 px, keyboard navigation, visible focus, reduced motion, and 200% zoom.

## Brand Commitments

Use the Northstar International School name, school mark, Patna demo location, current approved school profile fields, and plain institutional language. Stitch screens are a visual and product reference. They do not authorize new factual claims or operational capabilities.

## Evidence on Hand

- `src/` contains the working demo and its current content.
- `docs/ai-ready/` contains architecture, staff UI, collaboration, and roadmap context.
- The Stitch export supplies 22 desktop, mobile, and printable design references.
- `outputs/northstar-revamp/all-screens/` contains the 65-screen current capture set.
- Real policies, prospectus files, testimonials, school statistics, and production records have not been supplied.

## Product Principles

- Put the next meaningful task before broad summaries.
- Keep public, family, and staff experiences recognizably Northstar while matching each audience's working context.
- Preserve trust through dated information, explicit status, clear recovery, and truthful demo labels.
- Build responsive web features so their data and state model can later support a mobile app.

## Accessibility & Inclusion

Interactive controls need accessible names, visible keyboard focus, native semantics, readable contrast, and touch-friendly targets. Dialogs and navigation must manage focus correctly. Important status and errors must remain available beyond transient notifications.
