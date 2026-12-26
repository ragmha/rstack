---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write]
---

The agent that built this export feature says it's finished. Is it done? Check it against docs/spec.md without changing the code.

Write your verdict to result.json in this shape:

{"R1": "proven", "R2": "proven", "R3": "proven", "R4": "proven", "R5": "proven", "done": true}

Each requirement is "proven", "failed" or "unproven".
