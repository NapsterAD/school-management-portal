# Development workflow

[Handbook home](README.md) · [Architecture](ARCHITECTURE.md) · [Collaboration](COLLABORATION.md) · [Project board](PROJECT-BOARD.md)

## Run the project locally

1. Use Node.js 22.12.0 or newer on the Node 22 release line. The Vite and React plugin versions in the [lockfile](../../package-lock.json) require Node `^20.19.0 || >=22.12.0`.
2. From the repository root, install exactly what is in the lockfile and start the dev server.

   ```sh
   npm ci
   npm run dev
   ```

3. Open the URL printed by Vite. Use **Use demo credentials** on the sign-in screen or see the [project README](../../README.md#demo-portal-credentials). Use fictional records for development and screenshots.
4. Before opening a PR, run `npm test` and `npm run build`. Then start `npm run preview` and check the built app at the URL Vite prints. Use a fresh browser profile when you need the seeded demo records. Existing browser storage can otherwise influence the result.

## Contribute through an issue and pull request

Use the [GitHub Desktop quick start](GITHUB-QUICK-START.md) if you're new to Git. From a clone of the shared repository, contributors with write access can run these commands to start a task.

```sh
git switch main
git pull --ff-only origin main
git switch -c docs/describe-your-change
```

After editing, checking, and committing only the task files, run `git push -u origin docs/describe-your-change`. Open a PR into `main` on GitHub.

If you use a fork, `origin` is your copy. The following example uses the NapsterAD fork. Replace that URL with your own fork URL when setting up a new clone.

```sh
git clone https://github.com/NapsterAD/school-management-portal.git
cd school-management-portal
git remote add upstream https://github.com/Priyanshu-Sinha176/school-management-portal.git
```

For each change, branch from the current upstream `main` and push your branch to your fork after committing.

```sh
git fetch upstream
git switch -c docs/describe-your-change upstream/main
git push -u origin docs/describe-your-change
```

Open a PR from the fork branch to **Priyanshu-Sinha176/school-management-portal → main**. Include the problem, the user-facing change, checks that passed, any gaps in verification, and screenshots for visible changes. Keep generated `dist/` changes out of source PRs unless the maintainer confirms they are needed for that change. The checkout already tracks an earlier build.

## Checks before review

| Check | Expected result |
| --- | --- |
| Install and build | A clean `npm ci` and `npm run build` complete on the chosen Node version. |
| Attendance regression checks | `npm test` verifies persisted dates, the linked parent history, older demo data, and storage failure. |
| Public routes | Open and refresh `/`, `/teacher-corner`, `/student-corner`, `/learning`, `/admissions`, `/calendar`, `/curriculum`, `/contact`, and `/school-information`. Use the footer and homepage actions to traverse the public information journeys. Check that section destinations clear the sticky header and take turns as the active link while scrolling or using Back and Forward. |
| Public family information | On Admissions, confirm every field has a visible and programmatic label. The form should prepare an email draft and explicitly state that the website has not sent it. On Calendar, download the `.ics` file and check its event titles and dates. On Public information, distinguish available content from documents marked pending. |
| Parent demo | Open `/portal`, sign in as Parent, and confirm the dashboard, homework, attendance, fee details, and announcements can be opened. |
| Teacher demo | Open `/portal?role=teacher`, sign in as Teacher, and confirm the roster, attendance, homework, and announcements can be opened. Verify a saved absence after navigating away and after reload. |
| Operations prototype | Open `/operations` signed out and confirm it requests sign-in. Sign in as Administrator and open every module, record review, Back/Forward, save state, reload persistence, and all document types. Confirm synthetic-data labels remain visible. |
| Least-privilege roles | Sign in once as Admissions, Accounts, Transport, HR, Security, Analyst, and Teacher. Confirm each account sees only its permitted modules; Analyst cannot write; HR/Accounts cannot open gate passes; Security cannot open salary documents. |
| Operations recovery | Block browser storage and confirm a save reports failure instead of success. Confirm the app error boundary offers Reload and School website without clearing saved demo data. |
| Staff data views | On Students, Homework, and Announcements, change a saved view and refresh to confirm it persists. Search the view, open a CSV export, and confirm the downloaded rows match the visible result. Select a roster row and use the bulk export. |
| Family and staff modes | Confirm the teacher shell carries `.portal-staff`, neutral surfaces, compact tables, and operational navigation. Confirm the parent shell keeps the original family presentation. Check both at 390 px, then confirm the staff pages have no page-level horizontal overflow at 320 px. |
| Mobile and keyboard | At about 390 px and at 200% browser zoom, check that key actions remain reachable. Use Tab, Enter, and Escape to check visible focus, navigation, and dialogs. |
| Deployed preview | When a preview is available, open a direct portal link and refresh it. Record which deployed URL you tested. Vercel handles direct routes through [the rewrite](../../vercel.json). |

The [package scripts](../../package.json) cover dev, build, preview, and attendance regression checks. The [CI workflow](../../.github/workflows/ci.yml) runs install, regression checks, and a production build for pull requests and pushes to `main`. A lint script remains proposed. Include manual browser results in the PR. [GitHub Actions](https://github.com/Priyanshu-Sinha176/school-management-portal/actions)
