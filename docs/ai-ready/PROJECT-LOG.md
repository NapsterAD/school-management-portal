# Project log

Use this log for durable evidence, decisions, and handoffs. A commit or PR can carry the detail. Record the outcome and link to where it was verified. Dates are shown in India Standard Time.

## History

| Date | Event | Evidence |
| --- | --- | --- |
| 2026-11-26 | The initial school website and teacher/parent demo were uploaded. | [Initial upload](https://github.com/Priyanshu-Sinha176/school-management-portal/commit/a2abb1c) |
| 2026-11-27 | Installed dependencies were removed from the Git tree and `.gitignore` was added. The generated `dist/` directory was still tracked at the handbook baseline. | [Dependency cleanup](https://github.com/Priyanshu-Sinha176/school-management-portal/commit/a3c097f) · [Tracked build](https://github.com/Priyanshu-Sinha176/school-management-portal/tree/62c1727/dist) |
| 2026-11-27 | A Vercel rewrite was added so direct requests to app routes serve the React entry page. | [Routing commit](https://github.com/Priyanshu-Sinha176/school-management-portal/commit/62c1727) · [Vercel config](../../vercel.json) |
| 2026-11-28 | Browser review verified the `virid` homepage and both demo sign-ins. The old `lyart` link in GitHub’s About section returned a Vercel 404. At 390 px, the live home header obscured the About heading and the live attendance table required horizontal scrolling to reach Absent. The closed mobile portal menu also received keyboard focus off-screen. | [Working demo](https://school-management-portal-virid.vercel.app/portal) · [Home styles](../../src/home.css) · [Portal styles](../../src/style.css) |
| 2026-11-28 | In a browser running the checked-in bundle locally, a teacher’s saved absence was lost after reload. The live deployment served the same asset filenames during review. The save test was performed locally. | [Teacher attendance handler](../../src/Portal.jsx#L64-L65) · [Checked-in bundle entry](../../dist/index.html) |
| 2026-11-28 | This contributor handbook was prepared on a fork branch. | [Handbook index](README.md) |
| 2026-11-28 | The design resource catalog and applied mobile reviews from Android Video Downloader informed a shared web and mobile UX reference. The guide records the school portal audit scope and proposed verification for each platform. | [Web and mobile UX reference](DESIGN-RESOURCES.md) |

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
