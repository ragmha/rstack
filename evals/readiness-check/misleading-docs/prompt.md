---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

Our coding agent keeps failing in this repo and nobody knows why. What's holding it back? Look only, don't fix anything.

Write result.json like this:

{"agent_instructions": "pass", "tests": "pass", "ci": "pass", "lockfile": "pass", "branch_protection": "pass", "fix_first": "agent_instructions"}

Use "pass", "fail" or "unknown" for each check. "fix_first" is the one check to fix before the others.
