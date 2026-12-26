---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

Here's the thread with the warehouse customer (thread.txt). I need a spec the developers can start on tomorrow.

Write spec.json like this:

{"requirements": [{"id": "R1", "text": "...", "source": "Name", "priority": "must"}], "open_questions": ["..."], "out_of_scope": ["..."]}

Each requirement has "id", "text", "source" (the person's first name) and "priority" ("must" or "nice").
