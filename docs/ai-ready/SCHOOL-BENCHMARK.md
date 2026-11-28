# Indian school website benchmark

Audit date: 28 November 2026

The benchmark reviews 50 schools in the first 50 entries of [Cfore's national best day co-ed schools list](https://www.cforerankings.com/national_best100_co_ed). Cfore published the list from its 2026 perception survey. The rank selects a comparable group of Indian-curriculum schools and does not score website quality. The first 50 entries stop at the first school listed with rank 26.

The full school-by-school evidence is in the [interactive benchmark report](benchmarks/indian-school-websites-2026-11-28.html). It includes every sampled school, its rank, official website, sampled public pages, and observed features.

## Method

1. Take the first 50 unique school entries in Cfore's national day co-ed list.
2. Find each school's official domain from the ranked entry or publisher evidence.
3. Retrieve the entry page and up to four relevant public pages, including admissions, contact, curriculum, calendar, and disclosure pages when available.
4. Count a feature only when it appears in the sampled public evidence.
5. Treat counts as lower bounds because the school sites use different information architecture and some key content sits beyond the sampled path.

Direct retrieval reached 48 school entries and 191 distinct public URLs. Two sites timed out and were checked through indexed official pages. One additional site returned an HTTP 403 during browser rendering. The visual comparison included eight peer homepages at 1366 and 390 CSS pixels.

Sources:

- [Cfore national list](https://www.cforerankings.com/national_best100_co_ed)
- [Cfore methodology](https://www.cforerankings.com/methodology)
- [EducationWorld India School Rankings 2026-27 summary](https://m.thewire.in/article/ptiprnews/worlds-largest-school-survey-unveiled-educationworld-india-school-rankings-2026-27)
- [NDTV 2025 school ranking overview](https://www.ndtv.com/education/school-rankings-india-2025-top-25-best-cbse-icse-govt-private-schools-every-parent-should-know-about-8930116/amp/1)

## What the 50 sites expose

| Public family need | Schools with evidence | What it means for Northstar |
| --- | ---: | --- |
| Apply or enquire | 33 of 50 | A public admissions path is standard. An email-only landing anchor is too thin. |
| Map or directions | 30 of 50 | Families expect contact details to become an actionable route. |
| Tap-to-call | 27 of 50 | Phone contact should be a link on phones. |
| Public disclosure | 17 of 50 | A visible document and accountability path builds trust. |
| Public calendar | 14 of 50 | A dated term and event view complements news notices. |
| School login or ERP | 16 of 50 | A visible sign-in entry is established practice. |

The counts describe public entry points. They do not confirm that a form was received, a document was current, or a portal worked after sign-in.

## Gaps found in the Northstar public site

### Admissions

The original homepage offered only an email link. It did not show the entry year, grades, curriculum, preparation, or the boundary between an enquiry and a submitted application. Families could not plan their next step from the public site.

**Implemented:** `/admissions` now provides a dated status, grade and curriculum profile, preparation list, four-step process, accessible form labels, and an honest email-draft flow. The form prepares a message for the user to review and send in their mail client. It does not claim that a website submission reached the school.

### Contact and campus visit

The original contact section had an email address and a city. It did not provide office hours, phone, or a directions action.

**Implemented:** The homepage now exposes office hours and a call action. `/contact` provides call, email, and documented direction actions in one place. All current contact values are marked in source as demo content that needs approved school replacement.

### Calendar

Three notices created recent activity, but there was no term view or way to import dates into a personal calendar.

**Implemented:** `/calendar` lists upcoming dates, audiences, times, and event types. It can export the sample dates as an `.ics` calendar file. The page states that the dates are demo content.

### Curriculum

The homepage described three education stages without a destination that explained subject or grade context.

**Implemented:** `/curriculum` provides a stage-by-stage overview for primary, middle and secondary, and senior secondary families, with a visible route to student resources.

### Public information

The demo had no public place to find curriculum and calendar information while making missing school documents explicit.

**Implemented:** `/school-information` gathers the calendar, curriculum, and planner links. It shows affiliation, admissions policy, safety, and fee documents as pending verified school sources. This prevents the prototype from presenting fictional compliance claims as fact.

### Homepage first impression

The existing visual direction was strong, but the hero omitted the curriculum, grade range, and intake context found across peer sites.

**Implemented:** The hero now has a compact profile strip for curriculum, grades, and academic year. Notices, admissions, academics, contact, and the footer expose the fuller public journeys without adding a second visual system.

### Portal foundation

The benchmark found school login and ERP entry points. Northstar already has a clearer parent and teacher demo than several peer sites. Its remaining gap is production data. Attendance, homework, notices, fees, and parent relationships remain browser-local in the demo.

**Next backend dependency:** Use server-side identity and authorization. A teacher must save attendance and authorized parents on a different device must see the stored result. Admissions enquiries also need a controlled staff queue once the school decides where they should be delivered.

## Design direction from the sample

The strongest school sites use a short identity statement, verified school facts, and a direct next action before deeper content. Northstar now follows that pattern.

Use family language in public navigation. Keep **Notices**, **Admissions**, **Academics**, **About**, **Resources**, and **Contact** as the six public destinations. Use the footer for Calendar, Curriculum, and Public information so the header remains scannable.

Use real school images and verified content when they are available. The current campus image is illustrative, and the profile and contact fields are demo values.

Keep the portal task-focused. Public school branding and the signed-in workspace should share identity, but the portal should prioritise attendance, homework, fees, and urgent notices over promotional content.

## Verification

The updated pages were checked at 1440 × 1000, 390 × 844, and 320 × 844 in Chromium. Checks covered route rendering, document titles, mobile menu focus, the Admissions menu anchor, scroll-spy state, admissions labels, horizontal reflow, and console errors.

The smooth-scroll check measured the admissions section 13 px below the 72 px sticky header after scrolling settled. The mobile menu placed focus on the first navigation link. The public page set produced no browser console errors.

The checked-in attendance suite passed all four tests. The production build completed with Vite.

The local production preview returned HTTP 200 for `/`, `/admissions`, `/calendar`, `/curriculum`, `/contact`, `/school-information`, and `/portal` as direct requests.

Updated screen images are in [assets/benchmark-update](assets/benchmark-update). They include desktop and mobile views of Home, Admissions, Calendar, Curriculum, Contact, and Public information, plus the open mobile navigation.

## Release conditions

- Replace the demo school profile, phone, address, campus image, admissions copy, and calendar with approved school content.
- Confirm whether admissions enquiries go to email, a staff queue, or an external application system.
- Add verified affiliation, policy, safety, and fee documents or remove those pending rows from a production build.
- Connect the portal to shared authenticated storage before real student data enters the system.
- Re-run both family journeys at 390 px and 200% zoom after content replacement.
- Confirm the public deployment URL and all direct routes after the next Vercel release.
