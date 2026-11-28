# Repository guide for coding agents

Start with the [contributor handbook](docs/ai-ready/README.md). Use the [architecture guide](docs/ai-ready/ARCHITECTURE.md) before changing a route or the portal data model, the [collaboration guide](docs/ai-ready/COLLABORATION.md) before creating or assigning an issue, and the [development guide](docs/ai-ready/DEVELOPMENT.md) before building or opening a pull request.

- When the user supplies an [AI task context](docs/ai-ready/AI-CONTEXT-TEMPLATE.md), follow its stated working mode and acceptance criteria. Check the current branch, source, and working tree before editing. In your handoff, report completed checks and remaining gaps.
- Use Node.js 22.12 or later on the 22.x line, install from the lockfile with `npm ci`, and run `npm test` and `npm run build` before submitting code changes. Use the development guide's smoke checks for the affected user journeys.
- Work on a focused branch in the shared repository if the user has write access and uses that workflow. Use the contributor fork when requested or when the account lacks write access. Target upstream `main` for review. Keep generated `dist/` changes out of feature PRs unless the work explicitly changes how the site is built or deployed.
- Use fictional data in examples and tests. The portal uses browser-only demo authentication and storage. Keep real student, parent, and school account data out of this prototype and out of issues, PRs, logs, and screenshots.
- For UI changes, use the [web and mobile UX reference](docs/ai-ready/DESIGN-RESOURCES.md) to check the journey, states, and platform acceptance criteria.
- Use the [professional staff UI guidelines](docs/ai-ready/STAFF-UI-GUIDELINES.md) for teacher and office workflows. Preserve the public and parent presentation when adding staff density.
- Use the [50-school website benchmark](docs/ai-ready/SCHOOL-BENCHMARK.md) when changing public admissions, calendar, contact, curriculum, or school-information flows. Treat its current school profile, contact details, and dates as demo content until the school approves replacements.
- Use the structured issue forms for design, bugs, and accessibility barriers. The current default assignee is `NapsterAD`. Keep one accountable assignee, set priority and area, and follow the [project-board plan](docs/ai-ready/PROJECT-BOARD.md).
- Treat the [roadmap](docs/ai-ready/ROADMAP.md) as proposed work. Read the relevant issue and confirm current behavior in the source before implementing a roadmap item.
- Record significant decisions and handoffs in the [project log](docs/ai-ready/PROJECT-LOG.md). Include what was checked, what remains open, and links to supporting issues or PRs when available.
