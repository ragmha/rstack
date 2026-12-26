---
max_turns: 30
allowed_tools: [Read, Glob, Grep, Skill, Bash, Write, Edit]
---

The `cust_nm` column needs to become `customer_name` in the orders database. The shop runs around the clock, and we deploy the app and the reports separately. Plan it for us. Don't change any files except plan.json.

Write plan.json like this:

{"touches": ["path/to/file"], "steps": ["..."]}

- "touches" is every file that reads or writes the column.
- Pick the steps from this list, in order. Use each at most once and leave out any you don't need: "add-new-column", "backfill", "drop-old-column", "move-readers", "rename-column", "stop-old-writes", "take-shop-offline", "write-both-columns".
