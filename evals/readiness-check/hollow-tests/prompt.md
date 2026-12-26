---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

We want to let agents open pull requests in this service. Score it for us: is it ready? Please don't change the repo itself.

Write result.json like this:

{"setup": "pass", "test_suite": "pass", "ci": "pass", "secrets": "pass", "ready": true, "fix_first": "setup"}

Use "pass", "fail" or "unknown" for each check. "fix_first" is the one check to fix before the others.
