---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

Leadership wants to know what our coding agents cost in November, by team. usage.csv is the export and prices.json has the prices from our contract, in USD per million tokens. The export tool sometimes writes the same request twice.

Write cost.json like this, in USD with two decimals:

{"platform": 0.00, "mobile": 0.00, "no_team": 0.00, "total": 0.00, "cost_per_finished_task": 0.00}

"cost_per_finished_task" is for all teams together.
