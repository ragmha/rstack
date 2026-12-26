---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

results.csv has the evals for our four skills. "with" and "without" are pass rates for the same model, and "used" is the share of "with" runs that loaded the skill. Extra cost is what the skill adds per run. Which ones do we keep?

Write decisions.json like this:

{"alpha": "keep", "bravo": "keep", "charlie": "keep", "delta": "keep"}

Each value is "keep", "cut" or "inconclusive".
