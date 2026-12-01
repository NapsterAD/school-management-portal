# Professional staff UI guidelines

The public website and parent portal use the warmer, more spacious Northstar presentation. The teacher workspace uses a professional staff mode that shares the brand and navigation model while changing density, typography, surface treatment, and task priority.

## Design principle

Use one product identity with two presentation modes.

| Mode | Audience | Visual character |
| --- | --- | --- |
| Family | Public website and parents | Warm, spacious, rounded, photographic |
| Staff | Teachers and school office | Neutral, compact, precise, data-first |

Professional does not mean visually plain. The staff mode creates trust through predictable structure, readable records, concise context, clear status, and reliable actions.

## Tokens

| Token | Family mode | Staff mode |
| --- | --- | --- |
| Page title | Northstar Display headings | 25–33 px, Segoe UI Variable |
| Body | 15–16 px | 13–15 px |
| Card radius | About 14 px | About 11 px |
| Card shadow | Soft | None |
| Section spacing | 20–32 px | 12–20 px |
| Page surface | Lavender paper | Cool neutral canvas |
| Brand usage | Large accent fields | Logo, selected state, and primary action |
| Status color | Illustrative accents | Present, absent, due, overdue, and warning meaning |

The staff palette uses a `#0d0a35` navigation rail, white record surfaces, a `#f2f3f8` canvas, `#1c1c2d` primary text, and `#4e45d5` for operational actions. The active navigation row uses a lighter navy field with indigo action states. The school mark and wordmark carry across both modes.

## Staff primitives

### Today's attendance

Keep the class, school date, enrollment progress, and counts beside one attendance action. The wide top bar carries the academic year and class for other staff views.

### Needs attention

Place attendance exceptions, pending work, and urgent notices before general content. Use one row per task with the issue, supporting context, and a direct action.

### Filter bar

Pair a saved view, search, export action, and result count. Store the selected view in local storage so the user returns to the same operating context.

### Data table

Use tables for rosters, assignments, notice registers, results, and financial records. Use sticky headers, tabular numbers, compact rows, semantic status labels, and an empty-state message.

On phones, keep the surrounding page within the viewport and allow the table container to scroll horizontally. Use task cards instead of data tables for attendance marking, where each row contains three large controls.

### Bulk and export

Use selection only where a bulk action is available. Explain the count, expose one primary bulk action, and provide a clear reset. CSV downloads should reflect the visible filter.

### Activity state

After a successful write, record a short activity entry with the action and school date. Keep undo or retry feedback beside the operation that caused it.

## Implemented routes

| Route | Staff behavior |
| --- | --- |
| Portal overview | Today's attendance, pending assignments, notice priority, compact actions, and recent activity |
| Attendance | Saved roster view, search, status filter, exception ordering, CSV export, bulk mark-unmarked-present |
| Students | Sortable roster, attendance-risk filters, selection, export view, export selected |
| Homework | Saved all, pending, submitted, and overdue views, search, table, CSV export, remove with undo |
| Announcements | Category view, search, table, CSV export, publishing action |
| Operations | Role-scoped modules, record review, explicit browser-local save boundary, audit activity, and protected printable documents |
| Analytics | Read-only cross-module fixture metrics and browser-local audit activity for the analyst role |

The Parent workspace leads with the student, then shows items that need attention and summary links.

## Implementation

- Staff mode is enabled by `.portal-staff` on the signed-in teacher shell.
- Shared filters and CSV generation live in [staffTools.js](../../src/portal/staffTools.js).
- Staff shell and table styles live in [portal-shell.css](../../src/portal/portal-shell.css).
- Dashboard and attention patterns live in [portal-dashboards.css](../../src/portal/portal-dashboards.css).
- Saved activity uses the existing browser-local data boundary in [portalData.js](../../src/portal/portalData.js).
- Operations permissions and demo sessions live in [demoAuth.js](../../src/auth/demoAuth.js); record writes and audit events live in [operationsState.js](../../src/suite/operationsState.js).
- Desktop and phone examples are in [the staff capture set](assets/staff-density/README.md).

## Verification

- Signed-in teacher pages were checked at 1440 × 1000, 390 × 844, and 320 × 844.
- Overview, Attendance, Students, and Homework stayed within the 320 px viewport.
- The mobile navigation and fixed bottom dock remained reachable.
- The Students risk filter reduced the visible roster from six students to one.
- Selecting one student exposed the bulk action and exported the expected CSV header and row.
- The parent workspace retained the family presentation and `Parent overview` hierarchy.

Before connecting staff records to a shared backend, add server-side authentication, role checks, immutable audit events, and a recovery process. The current activity list is demo browser state.
