# Contributor handbook

This handbook gives people and coding agents enough context to contribute to the school website and its parent and teacher portal. The app is a React and Vite prototype with fictional records and a public Vercel demo. The first version of this handbook describes upstream commit [`62c1727`](https://github.com/Priyanshu-Sinha176/school-management-portal/commit/62c172718c3e82920ebe78fddba690a97a2ef96b).

## Start here

1. Follow [Your first contribution](GITHUB-QUICK-START.md) to pick an issue, create a branch, and open a pull request.
2. Paste the [AI task context template](AI-CONTEXT-TEMPLATE.md) into your coding assistant when you want help planning, implementing, or preparing a PR.
3. Use the [architecture guide](ARCHITECTURE.md) to locate the code, and the [development guide](DEVELOPMENT.md) to run and test it. Demo sign-in details are in the [project README](../../README.md#demo-portal-credentials).
4. Record decisions and handoffs that should outlast the PR in the [project log](PROJECT-LOG.md).

## Project references

| Reference | What you’ll find |
| --- | --- |
| [Architecture](ARCHITECTURE.md) | Routes, source files, state and persistence, deployment, and where to make changes |
| [Development](DEVELOPMENT.md) | Runtime, local commands, branch workflow, and smoke checks |
| [Collaboration](COLLABORATION.md) | Access, roles, issue types, assignment rules, review expectations, and delivery workflow |
| [Project board](PROJECT-BOARD.md) | Board fields, views, automation rules, status definitions, and prepared task backlog |
| [Miro frontend/backend map](MIRO-WHITEBOARD.md) | Paste-ready whiteboard frames for product scope, frontend, backend, data, security, QA, mobile, ownership, and delivery dependencies |
| [Roadmap](ROADMAP.md) | Goals, proposed milestones, dependencies, and acceptance criteria |
| [50-school benchmark](SCHOOL-BENCHMARK.md) | Sample method, public-site evidence, implemented gaps, design direction, and release conditions |
| [Web and mobile UX reference](DESIGN-RESOURCES.md) | Audit findings, resources from Android Video Downloader, shared journeys, and platform checks |
| [Professional staff UI](STAFF-UI-GUIDELINES.md) | Staff density tokens, tables, saved filters, exports, bulk actions, activity states, and screen evidence |
| [Stitch screen map](STITCH-SCREEN-MAP.md) | All 22 reference screens mapped to responsive routes and print states |
| [Production integration contract](PRODUCTION-INTEGRATION.md) | Backend, identity, permissions, API, audit, recovery, and release boundaries |
| [Backend workflows by page](BACKEND-PAGE-WORKFLOWS.md) | Per-route APIs, permissions, write flows, acceptance checks, ownership, and delivery order |
| [Project log](PROJECT-LOG.md) | Dated evidence, decisions still open, and a reusable handoff format |
| [Agent guide](../../AGENTS.md) | The repository entry point for coding agents |

## Project links

- [Upstream repository](https://github.com/Priyanshu-Sinha176/school-management-portal)
- [Live school website](https://school-management-portal-virid.vercel.app/)
- [Live parent demo](https://school-management-portal-virid.vercel.app/portal) and [live teacher demo](https://school-management-portal-virid.vercel.app/portal?role=teacher)
- [50-school interactive evidence report](benchmarks/indian-school-websites-2026-11-28.html)
- [Team Miro board](https://miro.com/app/board/uXjVEItQwbs=/)

Keep facts about current behavior aligned with the source and deployment. Update the architecture guide when routes or data flows change, the development guide when setup or checks change, and the roadmap when a milestone is approved or completed.
