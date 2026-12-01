# School Website + Teacher/Parent Portal

A React + Vite school website with Parent, Teacher, and role-scoped staff demo workspaces.

For the project structure, development workflow, proposed implementation plan, and project history, start with the [contributor handbook](docs/ai-ready/README.md).

## Live demo

- [School website](https://school-management-portal-virid.vercel.app/)
- [Parent portal](https://school-management-portal-virid.vercel.app/portal)
- [Teacher portal](https://school-management-portal-virid.vercel.app/portal?role=teacher)

## Pages

- `/` — Public school homepage with dated notices, admissions, academics, school activities, and office contact information.
- `/teacher-corner` — Faculty directory.
- `/student-corner` — Student resources, including a sample study planner and school notices.
- `/learning` — Learning hub with class notes, assignments, study materials, and educational resources.
- `/admissions` — Admissions status, entry grades, preparation steps, and an accessible email-enquiry flow.
- `/calendar` — Term dates and school events with an importable `.ics` calendar download.
- `/curriculum` — Stage-by-stage curriculum overview and learning areas.
- `/contact` — Office hours, phone, email, and directions.
- `/school-information` — Public information links and the status of school-supplied documents.
- `/portal` — Portal sign-in with Parent selected by default.
- `/portal?role=teacher` — Portal sign-in with Teacher selected by default.
- `/operations` — Protected, responsive operations prototype for Admissions, Learning, Exams, Fees, Transport, HR, Security, Analytics, and printable documents. Sign in through `/portal?role=staff` first.
- `/operations-document?type=payslip` — Focused printable salary-slip and gate-pass document views. See the [22-screen implementation map](docs/ai-ready/STITCH-SCREEN-MAP.md).

The public site was shaped by a [50-school Indian website benchmark](docs/ai-ready/SCHOOL-BENCHMARK.md). The full [interactive evidence report](docs/ai-ready/benchmarks/indian-school-websites-2026-11-28.html) contains each school, rank, official site, sampled pages, and observed public features.

The Parent portal keeps the warm, spacious family presentation. The Teacher portal uses a denser professional staff mode with saved filters, searchable tables, CSV export, contextual attention items, bulk roster actions, and recent activity. Read the [staff UI guidelines](docs/ai-ready/STAFF-UI-GUIDELINES.md) before extending either workspace.

The Operations prototype consolidates all 22 Stitch references into reusable desktop, mobile, and print routes. Its records and actions are synthetic; it does not provide production admissions, payments, GPS tracking, payroll processing, report publishing, or campus access control.

## Run locally

Use Node.js 22.12.0 or later on the Node 22 release line. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`. For build, preview, and smoke checks, see the [development guide](docs/ai-ready/DEVELOPMENT.md).

## Demo portal credentials

Select a role and click **Use demo credentials**, or enter the sample details below.

| Role | Email | Password |
| --- | --- | --- |
| Parent | `parent@northstar.edu` | `parent123` |
| Teacher | `teacher@northstar.edu` | `teacher123` |
| Administrator | `admin@northstar.edu` | `admin123` |
| Admissions | `admissions@northstar.edu` | `admissions123` |
| Accounts | `accounts@northstar.edu` | `accounts123` |
| Transport | `transport@northstar.edu` | `transport123` |
| HR | `hr@northstar.edu` | `hr123` |
| Security | `security@northstar.edu` | `security123` |
| Analyst | `analyst@northstar.edu` | `analyst123` |

In the teacher demo, select a school date, mark the class, and save. Marks are stored by class, date, and student on the current browser and origin. Sign in as Parent in the same browser to see the linked demo student's saved marks alongside earlier sample attendance history.

## Contributing and project management

New to GitHub? Follow the [first contribution guide](docs/ai-ready/GITHUB-QUICK-START.md). If you're working with a coding assistant, copy the [AI task context template](docs/ai-ready/AI-CONTEXT-TEMPLATE.md).

Start substantial changes with a structured issue. The repository includes design, bug, and accessibility issue forms with `NapsterAD` as the default assignee, a pull-request template, review ownership, and a defined project-board workflow.

Read the [collaboration guide](docs/ai-ready/COLLABORATION.md) for roles, assignments, review rules, and branch protection. Use the [project-board plan](docs/ai-ready/PROJECT-BOARD.md) for fields, statuses, automation, and the prepared task backlog.

## Important notes

The portal is a front-end prototype with demo authentication and browser-local storage. Staff permissions improve demo navigation but are not a security boundary. Use fictional records while developing or testing. A production release with real student information requires server-side authentication, authorization, shared storage, audit retention, and recovery. See the [architecture guide](docs/ai-ready/ARCHITECTURE.md) and [production integration contract](docs/ai-ready/PRODUCTION-INTEGRATION.md).

Replace placeholder school branding, contact details, admissions dates, calendar events, document statuses, statistics, and notices with school-approved public content. The Admissions form prepares an email draft in the visitor's mail app. Connect it to a controlled staff queue if the school wants direct website submissions. Keep student records in authorized views once a production backend is available.
