# Contributor handbook

This handbook gives people and coding agents enough context to contribute to the school website and its parent and teacher portal. The app is a React and Vite prototype with fictional records and a public Vercel demo. The first version of this handbook describes upstream commit [`62c1727`](https://github.com/Priyanshu-Sinha176/school-management-portal/commit/62c172718c3e82920ebe78fddba690a97a2ef96b).

## Start here

1. Read the [architecture guide](ARCHITECTURE.md) to find the route, component, and data involved in your change.
2. Follow the [development guide](DEVELOPMENT.md) to start the app, run a build, and smoke-test both roles. Demo credentials are in the [project README](../../README.md#demo-portal-credentials).
3. Use the [collaboration guide](COLLABORATION.md) and [project-board plan](PROJECT-BOARD.md) to create or select an assigned issue with a clear priority, area, and acceptance criteria.
4. Check the [roadmap](ROADMAP.md) and [upstream issues](https://github.com/Priyanshu-Sinha176/school-management-portal/issues) before starting, so your work has a clear scope and acceptance criteria.
5. Submit a focused change through your fork and document the result in the PR. Use the [project log](PROJECT-LOG.md) for decisions and handoffs that should outlast the PR.

## Project references

| Reference | What you’ll find |
| --- | --- |
| [Architecture](ARCHITECTURE.md) | Routes, source files, state and persistence, deployment, and where to make changes |
| [Development](DEVELOPMENT.md) | Runtime, local commands, fork and PR workflow, and smoke checks |
| [Collaboration](COLLABORATION.md) | Access, roles, issue types, assignment rules, review expectations, and delivery workflow |
| [Project board](PROJECT-BOARD.md) | Board fields, views, automation rules, status definitions, and prepared task backlog |
| [Roadmap](ROADMAP.md) | Goals, proposed milestones, dependencies, and acceptance criteria |
| [50-school benchmark](SCHOOL-BENCHMARK.md) | Sample method, public-site evidence, implemented gaps, design direction, and release conditions |
| [Web and mobile UX reference](DESIGN-RESOURCES.md) | Audit findings, resources from Android Video Downloader, shared journeys, and platform checks |
| [Professional staff UI](STAFF-UI-GUIDELINES.md) | Staff density tokens, tables, saved filters, exports, bulk actions, activity states, and screen evidence |
| [Project log](PROJECT-LOG.md) | Dated evidence, decisions still open, and a reusable handoff format |
| [Agent guide](../../AGENTS.md) | The repository entry point for coding agents |

## Project links

- [Upstream repository](https://github.com/Priyanshu-Sinha176/school-management-portal)
- [Live school website](https://school-management-portal-virid.vercel.app/)
- [Live parent demo](https://school-management-portal-virid.vercel.app/portal) and [live teacher demo](https://school-management-portal-virid.vercel.app/portal?role=teacher)
- [50-school interactive evidence report](benchmarks/indian-school-websites-2026-11-28.html)

Keep facts about current behavior aligned with the source and deployment. Update the architecture guide when routes or data flows change, the development guide when setup or checks change, and the roadmap when a milestone is approved or completed.
