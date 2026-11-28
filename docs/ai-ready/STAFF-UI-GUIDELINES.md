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
| Page title | 30–72 px, Poppins | 25–33 px, Segoe UI Variable |
| Body | 15–16 px | 13–15 px |
| Card radius | 20–28 px | 8–12 px |
| Card shadow | Soft | None |
| Section spacing | 20–32 px | 12–20 px |
| Page surface | Lavender tint | Neutral grey |
| Brand usage | Large accent fields | Logo, selected state, and primary action |
| Status color | Illustrative accents | Present, absent, due, overdue, and warning meaning |

The staff palette uses white surfaces, `#f3f5f8` canvas, `#172033` primary text, `#566277` secondary text, `#d9dfe9` borders, and `#294a82` for operational actions. The indigo logo remains the shared school identity.

## Staff primitives

### Context strip

Keep school year, class, enrollment, and attention status visible below the page title. Teachers should not have to infer the active class or date.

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
| Portal overview | Class and year context, attendance exceptions, pending assignments, notice priority, compact actions, recent activity |
| Attendance | Saved roster view, search, status filter, exception ordering, CSV export, bulk mark-unmarked-present |
| Students | Sortable roster, attendance-risk filters, selection, export view, export selected |
| Homework | Saved all, pending, submitted, and overdue views, search, table, CSV export, remove with undo |
| Announcements | Category view, search, table, CSV export, publishing action |

The parent workspace keeps its existing friendly need-to-know layout.

## Implementation

- Staff mode is enabled by `.portal-staff` on the signed-in teacher shell.
- Shared filters and CSV generation live in [staffTools.js](../../src/portal/staffTools.js).
- Staff shell and table styles live in [portal-shell.css](../../src/portal/portal-shell.css).
- Dashboard and attention patterns live in [portal-dashboards.css](../../src/portal/portal-dashboards.css).
- Saved activity uses the existing browser-local data boundary in [portalData.js](../../src/portal/portalData.js).
- Desktop and phone examples are in [the staff capture set](assets/staff-density/README.md).

## Verification

- Signed-in teacher pages were checked at 1440 × 1000, 390 × 844, and 320 × 844.
- Overview, Attendance, Students, and Homework stayed within the 320 px viewport.
- The mobile navigation and fixed bottom dock remained reachable.
- The Students risk filter reduced the visible roster from six students to one.
- Selecting one student exposed the bulk action and exported the expected CSV header and row.
- The parent workspace retained the family presentation and `Parent overview` hierarchy.

Before connecting staff records to a shared backend, add server-side authentication, role checks, immutable audit events, and a recovery process. The current activity list is demo browser state.
