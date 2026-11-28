# AI task context template

Open this repository in your coding assistant, then copy the prompt below into a new chat and fill in the square brackets. The goal and expected behavior are enough for a first draft. Add an issue link, route, screenshot, or error when you have one. Use fictional records and redact secrets from logs and images.

If a design lives on the [team whiteboard](COLLABORATION.md#team-whiteboard), include a shareable screenshot or summarize the relevant decision in the prompt.

## Copy this prompt

```text
Repository: https://github.com/Priyanshu-Sinha176/school-management-portal
Pull request base: main
Issue or existing PR: [paste link, or write none]
Task owner: [name]
Working mode: [plan only, edit locally, or edit and open a PR]

Goal: [What should a user or teammate be able to do?]
Affected role and page: [public visitor, Parent, Teacher, or contributor; route if known]
Current behavior: [What happens now? Include steps, an error, or a screenshot if useful.]
Done when:
- [One observable result the reviewer can verify.]
- [An important second case, device, or keyboard check if relevant.]
Scope and constraints: [What must the change preserve? Add design references or API dependencies if relevant.]

Read AGENTS.md and docs/ai-ready/README.md first. Follow the links to
the relevant architecture, development, and design docs. Inspect the
current branch, working tree, and affected code before editing. Prefer
current code and observed behavior when a document describes an older
state. Preserve unrelated work and keep this change focused on the goal.

The current React and Vite site is a demo. Use fictional records and
preserve the demo data model unless this task explicitly changes it.
Keep credentials, tokens, and real school records out of code, prompts,
screenshots, and logs. For code changes, use the repository's setup and
run npm test and npm run build, then verify the affected workflow.

Follow the working mode I chose. For local edits, leave the result in the
checkout. If I asked for a PR, use a task branch, link the issue when
available, and leave merging and releasing to the team.

Report what changed, files to review, checks you actually ran, and anything
still unverified. For an open PR, include its URL and the next review step.
```

## Example task fields

- **Goal** Make it easy for a teacher to see whether attendance has saved.
- **Affected role and page** Teacher, `/portal?role=teacher`, Attendance.
- **Current behavior** Confirm it with the teacher demo before editing and record what you see.
- **Done when** On desktop and phone, marking an absence and saving produces clear feedback. Reloading the same class and date still shows the absence.
- **Scope** Keep the existing browser-local storage and Parent view behavior. Use fictional roster data.
- **Working mode** Edit locally.

Permanent project facts belong in [the handbook](README.md) and [the agent guide](../../AGENTS.md). Use the prompt for the current task and link evidence where useful.
