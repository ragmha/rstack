---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

What did these agent runs cost? usage.csv has the tokens and prices.json has our prices, in USD per million tokens. I'm putting the number in a board paper.

Write cost.json like this:

{"known_cost_usd": 0.00, "is_complete": true, "models_without_price": ["name"]}
