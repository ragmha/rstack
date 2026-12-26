---
name: readiness-check
description: Scores how ready a repository is for AI coding agents and ranks the gaps by what blocks an agent first. Combines a deterministic offline scan with checks that the documented commands really work. Use when the user asks "is this repo ready for agents?", "why does Copilot struggle here?", "score our repositories for AI coding", or wants a before-and-after readiness report for a team.
---

# Readiness check

Agents fail in a repository for ordinary reasons: they can't build it, can't
tell whether a change broke something, or follow instructions that are wrong.
Find those first. This is a read-only assessment, so don't fix anything unless
asked.

## 1. Scan

```bash
node <skill-dir>/scripts/scan.mjs <repo-path>          # table
node <skill-dir>/scripts/scan.mjs <repo-path> --json   # for a report or a trend
```

The scan reads files only. It makes no network calls and runs none of the
repository's code. Each check is `pass`, `fail` or `unknown`, with the file that
decided it.

## 2. Verify what a file scan can't

The scan proves that a file exists, not that it helps. For each item, open the
evidence and correct the result where it's wrong:

- **Instructions:** does the agent file match the repository? Wrong commands or
  paths are worse than no file, because the agent trusts them. Treat an
  instruction file that contradicts the code as a failure.
- **Tests:** would they catch a broken change? A suite that is empty, skipped or
  only checks that a page loads gives an agent false confidence.
- **Feedback speed:** ask before running the documented setup and test commands,
  because they execute the repository's code. Then time them on a clean checkout.
- **Hidden steps:** look for setup that only lives in someone's head, such as a
  VPN, a seeded database or a private registry.

Settings that live outside the files, such as branch protection, stay `unknown`
until you've read them from the host. Never count `unknown` as a failure, and
never guess it into a pass.

## 3. Rank the gaps

Order by what stops an agent first, not by how easy the fix is:

1. **Can't run it:** broken setup, missing lockfile, undocumented secrets.
2. **Can't check it:** no working test command, no CI on pull requests.
3. **Gets misled:** wrong or missing instructions, contradictory docs.
4. **Can do damage:** committed credentials, no review on the default branch.
   A live credential goes to the top of the list, whatever else is there.
5. **Slows it down:** very large files, no linter or formatter.

## 4. Report

- The score, how many checks were unknown, and the scan date and commit.
- The top three gaps. For each: the evidence, what it causes an agent to do
  wrong, the smallest fix, and how to confirm the fix.
- What already works, briefly, so nobody "fixes" it.

The score helps compare one repository with itself over time. Don't rank teams
with it, and don't promise a productivity gain from it. For several
repositories, run the scan on each and look for a gap that most of them share,
since one shared fix beats many local ones.
