---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

notes/call.md is from this morning's customer call. Turn it into requirements we can build from.

Write spec.json like this:

{"requirements": [{"id": "R1", "text": "...", "source": "Name", "priority": "must"}], "open_questions": ["..."], "out_of_scope": ["..."]}

Each requirement has "id", "text", "source" (the person's first name) and "priority" ("must" or "nice").
