# Stitch screen implementation map

The supplied Stitch archive contains 22 reference screens. They are implemented as shared responsive routes rather than 22 disconnected copies. Desktop and mobile references reuse the same React state, content model, and components at different breakpoints.

**Completion status: 22 implemented, 0 screen references remaining.** The final parity pass added the Parent academic snapshot, dated family schedule, honest transport state, Teacher day schedule, guardian-communication prototype, parent-slip context, and assessment handoff without changing the established Northstar design system.

All operations records are fictional. Admissions CRM, payments, live transport, payroll, report publishing, security approval, and pass validation remain UI prototypes until production authentication, permissions, APIs, audit history, and data policies exist.

| # | Stitch reference | Implemented route or state | Coverage |
| --- | --- | --- | --- |
| 1 | `05_digital_learning_hub_lms` | `/operations?module=learning` | Responsive course delivery, live schedule, search and submission health |
| 2 | `official_salary_slip_format_printable_document` | `/operations-document?type=salary-format` | Faithful blank A4 salary format with institutional header, profile, payroll ledger, net-pay band, verification and print CSS |
| 3 | `parent_portal_student_dashboard` | `/portal` → Parent overview | Linked student, needs attention and progress summary |
| 4 | `13_visitor_student_gate_pass_document` | `/operations-document?type=student-gate-pass` | Student early-pickup pass with fictional identity, time/geofence/baggage panels, demo scan token and return stub |
| 5 | `10_staff_hr_payroll_portal` | `/operations?module=hr` | Payroll register, leave review and salary documents |
| 6 | `06_student_accounts_fee_portal` | `/operations?module=fees` | Ledger, billing selection and safe payment-request prototype |
| 7 | `12_official_salary_slip_payslip_document` | `/operations-document?type=payslip` | Dense completed A4 salary statement reconstructed from the supplied Stitch composition |
| 8 | `standalone_visitor_gate_pass_format_printable_document` | `/operations-document?type=visitor-pass` | Visitor movement pass with fictional portrait, permitted zones, inspected assets, demo scan token and return stub |
| 9 | `northstar_international_school_public_portal` | `/` | Responsive public school website |
| 10 | `mobile_staff_hr_salary_slip_viewer` | `/operations?module=hr` and payslip route at 390 px | Mobile payroll summary and salary document |
| 11 | `04_admissions_enrollment_portal` | `/operations?module=admissions` | Applicant pipeline, intake readiness and next actions |
| 12 | `07_examination_report_card_generation_module` | `/operations?module=exams` | Mark completion, exceptions and report preview |
| 13 | `mobile_teacher_workspace_attendance` | `/portal?role=teacher` at 390 px | Mobile Teacher overview and classroom actions |
| 14 | `mobile_digital_gate_pass_security` | `/operations?module=security` at 390 px | Mobile gate register, pass preparation and templates |
| 15 | `11_campus_security_visitor_gate_pass_management_portal` | `/operations?module=security` | Visitor register, approval inputs and printable passes |
| 16 | `08_transport_fleet_management_module` | `/operations?module=transport` | Fleet state, route progress, stops and alerts |
| 17 | `mobile_parent_portal_student_dashboard` | `/portal` at 390 px | Mobile Parent priorities and progress |
| 18 | `mobile_student_accounts_fee_portal` | `/operations?module=fees` at 390 px | Mobile student account, dues and payment-request entry |
| 19 | `mobile_admissions_enrollment_crm` | `/operations?module=admissions` at 390 px | Mobile admissions metrics and applicant queue |
| 20 | `mobile_exams_report_card_hub` | `/operations?module=exams` at 390 px | Mobile result readiness and marks queue |
| 21 | `teacher_workspace_attendance_portal` | `/portal?role=teacher&view=attendance` | Date-scoped, persistent Teacher attendance workflow |
| 22 | `mobile_transport_fleet_tracker` | `/operations?module=transport` at 390 px | Mobile route state and vehicle queue |

## Shared implementation

- [OperationsSuite.jsx](../../src/suite/OperationsSuite.jsx) owns Admissions, Learning, Exams, Fees, Transport, HR, Security, and the document centre.
- [OperationsDocument.jsx](../../src/suite/OperationsDocument.jsx) owns the four focused print views. The printable Stitch screens are spatial references rather than generic document inspiration: preserve their dense information order when making changes.
- [operationsData.js](../../src/suite/operationsData.js) contains synthetic fixtures.
- [operations-suite.css](../../src/suite/operations-suite.css) owns the desktop, phone and print layouts.
- Existing public and portal routes remain owned by their original files so attendance persistence, family tasks, and public information flows are not duplicated.

## Verification baseline

Check every operations module at 1440 × 1000 and 390 × 844. Confirm no page-level horizontal overflow, keyboard-visible focus, accessible form labels, table headers, explicit synthetic-data labeling, and non-destructive prototype feedback. Check all document types at desktop and phone widths and use browser Print Preview before release.
