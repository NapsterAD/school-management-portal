# School Website + Teacher/Parent Portal

A React + Vite school website built around the uploaded `teacher-student-portal.zip` project. [Live demo](https://school-management-portal-virid.vercel.app/)

For the project structure, development workflow, proposed implementation plan, and project history, start with the [contributor handbook](docs/ai-ready/README.md).

## Pages

- `/` — Public school homepage with About, Academics, Teacher Corner, Student Corner, notices, achievements, and contact sections.
- `/teacher-corner` — Public sample faculty directory.
- `/student-corner` — Public sample student directory.
- `/portal` — Portal sign-in with Parent selected by default.
- `/portal?role=teacher` — Portal sign-in with Teacher selected by default.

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

## Important notes

The portal is a front-end prototype with demo authentication and browser-local storage. Use fictional records while developing or testing. A production release with real student information requires server-side authentication, authorization, and shared storage. [Architecture guide](docs/ai-ready/ARCHITECTURE.md)

Replace placeholder school branding, contact details, statistics, and notices with school-approved public content. Keep student records in authorized views once a production backend is available.
