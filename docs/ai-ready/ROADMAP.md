# Development roadmap

The goal is a portal that families can use to find timely information and teachers can trust to record daily attendance. The current application is a client-side demo. The milestones below are proposed. Link each milestone to a GitHub issue or pull request when work starts and record the outcome in the project log. Use the same journeys and state definitions when planning web and future app changes. [Web and mobile UX reference](DESIGN-RESOURCES.md)

## Milestone 1 · Make changes easy to verify

**Status** Setup instructions, issue templates, pull-request template, and CI are implemented. The linked project board and repository website URL still need owner setup.

- Match CI to the documented Node version. Add a pull-request build check that uses `npm ci` and also runs on pushes to upstream `main`.
- Create the linked **School Portal Delivery** project with the fields and status workflow in the [project-board plan](PROJECT-BOARD.md). Create the prepared tasks and assign one owner to each.
- Have a maintainer update the repository's public website link to the active deployment. Verify that the home, directory, and portal routes open directly and after refresh.
- Document the build and smoke test results in each PR. Once the team agrees on the build check, upstream maintainers can decide whether to require it before merge.

**Acceptance** A clean checkout installs and builds with the documented Node version. A test PR visibly reports its build result, and the repository homepage opens the active deployment. Check the public routes and both demo sign-in entry paths from the [development guide](DEVELOPMENT.md).

## Milestone 2 · Make teacher attendance reliable on a phone

**Status** Implemented in the browser demo. A local browser check verified date isolation and persistence at phone width.

- Start students as **Unmarked** for a date with no saved records. Provide a deliberate **Mark all present** action and per-student overrides.
- Show the class and date beside the roster. At phone width, keep each student and their attendance choices in view without horizontal scrolling.
- Persist each mark under a stable key that includes the class, attendance date, and student ID. Reuse the demo's storage boundary and preserve existing demo data. Show success only after the write succeeds, and give a recovery path on failure.
- Derive teacher counts from the recorded class instead of displaying hard-coded totals. Keep changes for each date separate and let a teacher correct a saved mark.

**Acceptance** At 390 px, a teacher can find a student, mark them absent, save, and reopen attendance after navigation and reload to see the same mark. Saving a correction updates the same record. Switching dates shows the appropriate set of marks. Dashboard and roster counts agree.

## Milestone 3 · Give parents a useful daily view

**Status** Implemented for the linked demo account. Local browser checks covered the next deadline, fee contact, and linked attendance history.

- Define and review the relationship between a demo parent and their child before connecting parent attendance to teacher records. Use student IDs and the same saved attendance data to show current history for that child.
- Put upcoming homework, fees with due dates, and time-sensitive announcements near the top of the parent overview. Clearly distinguish unpaid amounts, paid amounts, and unavailable receipts. Provide an actionable office contact while receipts are unavailable.
- Provide clear empty and error states. Distinguish an unmarked day from an absence in the UI.

**Acceptance** In the same browser, a teacher's saved mark appears in the linked demo parent's view after switching roles. A parent can identify the next homework deadline and any fee amount and due date. Missing attendance shows an understandable state.

## Milestone 4 · Improve access and public navigation

**Status** Implemented for web. Local checks covered compact layouts, sign-in labels, and keyboard focus. A deployed preview and assistive-technology checks remain open.

