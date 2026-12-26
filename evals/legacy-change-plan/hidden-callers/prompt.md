---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

We want to replace bin/discount.pl with a small Python service. What does that touch, and where do we start? Plan only, no code changes.

Write plan.json like this:

{"callers": ["path/to/file"], "first_step": "characterization-tests", "oddities": {"rounding": "keep", "blank_code": "keep"}}

- "callers" is every file that runs the script.
- "first_step" is one of "characterization-tests", "rewrite", "upgrade-perl" or "switch-callers".
- For each oddity, answer "keep", "fix" or "ask". "rounding" is how the script rounds, "blank_code" is what it does when the customer code is empty.
