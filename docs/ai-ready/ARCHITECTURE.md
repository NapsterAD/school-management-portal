# Application architecture

The school website and role-based demo portal share one React application. Vite serves and builds it. Lucide supplies icons, and the UI uses plain CSS. All current school content and records are bundled examples or browser-local demo data.

## Routes and file ownership

[index.html](../../index.html) loads [src/main.jsx](../../src/main.jsx), which selects a screen from the browser pathname after removing trailing slashes. Unknown paths render a recovery page with a link to the school homepage. The public and portal screens share the demo school identity from [school.js](../../src/school.js).

| URL | Source | Behavior |
| --- | --- | --- |
| `/` | [Home.jsx](../../src/Home.jsx) and [home.css](../../src/home.css) | Dated notices, admissions, academics, school activities, office contact, and portal sign-in. |
| `/teacher-corner` | [TeacherCorner.jsx](../../src/TeacherCorner.jsx) and [corners.css](../../src/corners.css) | Faculty directory at its existing URL. |
| `/student-corner` | [StudentCorner.jsx](../../src/StudentCorner.jsx) and [corners.css](../../src/corners.css) | Public student resources at their existing URL. |
| `/learning` | [Learning.jsx](../../src/Learning.jsx) and [corners.css](../../src/corners.css) | Learning hub for class notes, assignments, study materials, and videos. |
| `/admissions` | [PublicPages.jsx](../../src/PublicPages.jsx) and [public-pages.css](../../src/public-pages.css) | Admissions status, grade profile, preparation, and an email-draft enquiry form. |
| `/calendar` | [PublicPages.jsx](../../src/PublicPages.jsx) and [public-pages.css](../../src/public-pages.css) | Dated term events and an importable calendar download. |
| `/curriculum` | [PublicPages.jsx](../../src/PublicPages.jsx) and [public-pages.css](../../src/public-pages.css) | Stage-by-stage curriculum and learning areas. |
| `/contact` | [PublicPages.jsx](../../src/PublicPages.jsx) and [public-pages.css](../../src/public-pages.css) | Office hours, phone, email, and directions. |
| `/school-information` | [PublicPages.jsx](../../src/PublicPages.jsx) and [public-pages.css](../../src/public-pages.css) | Available public information and the status of school-supplied documents. |
| `/portal` | [portal/Portal.jsx](../../src/portal/Portal.jsx) and [style.css](../../src/style.css) | Sign-in defaults to Parent. After sign-in, the parent workspace shows attendance, homework, results, fees, and announcements. |
| `/portal?role=teacher` | [portal/Portal.jsx](../../src/portal/Portal.jsx) and [style.css](../../src/style.css) | Sign-in starts with Teacher selected. The teacher workspace adds a roster, attendance marking, homework management, and announcement publishing. |
| `/operations?role=<role>&module=<id>&record=<id>` | [suite/OperationsSuite.jsx](../../src/suite/OperationsSuite.jsx) and [suite/operations-suite.css](../../src/suite/operations-suite.css) | Protected synthetic staff and teacher workflows. The signed session—not the query string—determines permissions. Module and record queries restore navigation with browser Back/Forward. |
| `/operations-document?type=<id>` | [suite/OperationsDocument.jsx](../../src/suite/OperationsDocument.jsx) | Protected salary-slip and gate-pass layouts with role checks and browser print/PDF support. |

The portal records its active page in the optional `view` query parameter. Browser Back and Forward restore a portal page and move focus to its heading. A valid password-free demo session survives reload in the same tab and reopens the requested page for that role; closing the tab ends sessionStorage-backed access. The compact portal has shortcuts for Home, Attendance, and Homework under its main content.

The shared visual properties live in [style.css](../../src/style.css). Public and portal screens share the [school brand component](../../src/SchoolBrand.jsx). Screen-specific CSS is imported by the entry point, so scope selectors to the relevant screen.

Public profile, contact, notice, and calendar values live in [school.js](../../src/school.js). The admissions form prepares a `mailto:` message in the visitor's email app. It does not send a server request and does not store personal information. A production enquiry queue requires a backend boundary and a staff destination. The calendar export is generated from `schoolCalendar` and downloads an `.ics` data URL.

