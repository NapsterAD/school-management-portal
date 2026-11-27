# Development workflow

[Handbook home](README.md) · [Architecture](ARCHITECTURE.md)

## Run the project locally

1. Use Node.js 22.12.0 or newer on the Node 22 release line. The Vite and React plugin versions in the [lockfile](../../package-lock.json) require Node `^20.19.0 || >=22.12.0`.
2. From the repository root, install exactly what is in the lockfile and start the dev server.

   ```sh
   npm ci
   npm run dev
   ```

3. Open the URL printed by Vite. Use **Use demo credentials** on the sign-in screen or see the [project README](../../README.md#demo-portal-credentials). Use fictional records for development and screenshots.
4. Before opening a PR, run `npm run build`. Then start `npm run preview` and check the built app at the URL Vite prints. Use a fresh browser profile when you need the seeded demo records. Existing browser storage can otherwise influence the result.

## Contribute through a fork

Start with a focused issue or an agreed change. Put the acceptance criteria in the issue or PR so reviewers know what to verify. In this example, `origin` is the NapsterAD fork. Use the URL for your own fork if you are contributing from a different account.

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
| Public routes | Open and refresh `/`, `/teacher-corner`, and `/student-corner`. Header and directory links lead to the intended destination. |
| Parent demo | Open `/portal`, sign in as Parent, and confirm the dashboard, homework, attendance, fee details, and announcements can be opened. |
| Teacher demo | Open `/portal?role=teacher`, sign in as Teacher, and confirm the roster, attendance, homework, and announcements can be opened. For attendance changes, verify a saved absence after navigating away and after reload. Loss after reload is a known issue in the baseline. |
| Mobile and keyboard | At about 390 px and at 200% browser zoom, check that key actions remain reachable. Use Tab, Enter, and Escape to check visible focus, navigation, and dialogs. |
| Deployed preview | When a preview is available, open a direct portal link and refresh it. Record which deployed URL you tested. Vercel handles direct routes through [the rewrite](../../vercel.json). |

The [package scripts](../../package.json) cover dev, build, and preview. The current tree has no GitHub Actions workflow or automated test or lint script. A proposed first CI gate runs `npm ci` and `npm run build` on pull requests. Until that lands, include the verification results in the PR. [GitHub Actions](https://github.com/Priyanshu-Sinha176/school-management-portal/actions)
