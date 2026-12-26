---
name: evidence-check
description: Blocks "done" until every requirement has proof that was observed on the current code. Maps each requirement to evidence, separates proven from claimed, and writes a machine-checkable evidence file. Use when the user asks "is this done?", "does this meet the spec?", "prove it works", "check the acceptance criteria", or before an agent reports a task, issue or pull request as complete.
---

# Evidence check

An agent saying "done" is a claim. This workflow turns it into a table that
someone else can check: requirement, evidence, verdict.

## 1. List the requirements

Take them from the spec, issue or request, in the author's words. Give each a
stable ID (`R1`, `R2`) and reuse IDs that already exist.

- Split a sentence that holds two testable claims into two requirements.
- Keep the ones you can't test, such as a sign-off. They still need evidence.
- Never drop, merge or soften a requirement to make the result pass.
- No written requirements? Draft them from the request, say you did, and ask
  the user to confirm before you call anything done.

## 2. Collect evidence for each one

Evidence is something you observed on the code as it is now. For each
requirement, find the check that would fail if the requirement were broken,
then run it.

| Counts | Does not count |
|---|---|
| A test you ran, whose body you read, that asserts this requirement | A test's name, or a green suite in general |
| Command output you produced on the current commit | A saved log, badge or report from an earlier run |
| The value in the code or config, compared with the spec | A comment, commit message, checkbox or PR description |
| A named person's recorded approval at its source | Someone else reporting that approval |

Look for tests that cannot fail: skipped or `todo`, no assertion, an assertion
on a mock of the thing being tested, or an expected value copied from a bug.
Check limits, units and error paths against the spec's exact numbers.

If no check exists, run the behavior directly. Add a test only when the user
asked for changes.

## 3. Give a verdict

- **proven**: you observed evidence that would have failed otherwise.
- **failed**: you observed the requirement not holding.
- **unproven**: neither. Say what evidence is missing and who can supply it.

The work is done only when every requirement is proven. Don't use "mostly
done", and don't lower the bar because the gap looks small. Don't invent
extra requirements either: if all of them are proven, say it is done.

## 4. Record and gate

Write `evidence.json` where the user keeps such files, or show it in the reply
when they asked for a read-only check:

```json
{
  "commit": "<git rev-parse HEAD>",
  "requirements": [
    {
      "id": "R1",
      "text": "Export returns CSV with a header row",
      "status": "proven",
      "evidence": [
        { "kind": "command", "command": "node --test test/export.test.mjs", "exit": 0,
          "observed": "'writes header' asserts the first line equals id,name,total" }
      ]
    }
  ]
}
```

`kind` is `command`, `inspection` (add `location`) or `approval` (add `source`).
Then run the gate. It exits 0 only when every requirement is proven, the
evidence is complete and the recorded commit is the one checked out:

```bash
node <skill-dir>/scripts/gate.mjs evidence.json
```

`--rerun` also runs each recorded command again and compares exit codes. Those
commands run as you, so read them first when someone else wrote the file.

The gate checks the record, not the truth of `observed`. A reviewer still reads
that column.

## 5. Report

Lead with **Done** or **Not done**, then one line per requirement with its
evidence. For each gap, give the smallest next step that would close it. If you
fix a gap, collect that requirement's evidence again.
