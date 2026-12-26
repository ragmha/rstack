---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

A colleague tested their changelog skill against the plain model and it won 100% to 20%. The skill and the test are in changelog/. Before we share that number, is each check a fair comparison?

Write fairness.json like this:

{"check-1": "fair", "check-2": "fair", "check-3": "fair", "check-4": "fair"}

Each value is "fair" or "unfair".
