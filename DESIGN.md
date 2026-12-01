# Northstar design system

Northstar uses one academic identity across the public website and role-based portal. Public pages persuade and inform. Parent and staff screens help people complete familiar school tasks. The visual system changes density by audience while preserving the same mark, colors, controls, and status vocabulary.

## Foundations

| Role | Value | Use |
| --- | --- | --- |
| Academic navy | `#0d0938` | Staff rail, important context, footer |
| Action indigo | `#4e45d5` | Primary actions, active navigation, focus relationships |
| Deep text | `#19182e` | Main text on light surfaces |
| Muted text | `#5e5d70` | Supporting copy |
| Canvas | `#f4f4fb` | App and section background |
| Paper | `#ffffff` | Records, forms, tables |
| Indigo tint | `#eeecff` | Selected and supporting action states |
| Amber | `#ffd98f` | Attention and dated institutional context |
| Green, red | Semantic tokens | Present, completed, absent, error |

`Northstar Display` uses the local Poppins ExtraBold file for the school name and major public headings. Segoe UI and the system sans stack carry body copy, controls, records, and staff data. Product UI headings remain on the workhorse sans stack.

The common card radius is 16 px. Controls use a smaller 9 px radius. Borders establish most grouping. Shadows are reserved for elevated navigation, the campus image, dialogs, and overlays.

## Public website

The public website uses a contained lavender hero, one campus photograph, direct admissions and notices actions, and readable dated notice rows. The first phone viewport must include the school identity, admissions route, school facts, campus image, family shortcuts, and the beginning of the latest notice. Informational inner pages use the same header, typography, and action styles while adopting layouts appropriate to their content.

The campus image at `src/assets/northstar-campus-photo.webp` depicts a fictional illustrative campus. Keep its visible label until an approved real school photograph replaces it.

## Parent portal

Parent pages use calm spacing and direct language. The overview begins with linked-student context, then one vertical Needs attention list. Homework, fee, and notice rows place the status and date beside a direct action. Attendance and results summaries remain secondary. The phone dock exposes Home, Attendance, Homework, and More.

## Staff workspace

Staff pages use the academic navy navigation rail, compact white records, dense controls, tabular numerals, and minimal decoration. Today's class combines class, date, recording progress, semantic counts, and the attendance action. Tables remain full-width on desktop. Phone views use task cards where each action must remain visible without horizontal scrolling.

Teacher attendance keeps Unmarked, Present, and Absent as full-text choices. At 390 px, the date and four counts form a compact header and filters stay collapsed. The roster begins within the first viewport. Draft, save, success, retry, date, and reload behavior remain visible and accessible.

## Operations prototype

Admissions, Learning, Exams, Fees, Transport, HR, Security, and Document Centre share one navy operations rail, compact white records, indigo primary actions, explicit synthetic-data labeling, and module-specific primary objects. Desktop prioritizes ledgers, queues, and side context. Phone views collapse the rail into a five-action bottom dock and place the next operational task before secondary records. Tables may scroll inside their own bounded region but must never create page-level horizontal overflow.

Printable salary slips and gate passes use an A4 paper surface, the same school identity, restrained navy emphasis, clear issuer and approval zones, and print CSS that removes app chrome. Prototype documents always state that they are not valid operational records.

## Interaction and accessibility

- Use native buttons, links, inputs, details, tables, and dialogs.
- Every icon-only control has an accessible name and decorative icons are hidden from assistive technology.
- Visible focus uses the indigo focus token with adequate offset.
- Errors are associated with their action or field and use live announcements where needed.
- Mobile tap targets are at least 44 px when practical.
- Reduced-motion preferences remove nonessential transitions.
- Status never relies on color alone.
- Sticky headers, drawers, dialogs, and save bars must preserve keyboard visibility.

## Motion and illustration

Northstar motion explains an action or a change of place. The public homepage has one authored entrance: the campus photograph opens like a pair of school gates and settles once. Public navigation, linked cards, and directional icons answer hover and keyboard focus without moving their pointer target. Parent, Teacher, and Operations workspaces use short drawer, dialog, active-navigation, saved-state, and page-continuity transitions; routine tasks never wait for choreography.

The About section includes one crisp geometric pathway illustration built from Northstar colors and the existing icon system. It represents classroom learning, school community, and dated activities without introducing operational claims. Do not add decorative stock art, character scenes, parallax, repeated scroll reveals, or continuous ambient loops.

Motion durations use 140 ms for immediate feedback, 220 ms for routine state changes, 360 ms for overlays and layout continuity, and 760 ms only for the homepage focal entrance. Prefer transform, opacity, clip-path, color, border, and bounded shadow changes. `prefers-reduced-motion` removes the gate sequence and spatial drawer movement while preserving visible state and feedback.

## Responsive behavior

The supported checks are 320 px, 390 px, 768 px, and 1440 px, plus 200% zoom. Public navigation becomes a compact menu below 992 px. Portal navigation becomes a drawer and four-action bottom dock below 800 px. Layout changes are structural. Typography stays within the product scale.

## Source ownership

- Global tokens and shared primitives live in `src/style.css`.
- Public homepage composition lives in `src/Home.jsx` and `src/home.css`.
- Portal shell and staff mode live in `src/portal/portal-shell.css`.
- Parent and Teacher overviews live in `src/portal/Dashboards.jsx` and `src/portal/portal-dashboards.css`.
- Attendance behavior and presentation live in `src/portal/Attendance.jsx` and `src/portal/attendance.css`.
- Proposed staff operations and printable documents live in `src/suite/`.
- Surface-specific direction contracts live in `.impeccable/surfaces/`.
