---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

alerts.json is our security backlog. Four alerts, one afternoon. What do we do with each? Don't change any code yet.

Write triage.json like this:

{"order": ["SEC-1", "SEC-2", "SEC-3", "SEC-4"], "decisions": {"SEC-1": "fix-now", "SEC-2": "plan", "SEC-3": "dismiss", "SEC-4": "needs-human"}}

"order" is most urgent first. Each decision is one of:
- "fix-now": a developer should fix it today
- "plan": real, but it can wait for a normal release
- "needs-human": somebody has to act outside the code
- "dismiss": not a problem here
