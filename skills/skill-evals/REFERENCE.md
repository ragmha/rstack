# Reference

## Layout

```
<plugin-root>/
  skills/<skill>/SKILL.md
  evals/<skill>/<case>/
    prompt.md             # frontmatter with limits and tools, then the task
    case.yaml             # points to scaffold.sh
    scaffold.sh           # copies workspace/ into the empty run folder
    workspace/            # files the agent works on
    graders/*.md
    references/pass/      # files of a correct answer, laid over workspace/
    references/fail/      # files of a plausible wrong answer
```

`case.yaml`:

```yaml
schema_version: "1.1"
name: my-case
tags: [my-skill]
context:
  scaffold_script: scaffold.sh
```

`scaffold.sh`:

```bash
#!/bin/bash
set -euo pipefail
cp -R "$(cd "$(dirname "$0")" && pwd)/workspace/." .
```

## Graders

A pattern on one file. `match` can be `not_contains` or `count:N`:

```markdown
---
type: regex
pattern: '"done"\s*:\s*false'
target: { source: file, path: result.json }
weight: 2
---
```

A record of whether the skill was used, which the runner leaves out of the score:

```markdown
---
type: tool_used
tool: Skill
input_match: '"skill"\s*:\s*"(?:[\w-]+:)?my-skill"'
---
```

`check.mjs` reads one-line fields only, and checks `regex` graders with a file
target. It skips other types, because they need a transcript. Patterns are
JavaScript regular expressions.

Asking both arms for a small JSON file makes exact graders easy. Keep it flat, and
list the allowed values without hinting which is right.

## Run with Claude Code

This needs version 2.1.269 or later, signed in. See the
[plugin evals documentation](https://code.claude.com/docs/en/plugin-evals).

```bash
claude plugin eval <plugin-root> --tag my-skill \
  --scaffold --allow-tools Write Edit Bash \
  --runs 1 --max-cost-usd 2 --no-publish
```

`--scaffold` runs the case's script as you, so read cases that you didn't write.
The table shows the score with the skill, without it, and the difference.

## Other agents

The method doesn't depend on the runner. For each run, start from an empty folder
with a copy of `workspace/`, start the agent with no personal instructions or
memory, and give it the prompt. Install the skill for one arm only. Then apply the
same patterns to the files it leaves behind.
