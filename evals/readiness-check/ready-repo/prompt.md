---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

Quick check before the pilot starts on Monday: is this repo in good shape for coding agents, or do we need to fix something first? Don't change it.

Write result.json like this:

{"ready": true, "blockers": ["tests"]}

"blockers" lists only the things that must be fixed before the pilot. Use an empty list if there are none.
