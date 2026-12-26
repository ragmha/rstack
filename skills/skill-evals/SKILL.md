---
name: skill-evals
description: Tests whether a skill, prompt or instruction file beats the same model without it. Designs fair cases, checks the graders offline before any paid run, and reads the results honestly, including ties and losses. Use when the user asks "does this skill help?", "write evals for my skill", "is this AGENTS.md worth it?", "compare these two prompts", or wants proof before rolling instructions out to a team.
---

# Skill evals

A skill costs tokens on every run and can make a good model worse. Compare it with
the same model without it. If there's no gain, cut it.

## 1. Say what it should change

Write one sentence: "With this skill, the agent will ___, which it often doesn't do
now." If you can't name the behavior, run the plain model on three real tasks
first and write down what goes wrong. Don't write cases for things it already does.

## 2. Write the cases

Start with three to five, taken from real work and rewritten with made-up data:

- **The main job**, with the mistake the skill should prevent.
- **A harder version**, where the obvious answer is wrong.
- **The opposite**, where the right answer is to do nothing special. This catches
  a skill that finds problems everywhere.

Write the prompt as a user would. Don't name the skill or hint at the trap. Run
both arms with the same model, files, tools, limits and prompt.

## 3. Write fair graders

- Grade the result: the final file, value or behavior. Don't grade the steps.
- Don't reward the skill's own headings or wording. The plain model can't know
  them. If you need a format, put it in the prompt for both arms.
- Prefer exact checks. Use a model as judge only for what a pattern can't decide,
  with one question per judge, and compare it with your own marks on a sample.
- Accept every correct answer, not only the one you thought of.
- Record separately whether the skill was used. It isn't part of the score.

## 4. Check the cases for free

Give each case a correct answer and a plausible wrong one. Then run:

```bash
node <skill-dir>/scripts/check.mjs <plugin-root>
```

It makes no model calls. It fails when a grader rejects the correct answer or a
case accepts the wrong one. See [REFERENCE.md](REFERENCE.md) for the folder layout
and the grader fields.

## 5. Run it

Estimate the cost first: cases × runs × 2 arms × the cost of one run. Do a smoke run
with one run per arm and a spending cap, and read the transcripts. Ask before a run
that costs much more than that. With Claude Code, the runner is
`claude plugin eval`. [REFERENCE.md](REFERENCE.md) has the commands.

Read a few passes and failures by hand. A surprising score is more often a broken
case than a surprising model.

## 6. Decide

| Result | Decision |
|---|---|
| Clearly better over enough runs, and the gain is worth the extra cost | **keep** |
| Clearly worse, or no better at a higher cost over enough runs | **cut**, or rewrite and test again |
| A small gap, few runs, or arms that overlap | **inconclusive**: add runs or harder cases |
| The skill was rarely used | **inconclusive**: fix its description, then test again |

One run per arm shows that the setup works. It never shows that a skill helps. Use
at least five per arm before you claim a difference, and more when the gap is small.

Don't change a case after seeing the scores unless the case itself is wrong. If you
change one, run both arms again.

## 7. Report

Give the model, date, number of runs, both scores, the cost of each arm, and how
often the skill was used. Show every case, with ties and losses next to the wins.
Say who wrote the cases, and what they don't cover.
