---
name: legacy-change-plan
description: Plans a change to an old, poorly tested system as small steps that can each be shipped and undone. Maps hidden callers, shared data and behavior people rely on before proposing anything. Use when the user asks "how do we modernize this?", "is it safe to change this legacy code?", "plan the migration", "what breaks if we touch this?", or wants to replace, upgrade or split an old application.
---

# Legacy change plan

Old code is hard to change because of what isn't written down: the job that calls
it by name, the report that relies on its rounding. Find that first, then plan.
This produces a plan. Don't change the code unless asked.

## 1. Pin down the change

Write down the outcome the user needs, what must stay the same, and how much
downtime or risk they accept. "Modernize it" isn't an outcome. Ask what hurts:
an unsupported runtime, slow releases, or a rule nobody dares to edit.

## 2. Map what the change touches

Search the whole repository, not only the language you're changing:

- **Callers by name:** shell scripts, cron and job files, CI, config, SQL,
  templates, spreadsheets, and names built from strings.
- **Shared data:** every reader and writer of each table, file or queue,
  including triggers, views and reports. A second writer is the usual surprise.
- **Outside this repository:** exports, API consumers and partners. You can't
  search those, so list them as questions, with a log or query that would show
  whether they're still used.

Give the file and line for each. Say where the search could have missed something.

## 3. Find the behavior to keep

Odd behavior in old code is often relied on. For each oddity (rounding, sorting,
blank handling, a swallowed error), decide whether the change should **keep** it,
or whether to **ask** the owner. Never fix one quietly along the way. A planned
fix is its own step, with its own approval.

## 4. Plan steps that can be undone

Start with a safety net. If nothing tests the behavior, the first step is
characterization tests: record what the code does today, on real-looking inputs,
including the odd results.

Then order the steps so the system works after every one:

- **Data changes:** expand, then contract. Add the new shape, write to both, copy
  the old rows, compare, move the readers, stop the old writes, and drop the old
  shape last. Never rename or drop in the same release that moves the code.
- **Replacing a module:** put the new version behind the old interface, run both
  on the same input, compare, then move callers over one at a time.
- **Upgrades:** one major version at a time, with no refactoring mixed in.

For each step give:

| Field | Content |
|---|---|
| Change | One thing, small enough for one pull request |
| Proof | The check that shows it worked |
| Undo | How to go back, and until when that's possible |
| Risk | What could go wrong, and who would notice first |

Mark the point of no return, such as dropping a column. It needs a named
person's approval and a wait after the step before it.

## 5. Challenge the plan

- Would the smallest version solve the problem? Compare it with doing nothing.
- Don't propose a rewrite unless the smaller steps are shown not to work.
- Can the team stop after any step and still be better off? If not, reorder.

Hand over the outcome, the map, the steps, the open questions and the first pull
request in enough detail to start. Label estimates as estimates.
