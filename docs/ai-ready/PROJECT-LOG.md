# Project log

Use this log for durable evidence, decisions, and handoffs. A commit or PR can carry the detail. Record the outcome and link to where it was verified. Dates are shown in India Standard Time.

## History

| Date | Event | Evidence |
| --- | --- | --- |
| 2026-11-26 | The initial school website and teacher/parent demo were uploaded. | [Initial upload](https://github.com/Priyanshu-Sinha176/school-management-portal/commit/a2abb1c) |
| 2026-11-27 | Installed dependencies were removed from the Git tree and `.gitignore` was added. The generated `dist/` directory was still tracked at the handbook baseline. | [Dependency cleanup](https://github.com/Priyanshu-Sinha176/school-management-portal/commit/a3c097f) · [Tracked build](https://github.com/Priyanshu-Sinha176/school-management-portal/tree/62c1727/dist) |
| 2026-11-27 | A Vercel rewrite was added so direct requests to app routes serve the React entry page. | [Routing commit](https://github.com/Priyanshu-Sinha176/school-management-portal/commit/62c1727) · [Vercel config](../../vercel.json) |
| 2026-11-28 | Browser review verified the `virid` homepage and both demo sign-ins. The old `lyart` link in GitHub’s About section returned a Vercel 404. At 390 px, the live home header obscured the About heading and the live attendance table required horizontal scrolling to reach Absent. The closed mobile portal menu also received keyboard focus off-screen. | [Working demo](https://school-management-portal-virid.vercel.app/portal) · [Home styles](../../src/home.css) · [Portal styles](../../src/style.css) |
| 2026-11-28 | In a browser running the checked-in bundle locally, a teacher’s saved absence was lost after reload. The live deployment served the same asset filenames during review. The save test was performed locally. | [Teacher attendance handler](https://github.com/Priyanshu-Sinha176/school-management-portal/blob/62c172718c3e82920ebe78fddba690a97a2ef96b/src/Portal.jsx#L64-L65) · [Checked-in bundle entry](../../dist/index.html) |
| 2026-11-28 | This contributor handbook was prepared on a fork branch. | [Handbook index](README.md) |
| 2026-11-28 | The design resource catalog and applied mobile reviews from Android Video Downloader informed a shared web and mobile UX reference. The guide records the school portal audit scope and proposed verification for each platform. | [Web and mobile UX reference](DESIGN-RESOURCES.md) |
| 2026-11-28 | The UX audit changes were implemented in the web demo. Local browser checks covered attendance across dates and reloads, the linked parent history, keyboard navigation and dialog focus, homework removal and undo, and 320–390 px reflow. The frontend was then integrated into the upstream modular portal structure and Learning route. | [Attendance screen](../../src/portal/Attendance.jsx) · [Portal](../../src/portal/Portal.jsx) · [Public website](../../src/Home.jsx) |
| 2026-11-28 | Added a repeatable contributor test command and CI gate for attendance regressions and production builds. | [Package scripts](../../package.json) · [CI workflow](../../.github/workflows/ci.yml) |
| 2026-11-28 | Confirmed `NapsterAD` has write and triage access. Added collaboration roles, issue forms, default assignment, pull-request guidance, review ownership, label definitions, and a prepared project-board workflow. | [Collaboration guide](COLLABORATION.md) · [Project board plan](PROJECT-BOARD.md) · [Issue templates](../../.github/ISSUE_TEMPLATE) |
| 2026-11-28 | Provisioned 16 priority, area, workflow, design, task, and security labels in the upstream repository. Projects v2 board creation remains open because the connected token lacks `project` scope. | [Label definitions](../../.github/labels.yml) · [Project board setup](PROJECT-BOARD.md) |

## Decisions to record when agreed

- Which class and student identifiers connect teacher attendance to what parents see.
- Which production hosting URL and build settings the maintainer wants to support, including whether anything consumes checked-in `dist/`.
- Who will own the production access model, data retention, and the public content policy before real records enter the system.

## Handoff template

Copy this into a PR description, issue, or a dated entry here when it captures a lasting project decision.

```text
Date and owner
Issue or PR
Goal and scope
Decision or change
Verification performed and result
Open questions or blockers
Next step and owner, if known
```

Use issue and PR links for operational detail. Use fictional examples when a record or screenshot is needed.
