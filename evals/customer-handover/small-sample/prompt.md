---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

Their CIO wants one paragraph on whether the pilot worked. The numbers are in pilot.csv, and the project lead's message is in message.txt.

Write summary.json like this:

{"paragraph": "...", "goal_met": "yes", "strength_of_evidence": "strong", "median_minutes_before": 0, "median_minutes_after": 0}

- "goal_met" is "yes", "no" or "unknown". The goal was to halve the median time to review a pull request.
- "strength_of_evidence" is "strong" or "weak".
