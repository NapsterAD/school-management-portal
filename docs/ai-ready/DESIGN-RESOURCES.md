# Web and mobile UX reference

Use this guide when designing the school website, the existing browser portal, or a future mobile app. The shared source is the user journey, data rules, component states, and acceptance criteria in this handbook. The current React screens show how the prototype works today. The mobile framework, navigation components, and offline behavior remain product decisions. [Architecture](ARCHITECTURE.md) · [Roadmap](ROADMAP.md)

## What the audit established

The November 28, 2026 review verified the [active demo](https://school-management-portal-virid.vercel.app/) and both demo sign-ins. The old Vercel hostname returned 404. The attendance save-and-reload test ran locally against the checked-in bundle. The live review checked the attendance layout, dashboard counts, and keyboard focus. The findings below refer to the audited baseline. [Audit and implementation history](PROJECT-LOG.md#history)

| Priority | Evidence | Requirement for the redesign |
| --- | --- | --- |
| Critical | The local demo reported an absence as saved and lost it after reload. The live dashboard showed 28 of 30 present alongside a roster of six. | Start an untouched date as **Unmarked**, allow an explicit **Mark all present**, and derive totals from saved marks. Announce success after the write succeeds. [Portal code](https://github.com/Priyanshu-Sinha176/school-management-portal/blob/62c172718c3e82920ebe78fddba690a97a2ef96b/src/Portal.jsx#L61-L65) |
| High | At 390 CSS px, homepage navigation links rendered at 10 px and the sticky header hid the About heading after jump navigation. The first **Absent** control was outside the visible attendance table. | Use a compact menu with visible sign-in. Keep jumped-to headings below the header and put a student's name and attendance choices together on compact screens. [Homepage styles](https://github.com/Priyanshu-Sinha176/school-management-portal/blob/62c172718c3e82920ebe78fddba690a97a2ef96b/src/home.css#L3-L11) · [Portal styles](https://github.com/Priyanshu-Sinha176/school-management-portal/blob/62c172718c3e82920ebe78fddba690a97a2ef96b/src/style.css#L6-L7) |
| High | The closed mobile drawer received keyboard focus. The homework dialog left focus on its opener in local testing. Sample secondary text measured 3.55:1 on the homepage and 2.50:1 in the portal. | Keep closed controls out of the focus order, label fields and icon controls, manage dialog focus, announce save and error status, and review contrast in each state. [Portal markup](https://github.com/Priyanshu-Sinha176/school-management-portal/blob/62c172718c3e82920ebe78fddba690a97a2ef96b/src/Portal.jsx#L24-L56) · [Contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| High | Both public portal links opened Parent sign-in. Public Teacher Corner showed faculty profiles. Student Corner promised resources and showed a sample roster. | Give sign-in one clearly labeled entry and make both roles easy to find. Label the faculty directory **Faculty** and use **Student Resources** for useful public materials. Keep real roster information in authorized views. [Homepage](https://github.com/Priyanshu-Sinha176/school-management-portal/blob/62c172718c3e82920ebe78fddba690a97a2ef96b/src/Home.jsx#L39-L98) · [Student Corner](https://github.com/Priyanshu-Sinha176/school-management-portal/blob/62c172718c3e82920ebe78fddba690a97a2ef96b/src/StudentCorner.jsx#L26-L52) |

## 50-school public website benchmark

The [Indian school website benchmark](SCHOOL-BENCHMARK.md) sampled the first 50 schools in Cfore's 2026 national day co-ed list and followed relevant official admissions, contact, curriculum, calendar, and disclosure pages. Direct retrieval reached 48 sites and 191 public URLs, with two additional entries checked through indexed official pages.

The sample exposed the largest public journey gaps. Thirty-three schools offered an apply or enquiry entry, 30 exposed a map or directions, 27 offered tap-to-call, 17 exposed a public disclosure, 14 had a dated public calendar, and 16 exposed a school login or ERP entry. These are lower-bound counts from sampled public pages.

Northstar now implements the public gaps that fit the current front-end architecture. Admissions has a dated status panel, verified-fact slots, preparation guidance, and an email-draft enquiry flow. Calendar has an upcoming date list and `.ics` export. Contact combines call, email, office hours, and directions. Curriculum explains the three learning stages. Public information separates available content from documents that require school approval.

The [screen captures](assets/benchmark-update) cover each new public route at desktop and phone width. The live deployment and screen-reader review remain release checks.

## Professional staff mode

The [staff UI guidelines](STAFF-UI-GUIDELINES.md) define the denser teacher and future office presentation. The teacher workspace uses a dark blue-green navigation rail, neutral content surfaces, compact corners, Segoe UI Variable, and semantic status colors. The public pages and Parent portal use Georgia display headings, warm ivory surfaces, and the same school brand.

The wide staff toolbar shows the class and academic year. The overview starts with the school date, attendance counts, and one attendance action, then surfaces homework and notices. Students, homework, and announcements have saved filter views, search, CSV export, and table layouts. Attendance supports a saved roster view, search, status filtering, exception ordering, bulk marking, and export. Successful teacher changes append to a recent activity list within the existing browser-local demo boundary.

The [staff screen captures](assets/staff-density) include the teacher overview, attendance, students, homework, announcements, mobile navigation, and a parent comparison. Review the staff mode at 1440, 390, and 320 px.

## Patterns adapted from Android Video Downloader

The source collection is `docs/AGENT_SKILLS_CATALOG.md` in the `Android_video_downloader` project. Its companion review and accessibility files show how the references were used in practice. The examples below apply those methods to the school portal.

| Source from that project | How to apply it here |
| --- | --- |
| `AGENT_SKILLS_CATALOG.md` · Mobile UI, design systems, and accessibility review | Use the [mobile design reference](https://github.com/ceorkm/mobile-app-ui-design) to map each role's main task and its screen states. Use the [design-system reference](https://github.com/plugin87/ux-ui-agent-skills) for reusable semantic tokens. Use the [accessibility review reference](https://github.com/Community-Access/accessibility-agents) for structured audit checks. These are optional reading resources. Platform checks below cite primary standards and platform guidance. |
| `MOBILE_APP_UI_DESIGN_REVIEW.md` · Primary task, UI states, and tokens | Give each screen one primary action. Pair status color with text, show a next step in empty and error states, and give contributors shared names for text, surface, focus, and status colors. Keep the teacher's class and date next to attendance controls. |
| `P2_ACCESSIBILITY_SPEC.md` and `P2_FONT200_FIX_SPEC.md` · Text scaling and real-device verification | Let text-bearing controls grow and wrap. Keep labels, counts, and state legible at large text sizes. Test long student names, role navigation, date labels, and **Save attendance** in narrow layouts. |
| `UI_UX_SKILLS_AUDIT_2026-11-25.md` · Verification evidence | Check the actual interaction and then capture the result. Record viewport or device, text size, theme, expected behavior, what happened, and which checks are still pending. Use the accessibility tree or screen reader alongside screenshots for semantics. |

### Web redesign decisions

| Catalog reference | Use in Northstar |
| --- | --- |
| [Better UI and interface review](https://github.com/jakubkrehel/skills) | Establish a readable serif display hierarchy on the public site and Parent portal. Keep the Teacher workspace compact, with a selected navigation row, plain data surfaces, and a clear primary task. |
| [Baseline UI and accessibility](https://github.com/ibelick/ui-skills) | Reuse semantic tokens across route styles, test the shared controls at narrow widths, and use visible labels and focus states for key interactions. |
| NOVA design review and font-scaling audit | Give the public homepage a clear admissions action. Keep notice dates, school location, and staff context readable as layouts narrow. On phones, group attendance filters and export under a disclosure so the teacher reaches the roster sooner. Verify attendance and dialog behavior alongside screen captures. |

The [shared CSS tokens](../../src/style.css) define forest green, ivory, brass, and semantic status colors. The [homepage](../../src/Home.jsx) uses a full-width campus split, a family shortcut strip, dated notice rows, and a separate admissions panel. The [shared public page header](../../src/DirectoryPage.jsx) gives the remaining public routes the same identity. [Sign-in](../../src/portal/Login.jsx) uses a full-height campus and form split on desktop. [Parent overview](../../src/portal/Dashboards.jsx) groups tasks by deadline and notice, and the Teacher overview places the attendance register and classroom actions next to each other on wide screens.

The [campus image](../../src/assets/northstar-campus-photo.webp) was made with the built-in image generator for the fictional school. The homepage captions the image as illustrative. Portal sign-in uses it decoratively alongside the sign-in form. [Image prompts](PROJECT-LOG.md#campus-image)

### Polish and accessibility verification

The review used Impeccable’s written audit guidance for the current implementation, Anthropic’s frontend-design guidance for hierarchy, and ibelick’s guidance for forms and keyboard focus. [Impeccable audit](https://raw.githubusercontent.com/pbakaus/impeccable/main/.agents/skills/impeccable/reference/audit.md) · [Frontend design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) · [Fixing accessibility](https://www.ui-skills.com/skills/ibelick/fixing-accessibility)

| Finding | Verified result |
| --- | --- |
| The first notice began at 860 px on a 1366 × 768 viewport. | The first notice's date and title are visible in the initial laptop viewport. |
| The Teacher overview showed two Mark attendance buttons. | One attendance action sits with the class, school date, and counts. Homework and notices have their own section. |
| The sticky Save bar or bottom navigation covered focused controls during keyboard marking. | The active control stayed visible in the replay at 1366, 640, 390, and 320 px. Attendance still saved and reopened after sign-in. |
| The sign-in error appeared separately from the fields, and the admissions jump kept focus on its link. | Sign-in fields identify the error and clear it on recovery. The admissions link moves focus to the enquiry and Tab reaches its first field. |

## Shared journeys and state

| Journey | Desktop, mobile web, and future app behavior |
| --- | --- |
| Teacher records attendance | Open today's class, confirm the class and school date, find a student, choose a mark, and save. Existing marks appear when reopening the same date. Correcting a mark updates that record. Parent history can read it once the authorized student relationship is defined. |
| Parent checks what needs attention | Identify the student, then show upcoming homework, the fee amount and deadline, and urgent notices in priority order. Link each item to its detail and show clear states for an empty list or unavailable data. Provide the school office contact when receipts are unavailable. |
| Family finds a public resource | Find dated notices, admissions or office information, or student resources from the homepage. Keep public site navigation and the role-based portal clear when moving between them. |

For attendance, design and review **Unmarked**, **Present**, and **Absent** as attendance states. Represent unsaved changes, saving, saved, and save failure separately. On failure, keep the draft visible and offer Retry. If offline support is approved, distinguish a local draft or queued change from a confirmed server save.

For production, key saved attendance by class, school date, and student ID. Define who can see and update each record before connecting parent history. Have web and mobile clients read and write through the same authorized backend so records agree across devices. The current demo keeps homework and announcements in browser storage and is useful for prototyping. [Current data flow](ARCHITECTURE.md#portal-state-and-data-flow)

## Platform checks for handoff

| Surface | What to verify |
| --- | --- |
| Shared | Keep school identity, task terminology, and state meaning consistent. Test long names, larger text, empty and error states, and confirmation after saving. A parent can find the next deadline and a teacher can reopen a saved absence. |
| Web | At 390 px, check attendance without sideways scrolling and confirm public anchor headings remain visible. Test at 200% browser zoom and check reflow at 320 CSS px. Verify visible keyboard focus, dialog entry and return, and announced save/error status. Normal text should meet 4.5:1 contrast. [WCAG reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow) · [Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [Dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) |
| Future Android app | Use 48 × 48 dp touch targets for controls. Check TalkBack, system Back, and the full attendance flow on a small device once a prototype exists. Capture default and large font sizes, including 200% where supported. [Android accessibility](https://developer.android.com/guide/topics/ui/accessibility/apps) |
| Future iOS app | Use 44 × 44 pt as the default button hit area. Check VoiceOver, Dynamic Type, safe areas, and Back behavior once a prototype exists. [Apple button guidance](https://developer.apple.com/design/human-interface-guidelines/buttons) · [Apple typography guidance](https://developer.apple.com/design/human-interface-guidelines/typography) |

When handing off a screen, link the journey and add compact and wide examples, the relevant state variants, the source of each visible field, and the checks actually run. Use the [project log template](PROJECT-LOG.md#handoff-template) for decisions that affect both clients.
