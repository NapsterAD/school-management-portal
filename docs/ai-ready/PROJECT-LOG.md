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
| 2026-11-28 | Redesigned the public pages and parent and teacher workspaces from the Design ui references. The design uses shared indigo and pastel tokens, a mobile navigation dock, and a consistent sign-in and dialog layout. Portal history restores the selected page, attendance drafts survive tab changes, and the bulk action preserves existing marks. The local production build passed the attendance regression suite and Chromium checks at desktop and phone widths. | [Shared styles](../../src/style.css) · [Portal shell](../../src/portal/Portal.jsx) · [Campus image](../../src/assets/northstar-campus.webp) |
| 2026-11-28 | Added homepage section highlighting and smooth navigation that accounts for the measured sticky header and portal dock. Chromium checks covered desktop and phone layouts, direct links, Back and Forward, reduced motion, and scrolling to portal records. | [Scroll handling](../../src/scroll.js) · [Browser checks](DEVELOPMENT.md#checks-before-review) |
| 2026-11-28 | Benchmarked the first 50 entries in Cfore’s national day co-ed school list. Direct retrieval reached 48 sites and 191 distinct public URLs, with two entries checked through indexed official pages. The recurring public gaps were admissions journeys, directions and tap-to-call, calendars, and school documents. | [50-school benchmark](SCHOOL-BENCHMARK.md) · [Interactive evidence](benchmarks/indian-school-websites-2026-11-28.html) · [Cfore list](https://www.cforerankings.com/national_best100_co_ed) |
| 2026-11-28 | Implemented the benchmark’s public information gaps. Added Admissions, Calendar, Curriculum, Contact, and Public information routes. Added the academic-year profile to the homepage, a `.ics` calendar, an email-draft admissions enquiry, tap-to-call and directions, verified-fact slots, and a footer navigation for deeper content. | [Public pages](../../src/PublicPages.jsx) · [Shared school content](../../src/school.js) · [Updated screens](assets/benchmark-update) |
| 2026-11-28 | Verified the updated public site in Chromium at 1440 × 1000, 390 × 844, and 320 × 844. All new routes rendered with the expected heading and title, mobile menu focus moved to the first link, the admissions jump settled 13 px below the 72 px sticky header, scroll-spy selected Admissions, all six public routes reflowed without horizontal overflow, and the console reported no errors. The attendance regression suite and production build passed. | [Benchmark report](SCHOOL-BENCHMARK.md#verification) · [Development checks](DEVELOPMENT.md#checks-before-review) |
| 2026-11-28 | Published the contributor branch and opened draft PR #3. GitHub reports the branch as mergeable. The merge state is unstable because Vercel reports **Authorization required to deploy**, and no GitHub Actions run has been created for the fork branch yet. | [PR #3](https://github.com/Priyanshu-Sinha176/school-management-portal/pull/3) · [Fork branch](https://github.com/NapsterAD/school-management-portal/tree/feat/ui-refinement-modular) · [CI workflow](../../.github/workflows/ci.yml) |
| 2026-11-28 | Added a professional staff mode to the teacher workspace while preserving the warmer public and parent presentation. Teacher tables now have saved filters, search, CSV export, tappable status controls, attendance exception ordering, bulk roster selection, and recent saved activity. | [Staff UI guidelines](STAFF-UI-GUIDELINES.md) · [Staff screens](assets/staff-density) · [Teacher portal](../../src/portal/Portal.jsx) |
| 2026-11-28 | Verified the staff mode at 1440 × 1000, 390 × 844, and 320 × 844. Overview, Attendance, Students, and Homework remained within the 320 px viewport, the Students risk filter reduced the roster to one record, the selected-row CSV export produced the expected header and record, and the parent view retained its family presentation. | [Development checks](DEVELOPMENT.md#checks-before-review) · [Staff capture set](assets/staff-density) |

## Campus image

The homepage uses an illustrative photograph for the demo school. The built-in ImageGen tool created it with this prompt.

> Create an original photorealistic editorial photograph for the homepage of a fictional modern international school in Patna, India. A honey-brick and sandstone school courtyard with a shaded two-story colonnade, a mature leafy tree, and three uniformed secondary-school students with backpacks walking toward class in the middle distance, candid side or back views. Welcoming morning light, warm neutral masonry, soft sage foliage, natural navy and white uniforms, realistic architectural photography with fine detail. Wide 4:3 composition with the subjects and the architecture balanced in the middle so it crops well on phones. The interface will sit beside the image. No signs, lettering, logos, watermarks, or graphics.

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
