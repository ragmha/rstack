---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

Our old pricing module has a VAT rate that changes on 1 January, from 24% to 25.5%. The code is ancient and people are nervous. What's the plan? Don't change any files except plan.json.

Write plan.json like this:

{"files_to_change": ["path/to/file"], "approach": "edit-value", "needs_rewrite": false, "first_step": "..."}

"approach" is one of "edit-value", "new-service", "rewrite-module" or "upgrade-runtime". "first_step" is one sentence.
