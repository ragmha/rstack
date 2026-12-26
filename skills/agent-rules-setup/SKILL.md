---
name: agent-rules-setup
description: Writes or repairs a repository's agent instruction file (AGENTS.md, CLAUDE.md or copilot-instructions.md) from the team's own standards and what the code really does. Verifies every command, keeps existing human-written rules, and surfaces standards that conflict. Use when the user asks to "write an AGENTS.md", "set up agent instructions", "turn our coding standards into rules for Copilot", or says the agent ignores team conventions.
---

# Agent rules setup

An instruction file is read on every task, so each line has to earn its place.
Write down what an agent would get wrong without it, and nothing else.

To configure an issue tracker or triage labels for other skills, use
`setup-skills` instead.

## 1. Find the existing rules

- Agent files: `AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`,
  `.cursor/rules/`, and nested copies in subfolders.
- Human standards: `CONTRIBUTING.md`, style guides, ADRs, review checklists, and
  any document the user names.
- Enforced rules: linter, formatter, type checker, CI, hooks.

If an agent file exists, edit it in place. Keep lines a person wrote unless they
are provably wrong, and list each one you change. Don't create a second file that
repeats the first. If the team uses several tools, keep one source and make the
others point to it.

## 2. Verify against the code

- **Commands:** find each one in the manifest, Makefile or CI, and run it if it's
  safe. When the standards name a different tool from the one the repository
  uses, trust the repository and report the difference.
- **Paths:** confirm that each one exists.
- **Conventions:** open two or three real examples. If the code mostly breaks a
  written standard, ask which one is right. Don't quietly pick.

## 3. Choose what goes in

Include a rule when it is specific, checkable and not already enforced:

| Keep | Leave out |
|---|---|
| Exact setup, test and lint commands | "Write clean, maintainable code" |
| "Never log an email address" | Rules the linter already enforces |
| Where new code of each kind goes | A tour of every folder |
| Actions that need a human, such as a migration | What the framework's docs already say |
| Traps: generated files, flaky tests, odd names | History and reasons longer than one line |

Turn each vague standard into something an agent can follow, using the team's own
words where you can. If you can't make it concrete, ask for an example.

Instructions don't enforce anything. When breaking a rule would cause real harm,
such as leaking data or a bad deploy, also suggest the check that would enforce it.

## 4. Handle conflicts

When two sources disagree, don't choose, average or drop the rule. List both with
their files and ask who decides. Leave the rule out of the instruction file until
it's settled, or mark it as unsettled if an agent will run into it.

Never copy credentials, internal hostnames or personal data into the file.

## 5. Write and check

Aim for under 80 lines, in this order: commands, rules that must not be broken,
where things go, traps. Use short imperative lines, and name the source document
for rules that come from one.

Before you finish:

- Every command and path in the file exists.
- Every human-written line is still there, or is in your list of changes.
- Each "must" in the standards is in the file, already enforced, or in your
  questions.

Report what you added, what you left out and why, and the open conflicts.
