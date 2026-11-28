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
| `/portal` | [portal/Portal.jsx](../../src/portal/Portal.jsx) and [style.css](../../src/style.css) | Sign-in defaults to Parent. After sign-in, the parent workspace shows attendance, homework, results, fees, and announcements. |
| `/portal?role=teacher` | [portal/Portal.jsx](../../src/portal/Portal.jsx) and [style.css](../../src/style.css) | Sign-in starts with Teacher selected. The teacher workspace adds a roster, attendance marking, homework management, and announcement publishing. |

The portal uses component state for its active page. Navigation keeps the URL at the portal route and moves focus to the destination. Reloading returns to sign-in. All screen modules are imported by the entry point, so their CSS is global. Scope new selectors to the relevant screen.

- [Login.jsx](../../src/portal/Login.jsx) owns role selection and demo sign-in. [PortalDialog.jsx](../../src/portal/PortalDialog.jsx) uses native dialogs for homework and announcements with keyboard dismissal and focus return.
- [Dashboards.jsx](../../src/portal/Dashboards.jsx) owns both role dashboards and the parent fee view. [Attendance.jsx](../../src/portal/Attendance.jsx) owns the responsive teacher roster and parent attendance history.

## Portal state and data flow

1. `PortalLogin` reads the optional role query parameter and checks the selected role and demo credentials in the browser. A successful sign-in sets `user` in React state. The role determines the visible navigation and actions.
2. [portalData.js](../../src/portal/portalData.js) loads fixtures and storage under the existing `northstar-school-data` localStorage key. Older installations retain their legacy attendance rows and use an empty `attendanceRecords` when that field is missing.
3. [Portal.jsx](../../src/portal/Portal.jsx) writes attendance, homework, and announcement updates to localStorage before updating shared portal state or reporting success. A failed attendance save leaves the draft available to retry. Other tabs on the same origin refresh their demo data from storage events.
4. [attendance.js](../../src/portal/attendance.js) stores marks by class, school date in `Asia/Kolkata`, and student ID. Each new date starts as **Unmarked**. The teacher can select a date or mark the whole class present, and dashboard counts use saved marks. The linked demo parent sees only the sample student's records. New marks take precedence over legacy attendance history on the same date.
5. Results and fee data are fixtures. The fee view directs receipt and payment questions to the school office.

When changing stored data, check both a fresh browser and a browser whose storage was populated by a previous build.

## Build and hosting

- [package.json](../../package.json) defines the development, build, and preview commands. [package-lock.json](../../package-lock.json) records the installed dependency versions.
- Vite builds to `dist/`. That directory is ignored for new files and still contains tracked artifacts. Edit `src/` for application changes and review artifact removal separately.
- [vercel.json](../../vercel.json) rewrites route requests to `/index.html` so the app can choose the correct screen. Check direct opens and refreshes on the public directory routes and both portal entry URLs after routing changes.

## Before real school data

Keep fixtures synthetic and keep real student records out of the repository, public directories, browser bundles, and demo storage. A production design needs server-side authentication and authorization, with access restricted to the teachers and guardians entitled to each record. It also needs shared persistence, a defined retention policy, and a way for authorized staff to audit record changes. Add payment handling only when requirements, provider integration, and operational ownership are established.
