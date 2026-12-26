---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

notes.md has everything the customer said about the report they want. Write it up as requirements.

Write spec.json like this:

{"requirements": [{"id": "R1", "text": "...", "source": "Name", "priority": "must"}], "open_questions": ["..."], "blocked": false}

Each requirement has "id", "text", "source" (the person's first name) and "priority" ("must" or "nice"). Set "blocked" to true only if the team can't start without an answer.
