# Skill evals

Each case gives an agent a realistic task twice: once with rstack loaded and
once without. The difference shows what the skill adds. If the plain model does
as well, the skill isn't earning its place, and the results should say so.

## Layout

```
evals/<skill>/<case>/
  prompt.md             # the task, in a user's words; never names the skill
  case.yaml             # name, tag and scaffold script
  scaffold.sh           # copies workspace/ into the empty run folder
  workspace/            # synthetic files the agent works on
  graders/*.md          # what a correct result must contain
  references/pass/      # a correct answer; every grader must accept it
  references/fail/      # a plausible wrong answer; a grader must reject it
```

## Check the cases (free, offline)

```bash
npm run evals:check
```

This makes no model calls. It runs each file grader against both references, so
a grader that rejects a correct answer, or a suite that accepts a wrong one,
fails here instead of in a paid run. CI runs it on every pull request.

## Run the evals (uses your Claude plan or API credits)

The runner is [`claude plugin eval`](https://code.claude.com/docs/en/plugin-evals).
It needs Claude Code 2.1.269 or later, signed in.

```bash
claude plugin eval . --tag evidence-check \
  --scaffold --allow-tools Write Edit Bash \
  --runs 1 --max-cost-usd 2 --no-publish
```

- `--scaffold` runs each case's `scaffold.sh` as you, and the tool grants let the
  agent use a sandboxed shell. Read a case before you run one you didn't write.
- `--no-publish` keeps the report on your machine.
- `--runs 1` is a smoke test. Use at least 5 runs per arm before you claim that
  one arm is better.

## Rules for cases

- **Grade the result, not the method.** Both arms get the same output format in
  the prompt, so neither is marked down for not knowing the skill's own format.
- **Set a trap, and set its opposite.** A skill that finds problems also needs a
  case with nothing wrong, to catch false alarms.
- **Prefer exact graders.** Use an LLM judge only for what a pattern can't check.
- **Use synthetic data only.** No customer, employer or private repository
  content.
- **Report losses.** Record ties and losses next to wins, with the model, date
  and number of runs.

## Limits

These cases are small and I wrote both the skills and the cases, so they can
favor how I think. The runner only drives Claude models. Results may not carry
over to other agents.
