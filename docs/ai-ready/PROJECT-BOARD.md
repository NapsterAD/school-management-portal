# GitHub project board plan

[Collaboration guide](COLLABORATION.md) · [Roadmap](ROADMAP.md)

Use one linked repository project named **School Portal Delivery**. The board connects design, implementation, review, and release work without duplicating the roadmap.

## One-time setup

1. Open the upstream repository and select **Projects → New project**.
2. Choose **Board** and name it **School Portal Delivery**.
3. Link the project to `Priyanshu-Sinha176/school-management-portal`.
4. Create the fields described below.
5. Create the views in the order shown.
6. Enable the built-in workflow **Auto-add to project** for new issues and pull requests.
7. Enable **Item closed → Done**.
8. Create the prepared issues from the backlog below.
9. Add the project URL to the repository README or project description after the owner approves it.

GitHub projects are managed in repository or account settings. This file records the agreed structure so any collaborator can recreate or audit the board.

## Fields

### Status

- Inbox
- Backlog
- Ready
- In progress
- In review
- Done

### Priority

- Critical
- High
- Medium
- Low

### Area

- Public site
- Portal
- Attendance
- Mobile
- Data and platform

### Size

- XS, under half a day
- S, about one day
- M, two to three days
- L, more than three days or needs a breakdown

### Target

- Current demo
- Production readiness
- Mobile app

## Views

| View | Layout | Filter | Purpose |
| --- | --- | --- | --- |
| Delivery | Board | Status is not Done | Daily execution and WIP control |
| Backlog | Table | Status is Inbox or Backlog | Triage and sequencing |
| Design queue | Board | `design`, `needs design`, or `accessibility` | Design review and handoff |
| Roadmap | Roadmap | All roadmap items | Milestone planning |
| My work | Table | Assignee is current viewer | Individual focus |
| Release check | Table | Target is Current demo or Production readiness and status is In review | Deployment readiness |

## Field conventions

- Add an estimate when the item reaches **Ready**.
- Add a target when the item is accepted into the backlog.
- Use one area per item. Create a second issue if the work crosses boundaries.
- Critical means a basic task fails or data is lost. High means an important journey is blocked or inaccessible.
- Large items must be broken down before they enter **Ready**.

## Automation rules

### Intake

- Add new issues and pull requests to the project.
- Set new items to **Inbox** until triage.
- Preserve the template assignee.

### Execution

- Move an item to **Ready** after scope, acceptance criteria, dependencies, owner, priority, area, and target are set.
- Move an item to **In progress** when the branch or design file exists.
- Move an item to **In review** when a pull request or design for review is linked.
- Move an item to **Done** when acceptance criteria are met and the result is merged or released.
- Closed issues without an accepted result return to **Backlog**.

### Stale work

- Flag items with no update for seven days.
- The assignee records whether work continues, remains blocked, or returns to **Backlog**.
- Do not leave an abandoned item in **In progress**.

## Prepared issue backlog

These items can be created immediately. Use the matching issue template and assign the default owner, then adjust the owner if another person accepts the work.

| Priority | Area | Target | Issue title | Outcome |
| --- | --- | --- | --- | --- |
| High | Public site | Current demo | `[Bug]: Restore and verify the active Vercel deployment URL` | Every public and portal route opens directly and after refresh from the repository's public link. |
| High | Portal | Current demo | `[Accessibility]: Verify sign-in, drawer, attendance, and dialogs with assistive technology` | Keyboard and screen-reader checks cover the agreed journeys at desktop and phone widths. |
| High | Attendance | Current demo | `[Task]: Add end-to-end attendance persistence coverage` | Automated browser coverage demonstrates save, reload, date change, correction, and linked parent history. |
| High | Mobile | Mobile app | `[Design]: Define the portal information architecture for a mobile app` | Navigation, role selection, offline states, notifications, and primary tasks have an approved design. |
| Medium | Portal | Current demo | `[Design]: Refresh the portal visual system from the screenshot catalogue` | Typography, spacing, color, components, and responsive behavior form a coherent system. |
| Medium | Public site | Current demo | `[Design]: Review the 50-school public information update` | Home, Admissions, Calendar, Curriculum, Contact, and Public information pass visual, keyboard, and 390 px review. |
| High | Public site | Production readiness | `[Task]: Connect admissions enquiries to an approved staff queue` | Families receive an honest delivery confirmation and staff can review enquiries from one owned queue. |
| High | Public site | Production readiness | `[Task]: Publish verified school documents and disclosure values` | Affiliation, admissions policy, safety, fee, and contact content comes from approved school sources with review dates. |
| Medium | Public site | Production readiness | `[Task]: Assign ownership for calendar accuracy and notice expiry` | One role owns calendar updates, archive review, and the removal or correction of expired dates. |
| Medium | Portal | Production readiness | `[Task]: Add a lint and formatting quality gate` | CI rejects agreed JavaScript, JSX, formatting, and documentation issues. |
| Medium | Data and platform | Production readiness | `[Task]: Define the production identity and authorization model` | Parent-child and teacher-class access rules are approved and testable. |
| High | Data and platform | Production readiness | `[Task]: Replace browser demo storage with shared server storage` | Attendance, homework, results, fees, and notices persist across devices under role checks. |
| High | Data and platform | Production readiness | `[Task]: Complete the student-data privacy and retention review` | Data owners approve retention, deletion, support, audit, and incident handling before real records enter the system. |
| Medium | Mobile | Mobile app | `[Task]: Define the web-to-mobile API contract` | Shared endpoints and response states support the website, mobile app, and authorization boundaries. |
| Low | Public site | Current demo | `[Documentation]: Replace repository placeholders with approved school content` | Brand, contact details, notices, faculty, resources, and admissions copy are approved and visible. |

## Ready checklist

- [ ] User and journey named
- [ ] Observable acceptance criteria
- [ ] One owner
- [ ] Priority and area
- [ ] Target selected
- [ ] Dependencies recorded
- [ ] Size estimated
- [ ] Evidence attached
- [ ] Distinct from existing issues

## Release checklist

- [ ] All approved issues are in **Done**
- [ ] CI passes on the release pull request
- [ ] Parent and teacher journeys are smoke-tested
- [ ] Mobile, keyboard, zoom, and focus checks pass
- [ ] The deployed URL and test date are recorded
- [ ] Known gaps have follow-up issues
- [ ] The project log and release notes are updated