- [Login.jsx](../../src/portal/Login.jsx) owns role selection and demo sign-in. [PortalDialog.jsx](../../src/portal/PortalDialog.jsx) uses native dialogs for homework and announcements with keyboard dismissal and focus return.
- [Dashboards.jsx](../../src/portal/Dashboards.jsx) owns both role dashboards and the parent fee view. [Attendance.jsx](../../src/portal/Attendance.jsx) owns the responsive teacher roster and parent attendance history.
- [staffTools.js](../../src/portal/staffTools.js) owns saved staff views and CSV generation. The signed-in teacher shell adds `.portal-staff`; parent and public screens keep the family presentation.
- [auth/demoAuth.js](../../src/auth/demoAuth.js) owns fictional credentials, sessionStorage sessions, the least-privilege module matrix, and printable-document permissions. It is a UI prototype boundary, not production authentication.
- [suite/operationsData.js](../../src/suite/operationsData.js) owns fictional operations fixtures. [suite/operationsState.js](../../src/suite/operationsState.js) stores review changes and immutable-shaped audit entries under `northstar-operations-demo-v1` in localStorage. The complete reference mapping is in [STITCH-SCREEN-MAP.md](STITCH-SCREEN-MAP.md).

## Portal state and data flow

1. `PortalLogin` reads the optional role query parameter and checks the selected role and demo credentials in the browser. A successful sign-in sets `user` in React state. The role determines the visible navigation and actions.
2. [portalData.js](../../src/portal/portalData.js) loads fixtures and storage under the existing `northstar-school-data` localStorage key. Older installations retain their legacy attendance rows and use an empty `attendanceRecords` when that field is missing.
3. [Portal.jsx](../../src/portal/Portal.jsx) writes attendance, homework, and announcement updates to localStorage before updating shared portal state or reporting success. A failed attendance save leaves the draft available to retry. Other tabs on the same origin refresh their demo data from storage events.
4. [attendance.js](../../src/portal/attendance.js) stores marks by class, school date in `Asia/Kolkata`, and student ID. Each new date starts as **Unmarked**. The bulk action fills unmarked students and preserves existing marks. The open teacher session keeps draft marks and the selected date when navigating between portal screens. Dashboard counts use saved marks. The linked demo parent sees the sample student's records. New marks take precedence over legacy attendance history on the same date.
5. Results and fee data are fixtures. The fee view directs receipt and payment questions to the school office.
6. Successful teacher attendance, homework, and announcement writes append a short entry to the browser-local `activity` list. Staff tables and filters store their selected views under page-specific localStorage keys. CSV export is generated from the currently visible rows.
7. Demo sign-in writes a password-free session to sessionStorage. Parent and Teacher reopen their portal shell after refresh; Staff and Teacher operations routes check that session before rendering. Staff subroles receive only their allowed modules. The Analyst workspace is read-only.
8. Operations record reviews write browser-local state only after storage succeeds, then add the newest audit event. Detail routes expose visible save, failure, back, and empty-activity states. Salary and gate-pass routes re-check document permission before rendering.
9. [ErrorBoundary.jsx](../../src/ErrorBoundary.jsx) preserves a visible reload/home recovery path and stores up to ten client error summaries in sessionStorage for local diagnosis. It does not transmit telemetry.

When changing stored data, check both a fresh browser and a browser whose storage was populated by a previous build.

## Build and hosting

- [package.json](../../package.json) defines the development, build, and preview commands. [package-lock.json](../../package-lock.json) records the installed dependency versions.
- Vite builds to `dist/`. That directory is ignored for new files and still contains tracked artifacts. Edit `src/` for application changes and review artifact removal separately.
- [vercel.json](../../vercel.json) rewrites route requests to `/index.html` so the app can choose the correct screen. Check direct opens and refreshes on the public directory routes and both portal entry URLs after routing changes.

## Before real school data

Keep fixtures synthetic and keep real student records out of the repository, public directories, browser bundles, and demo storage. A production design needs server-side authentication and authorization, with access restricted to the teachers and guardians entitled to each record. It also needs shared persistence, a defined retention policy, and a way for authorized staff to audit record changes. Add payment handling only when requirements, provider integration, and operational ownership are established.

The security boundary and release gates are defined in [PRODUCTION-INTEGRATION.md](PRODUCTION-INTEGRATION.md). The route-by-route implementation queue, proposed endpoints, owners, and acceptance checks are in [BACKEND-PAGE-WORKFLOWS.md](BACKEND-PAGE-WORKFLOWS.md). Do not connect real data by replacing localStorage calls directly inside screen components; implement the documented service boundary and keep fixtures available for deterministic tests.