- Fix the mobile header and anchor offsets, and use a clear portal sign-in entry with Parent and Teacher choices. Label the faculty directory clearly and give Student Resources actual calendars, forms, and learning links.
- Associate sign-in fields with their visible labels and make sign-in help actionable. Give icon-only controls accessible names. Keep the closed mobile drawer out of the tab order.
- On dialogs, move focus into the open dialog, support Escape, and return focus to the opener. Make errors and save states perceivable through assistive technology. Check normal text contrast against the [WCAG 2.2 AA threshold](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- Unify school identity across the public pages and portal. Replace placeholder public information with approved copy and actionable contact links. Keep real roster details inside authorized views.

**Acceptance** At 390 px and 200% zoom, a visitor can navigate to a homepage section and reach both sign-in choices. A keyboard user can use sign-in, the drawer, and the homework dialog with visible focus. Errors and confirmations are understandable, and reviewed normal text reaches 4.5:1 contrast.

## Milestone 4B · Complete the public family-information journey

**Status** Implemented with demo content. The [50-school benchmark](SCHOOL-BENCHMARK.md) identified admissions, dates, contact, curriculum, and disclosure as recurring family needs. Chromium checks passed at 1440 × 1000 and 390 × 844.

- Add a dated admissions page with grade context, preparation, a clear application boundary, and an accessible enquiry flow.
- Add a public calendar with labelled event types, audiences, times, and an importable `.ics` download.
- Add a curriculum overview and a public information register that clearly separates available content from school-approved documents.
- Turn the homepage office block into phone, email, hours, directions, and public-information actions. Keep profile and contact values in one shared source.
- Preserve the six-link public header and use the footer for deeper information so the mobile menu remains scannable.

**Acceptance** A family can identify the entry year and grades, prepare or send an admissions enquiry through the displayed channel, download the calendar, find directions, and distinguish verified documents from pending ones. A mobile keyboard user can open the menu, focus the first destination, jump to a section below the sticky header, and reach every public page through the footer.

**Production dependency** Replace all demo profile, contact, admissions, calendar, and document status content with school-approved values. Decide whether admissions enquiries continue through email or connect to a staff queue.

## Milestone 4C · Separate professional staff density from family-facing design

**Status** Implemented for the teacher demo. The public website and parent portal retain their current visual character.

- Use a neutral staff shell with class, academic year, date, enrollment, and attention context.
- Reduce title sizes, card radii, shadows, and spacing in the teacher workspace.
- Put unmarked attendance, pending assignments, and urgent notices ahead of generic actions.
- Add saved filters, search, CSV export, responsive tables, roster selection, and bulk attendance controls.
- Add recent activity for saved teacher changes and retain undo and failure states.
- Document the family and staff presentation modes for web and future mobile implementation.

**Acceptance** A teacher can identify today's class, find unfinished work, filter a roster or assignment view, export it, and review a saved change. Public and parent screens keep the warmer Northstar presentation. The staff workspace remains usable at 390 px and reflows without page-level horizontal overflow at 320 px.

## Milestone 5 · Prepare for real school data

**Status** Planned. Requires maintainer decisions and a separate production readiness review.

**Local prototype completed** Staff subroles, least-privilege navigation, protected document views, browser-local operation reviews, audit activity, analyst read-only reporting, visible storage failures, and an app recovery boundary are implemented with fictional data. These flows validate product navigation only; they do not satisfy the production acceptance below.

- Agree on the backend, identity provider, hosting, data owner, and minimum student fields. Document how parent-child and teacher-class relationships are assigned and managed.
- Use server-side authentication and authorization for each record and write action. Store attendance, assignments, and notices centrally. Test authorized and unauthorized access for each role with synthetic records.
- Define how staff handle approved data, retention, backups, recovery, audit events, and support. Keep credentials and real student records out of the repository, demo browser storage, screenshots, and test data.

**Acceptance** The maintainer approves a backend and privacy plan. Synthetic-data checks demonstrate that parents can see only their linked students, teachers can manage only assigned classes, and persisted data survives a new session in another browser. The team verifies recovery and support procedures before introducing real records.

Use these entry points to locate the affected code. [Portal](../../src/portal/Portal.jsx) · [Staff tools](../../src/portal/staffTools.js) · [Public home](../../src/Home.jsx) · [Public information pages](../../src/PublicPages.jsx) · [Shared school content](../../src/school.js) · [Learning](../../src/Learning.jsx) · [Routing](../../src/main.jsx) · [Deployment configuration](../../vercel.json)
