# Your first contribution

[Contributor handbook](README.md) · [Copy-paste AI template](AI-CONTEXT-TEMPLATE.md)

**Issue → Branch → Pull request → Review and CI → Merge → Check the live site**

An **issue** describes the work. A **branch** gives you a place to make changes. A **commit** saves a set of changes, and **push** sends it to GitHub. A **pull request** (PR) lets a teammate review that branch before it is merged into `main`.

## Set up once

1. Sign in to GitHub and [GitHub Desktop](https://desktop.github.com/). Accept the repository invitation if you have one.
2. On the [school portal repository](https://github.com/Priyanshu-Sinha176/school-management-portal), choose **Code → Open with GitHub Desktop**, then clone it to your computer.
3. If you have write access, publish task branches to the shared repository. If you lack write access or already work from a fork, use the [fork steps](#if-you-work-from-a-fork).

## Do one task

| Step | What to do |
| --- | --- |
| 1. Pick a task | Use an existing [issue](https://github.com/Priyanshu-Sinha176/school-management-portal/issues) or create one for new work. Give it one owner and describe how to tell when it is fixed. A small typo can go straight to a PR. |
| 2. Start a branch | In GitHub Desktop, switch to `main` under **Current Branch**. Click **Fetch origin** and then **Pull origin** if it appears. Choose **New Branch** and name it something like `fix/attendance-save`. |
| 3. Change and check | Open the folder in your editor or give your coding assistant the [AI task template](AI-CONTEXT-TEMPLATE.md). Run the relevant checks in the [development guide](DEVELOPMENT.md). Under **Changes** in GitHub Desktop, confirm the files are for this task. |
| 4. Commit and push | Write a short summary and click **Commit to** your task branch. Click **Publish branch** the first time or **Push origin** after later commits. |
| 5. Open the PR | Choose **Preview Pull Request → Create Pull Request**. In GitHub, check that the base is `Priyanshu-Sinha176/school-management-portal:main` and the compare branch is your task branch. Say what changed and what you tested. Use `Closes #12` only when this PR completes issue 12. |
| 6. Review and merge | Ask one teammate to review and wait for **CI / verify** to succeed. For user workflows, Manish checks the affected flow. For reports or exports, Hari checks the numbers. A maintainer merges into `main` after review and checks. |
| 7. Check live | After Vercel finishes deploying the merge, open the affected page on the [live site](https://school-management-portal-virid.vercel.app/). Update the issue or PR if anything is still open. Start the next task from an updated `main`. |

GitHub closes an issue linked with `Closes #…` when the PR merges into the default branch. If issues are on the project board, update them there when their status changes. [GitHub Desktop walkthrough](https://docs.github.com/en/get-started/learning-to-code/getting-started-with-git) · [Linking PRs and issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)

## If you work from a fork

Fork the shared repository to your account and clone your fork in GitHub Desktop. Before starting a task, sync your fork's `main` from the shared repository using **Sync fork** on GitHub. Then fetch and pull your fork's `main` in GitHub Desktop and create a task branch. When opening a PR, choose your fork's task branch as the compare branch and the shared repository's `main` as the base. [Syncing a fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork)

## If you get stuck

- **Push denied.** Check which account GitHub Desktop is signed into and which repository you cloned. If you lack write access, use your fork.
- **CI failed.** Open the failing check and copy the relevant error into the issue or the AI template. Fix it on the same branch and push. The existing PR updates automatically.
- **Merge conflict.** Ask a teammate to help combine the changes. Keep both sets of edits until you understand the conflict.
- **Vercel reports “Authorization required to deploy.”** That message can apply to a fork preview. Ask Priyanshu to check preview access or share local verification, and verify production separately after merge.
