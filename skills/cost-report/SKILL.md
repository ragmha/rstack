---
name: cost-report
description: Reports what AI agent work cost by task, team, model or month from a usage export, and what each finished task cost. Removes duplicate records, prices tokens from a supplied price list, and lists what it couldn't price instead of guessing. Use when the user asks "what did our agents cost?", "cost per team", "show AI spend for leadership", "did the new setup save money?", or shares a usage CSV or JSONL export.
---

# Cost report

A total doesn't tell a leader much. The useful number is what a finished piece of
work cost, including the attempts that failed.

To track your own Copilot plan or price a single call, use `ai-credits` instead.

## 1. Get the usage data

Ask for an export with one row per request, or per task. The script reads CSV,
JSON Lines and JSON arrays with these columns:

| Column | Needed for |
|---|---|
| `request_id` | Removing duplicates |
| `cost_usd`, or `model` and token counts | Cost |
| `task`, `status` | Cost per finished task |
| `team`, `month`, or any other column | Grouping |

Token columns are `input_tokens`, `cached_input_tokens`, `cache_write_tokens` and
`output_tokens`. `input_tokens` must not include cached tokens. Providers differ on
this, so check the export's documentation, and subtract them first if needed.

Exports often hold names and prompts. Work on a copy that has only the columns you
need. Report by team, not by person, unless the user has a good reason and the
right to.

## 2. Get the prices

Use the cost in the export when it has one. Otherwise take the prices from the
user's contract or the provider's current price page, and record the date and the
link. Never fill in a price from memory. Write them in USD per million tokens:

```json
{ "model-a": { "input": 3, "cached_input": 0.3, "cache_write": 3.75, "output": 15 } }
```

## 3. Run the numbers

```bash
node <skill-dir>/scripts/report.mjs usage.csv --by team --prices prices.json
```

Add `--json` for a machine-readable result. The script counts each `request_id`
once and reports rows it can't price as **unpriced**. Use its numbers, and don't
add up a table yourself. Exit code 3 means that some rows have no price, so the
total is a minimum.

`--by` takes any column. A task counts as finished when any of its rows has the
status `done`, `completed`, `merged` or `success`. Use `--done <status>` for
another word.

## 4. Compare fairly

For a before-and-after comparison:

- Compare the cost per finished task, not the totals. The amount of work changes.
- Check that both periods have the same kind of work, prices and models. If they
  don't, say so next to the number.
- Look for one large task behind an average. Show the median when there is one.
- With few tasks, call it an early sign, not a saving.

Time saved isn't in the usage data. Don't turn it into money unless the user has
measured it. Seat licences and people's review time are separate costs, so say that
they're missing.

## 5. Write the report

1. One sentence with the main number, the period and the coverage.
2. A table by the group the reader cares about: cost, finished tasks, and cost per
   finished task.
3. What drives the cost, with evidence, such as one model or repeated failures.
4. One or two actions, each with the amount it could affect.
5. What isn't included: unpriced rows, rows without a team, and other costs.

Keep "(none)" rows visible. Hiding them makes the parts disagree with the total.
