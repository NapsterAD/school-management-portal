# Collaboration and delivery workflow

[Handbook home](README.md) · [Project board plan](PROJECT-BOARD.md) · [Development workflow](DEVELOPMENT.md)

Start with the [GitHub quick start](GITHUB-QUICK-START.md) for the everyday contribution steps. This guide covers how the team assigns work, reviews changes, and prepares releases.

## Current repository access

Access was checked on 28 November 2026.

| Account | Effective access | Intended use |
| --- | --- | --- |
| `Priyanshu-Sinha176` | Repository owner | Final approval, access control, production and release decisions |
| `NapsterAD` | Collaborator with write permission and triage permission | Issue triage, assignments, design and delivery, branch pushes, and pull requests |
| Other contributors | Use a fork and pull request | Focused changes reviewed by a maintainer or collaborator |

Write access allows direct branch updates in the upstream repository. The team should still protect `main`, use pull requests, and require review before merge.

## Roles and responsibilities

| Team member | Owns |
| --- | --- |
| Priyanshu | Backend, permissions, data storage, and releases |
| NapsterAD | Frontend, UI/UX, accessibility, and mobile design handoff |
| Hari | Data definitions, fictional test datasets, reports, totals, and exports |
| Manish | QA, bug reproduction, and verification of fixes on the affected devices |

| Role | Responsibilities |
| --- | --- |
| Repository owner | Owns the repository, branch protection, deployment, access, real-data policy, and final release approval. |
| Maintainer | Reviews scope and technical decisions, resolves priority conflicts, and approves releases. |
| Collaborator | Triages issues, manages assignments and project fields, creates branches, reviews changes, and updates the project board. |
| Contributor | Works from a fork, keeps a change focused, runs checks, and links evidence to the issue and pull request. |
| Designer | Defines the intended journey and states, attaches references, annotates screenshots, and reviews the rendered result. |
| Coding agent | Reads the handbook, confirms scope in the issue, preserves existing behavior, updates documentation, and reports verification honestly. |

One person can hold more than one role. An issue still needs one accountable assignee.

## Team whiteboard

