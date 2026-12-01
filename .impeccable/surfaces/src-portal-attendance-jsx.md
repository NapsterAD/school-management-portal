# Teacher attendance revamp

## Scope

Primary target `src/portal/Attendance.jsx`. Operate mode. A teacher records a six-student demo roster by school date on phone and desktop.

## Direction contract

**THESIS** The roster is the interface. Class, date, recording progress, bulk action, and save state support it without delaying the first student.

**OWN-WORLD** Compact staff typography, cool white panels, navy structure, indigo actions, and semantic green, red, and neutral attendance states. Controls remain familiar and full-text.

**STORY** A teacher confirms class and date, marks each student, filters exceptions when needed, saves, and receives persistent success or recovery feedback.

**FIRST VIEWPORT** On a 390 px phone the class and date form one compact header, counts form one horizontal progress strip, utilities stay collapsed, and the first two roster rows are reachable before scrolling.

**FORM** Code-led mobile roll-call register with desktop table-like rows. `seed: none (pinned)` from the supplied redesign direction.

**FINISH** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Constraints

Preserve Unmarked, Present, and Absent states, date navigation, saved filters, search, CSV export, draft persistence while navigating, reload persistence, save failure recovery, keyboard controls, and sticky save access.
