# Application architecture

The school website and role-based demo portal share one React application. Vite serves and builds it. Lucide supplies icons, and the UI uses plain CSS. All current school content and records are bundled examples or browser-local demo data.

## Routes and file ownership

[index.html](../../index.html) loads [src/main.jsx](../../src/main.jsx), which imports the four screens and selects one from the browser pathname. It strips a trailing slash, defaults to the homepage, and also renders the homepage for unknown paths.

| URL | Source | Behavior |
| --- | --- | --- |
| `/` | [Home.jsx](../../src/Home.jsx) and [home.css](../../src/home.css) | Public school information, academics, notices, achievements, contact details, and portal navigation. |
| `/teacher-corner` | [TeacherCorner.jsx](../../src/TeacherCorner.jsx) and [corners.css](../../src/corners.css) | Public sample faculty directory. |
| `/student-corner` | [StudentCorner.jsx](../../src/StudentCorner.jsx) and [corners.css](../../src/corners.css) | Public sample student directory. |
| `/portal` | [Portal.jsx](../../src/Portal.jsx) and [style.css](../../src/style.css) | Sign-in defaults to Parent. After sign-in, the parent workspace shows attendance, homework, results, fees, and announcements. |
| `/portal?role=teacher` | [Portal.jsx](../../src/Portal.jsx) and [style.css](../../src/style.css) | Sign-in starts with Teacher selected. The teacher workspace adds a roster, attendance marking, homework management, and announcement publishing. |

The portal uses component state for its active tab. A tab change keeps the URL at the portal route, and a reload returns to sign-in. All screen modules are imported by the entry point, so their CSS is global. Scope new selectors to the relevant screen and verify the directories alongside the portal when editing a shared-looking class such as `.student-avatar`.

## Portal state and data flow

1. `Login` reads the optional role query parameter and checks the selected role and demo credentials in the browser. A successful sign-in sets `user` in React state. The role determines the visible navigation and actions.
2. `App` loads its demo data from the `northstar-school-data` key in `localStorage`, falling back to bundled fixtures when data is absent or unreadable. Its `data` object contains attendance history, assignments, results, announcements, roster entries, and fees.
3. Teachers add or remove homework and publish announcements through the shared state update path. The app writes the updated data to browser storage. Parent views read the same stored data in the same browser and origin.
4. Teacher attendance uses component-local marks, initializes every student as present, and shows a fixed date. Its Save action displays confirmation without updating the shared data. Marks reset when the attendance view remounts, and the parent view continues to read separate history. Dashboard attendance figures include hardcoded values.
5. Results and fee data are fixtures. The receipt action displays a demo message, and payments are unavailable.

See [Portal.jsx](../../src/Portal.jsx) for the initial data shape, role handling, and write paths. When changing stored data, check both a fresh browser and a browser whose storage was populated by a previous build.

## Build and hosting

- [package.json](../../package.json) defines the development, build, and preview commands. [package-lock.json](../../package-lock.json) records the installed dependency versions.
- Vite builds to `dist/`. That directory is ignored for new files and still contains tracked artifacts. Edit `src/` for application changes and review artifact removal separately.
- [vercel.json](../../vercel.json) rewrites route requests to `/index.html` so the app can choose the correct screen. Check direct opens and refreshes on the public directory routes and both portal entry URLs after routing changes.

## Before real school data

Keep fixtures synthetic and keep real student records out of the repository, public directories, browser bundles, and demo storage. A production design needs server-side authentication and authorization, with access restricted to the teachers and guardians entitled to each record. It also needs shared persistence, a defined retention policy, and a way for authorized staff to audit record changes. Add payment handling only when requirements, provider integration, and operational ownership are established.