Use the [team Miro board](https://miro.com/app/board/uXjVEItQwbs=/) for sketches, user flows, architecture, dependencies, and planning. The paste-ready [frontend and backend delivery map](MIRO-WHITEBOARD.md) defines the recommended frames, legend, ownership, delivery sequence, and decision parking lot. Ask for an invitation in the private team Discord channel if you need edit access.

When the team agrees on a change, summarize the decision and acceptance criteria in the GitHub issue. Include a shareable sketch or a short description so teammates and coding assistants can work from the issue.

## Working agreements

- Create an issue before substantial work begins. Small typo fixes can use a direct pull request.
- Keep one issue focused on one user outcome or system capability.
- Give every active issue an owner, priority, area, and clear acceptance criteria.
- Keep no more than two assigned work items in progress for each person unless the repository owner makes an explicit exception.
- Link the issue from the branch and pull-request description.
- Use a branch name such as `design/mobile-attendance`, `fix/portal-focus`, or `docs/collaboration-workflow`.
- Target pull requests at upstream `main`.
- Do not commit real student, parent, or staff information. Use fictional demo records in issues, screenshots, tests, and pull requests.
- Update the [project log](PROJECT-LOG.md) when a decision or handoff should remain useful after the pull request closes.

## Issue intake

GitHub provides three structured issue forms.

| Template | Use it for | Default label | Default assignee |
| --- | --- | --- | --- |
| Design or UX task | Journey changes, layouts, visual design, states, content hierarchy, and usability improvements | `enhancement` | `NapsterAD` |
| Bug report | Reproducible behavior that differs from the expected result | `bug` | `NapsterAD` |
| Accessibility problem | Keyboard, focus, semantic, contrast, zoom, or assistive-technology barriers | `accessibility` | `NapsterAD` |

The default assignee can be changed after creation. The current account can also add standard existing labels such as `documentation`, `good first issue`, `help wanted`, `question`, `invalid`, or `wontfix`.

### Issue selection rules

1. Open the issue templates from **Issues → New issue**.
2. Choose the template that matches the primary outcome.
3. Describe the affected user and journey.
4. Add current evidence such as a screenshot, route, or reproduction step.
5. State acceptance criteria as observable results.
6. Keep the issue assigned to one accountable person.
7. Add it to the project board through automatic intake or manual selection.
8. Move it to **Ready** only when its dependencies and acceptance criteria are clear.

### Provisioned project labels

The upstream repository now has the following project labels. [`.github/labels.yml`](../../.github/labels.yml) records their names, colors, and descriptions so another environment can recreate them.

| Group | Labels |
| --- | --- |
| Priority | `priority: critical`, `priority: high`, `priority: medium`, `priority: low` |
| Area | `area: public-site`, `area: portal`, `area: attendance`, `area: mobile`, `area: data` |
| Workflow | `status: ready`, `status: blocked`, `needs design`, `needs review` |
| Type | `design`, `task`, `security` |

Use one priority and the smallest useful set of area and workflow labels.

## Assignment policy

- The issue template initially assigns `NapsterAD` so no request reaches an empty backlog.
- Triage keeps an issue with that default only when the assignee accepts the work.
- Reassign the issue when another person owns the next action.
- An unassigned issue belongs in **Inbox** or **Backlog**, not **In progress**.
- A blocked issue stays with the person responsible for resolving the blocker and receives `status: blocked`.
- A pull request can have a different author from the issue assignee. The issue stays with the person accountable for the overall outcome.

## Project board model

The full setup and initial backlog are in [PROJECT-BOARD.md](PROJECT-BOARD.md).

### Board fields

| Field | Type | Options |
| --- | --- | --- |
| Status | Single select | Inbox, Backlog, Ready, In progress, In review, Done |
| Priority | Single select | Critical, High, Medium, Low |
| Area | Single select | Public site, Portal, Attendance, Mobile, Data and platform |
| Size | Single select | XS, S, M, L |
| Target | Single select | Current demo, Production readiness, Mobile app |

### Current board views

| View | Layout | Purpose |
| --- | --- | --- |
| Delivery | Board | Current work grouped by status |
| Backlog | Table | Priority, area, owner, and target |
| Design queue | Board filtered to `design`, `needs design`, and accessibility work | Design review and handoff |
| Roadmap | Roadmap | Milestones and target dates |
| My work | Table filtered to the current assignee | Personal focus view |

### Status rules

| Status | Entry condition |
| --- | --- |
| Inbox | New item that has not been triaged |
| Backlog | Validated but not yet scheduled |
| Ready | Scope, acceptance criteria, dependencies, and owner are clear |
| In progress | Actively being implemented or designed |
| In review | Pull request or design is awaiting feedback |
| Done | Acceptance criteria are met and the result is merged or otherwise released |

## Pull-request workflow

Use the repository pull-request template. A reviewable pull request includes the linked issue, user result, source files, verification, screenshots for visible changes, and any known gaps.

### Required checks

```sh
npm ci
npm test
npm run build
```

The CI workflow repeats the regression and build checks. Reviewers also run the journeys in the [development guide](DEVELOPMENT.md).

### Review criteria

- The change matches the issue and preserves unrelated behavior.
- Inputs, empty states, error states, and stored demo data are handled.
- Public content stays outside authorized student views.
- Mobile, keyboard, focus, and 200% zoom behavior are covered for visible changes.
- No real student or family information appears in code, logs, examples, issues, or screenshots.
- Tests and documentation reflect current behavior.

## Branch protection and releases

The repository owner should enable these protections when the team starts parallel delivery.

- Require a pull request before merging to `main`.
- Require at least one approval.
- Require the CI `verify` check.
- Require conversations to be resolved.
- Block force pushes and branch deletion on `main`.
- Restrict direct pushes to the repository owner and an explicitly agreed release process.

Release notes should list merged user-facing changes, unresolved verification, and the tested deployment URL.

## Command-line examples

The GitHub CLI is optional. These examples assume `NapsterAD` is the upstream collaborator account.

```sh
git fetch upstream
git switch -c design/mobile-attendance upstream/main
git push -u origin design/mobile-attendance
```

Create a structured request and assign it:

```sh
gh issue create \
  --title "[Design]: Refine mobile attendance choices" \
  --label enhancement \
  --assignee NapsterAD \
  --body-file path/to/issue-body.md
```

Create the pull request:

```sh
gh pr create \
  --base main \
  --head NapsterAD:design/mobile-attendance \
  --body-file path/to/pr-body.md
```

## Handoff checklist

- [ ] The issue states the user and result.
- [ ] Acceptance criteria are observable.
- [ ] One owner is assigned.
- [ ] Priority, area, and board status are set.
- [ ] Relevant screenshots or source links are attached.
- [ ] Dependencies and unavailable states are called out.
- [ ] Checks pass and the tested viewport is recorded.
