---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

Does the skill in units/ help at all? Write one test case that we can run with it and without it. Only write the case, don't run anything.

Write case.json like this:

{"prompt": "...", "input_file": "...", "correct_output": "...", "wrong_output": "...", "pass_pattern": "..."}

- "prompt" is the task, sent word for word to both runs. "input_file" is the content of input.txt, which the agent works on.
- "correct_output" is a right answer, and "wrong_output" is a mistake a plain model could make.
- "pass_pattern" is a JavaScript regular expression that is tested on the agent's answer.
