# rstack

My personal stack of reusable skills and workflows for working with AI coding tools. Copy what you need, install the bundle, or follow a release-pinned link from a post.

Every skill follows the [Agent Skills specification](https://agentskills.io/specification), so any compatible agent can load it. The same skills are served over [MCP](https://modelcontextprotocol.io) through the [Skills extension](https://modelcontextprotocol.io/extensions/skills/overview). Browse them in the [catalog](https://ragmha.github.io/rstack/).

Many skills here are copied or adapted from [mattpocock/skills](https://github.com/mattpocock/skills) (MIT). See [Provenance](#provenance) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Install

**Any agent** — Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, OpenCode, and other [Agent Skills clients](https://agentskills.io/clients):

```bash
npx skills add ragmha/rstack                              # choose skills and agents
npx skills add ragmha/rstack --skill diagnose -a codex    # one skill, one agent
```

Add `-g` to install for your user instead of the current project. Update with `npx skills update`.

**MCP hosts** — add the bundled stdio server. Hosts that support the Skills extension load the skills directly; other hosts get each skill as an MCP prompt.

```json
{
  "mcpServers": {
    "rstack": { "command": "npx", "args": ["-y", "github:ragmha/rstack"] }
  }
}
```

**GitHub Copilot CLI plugin:**

```bash
copilot plugin marketplace add ragmha/rstack
copilot plugin install rstack@rstack
```

**Manual** — copy `skills/<name>/` into your agent's skills folder.

## Layout

| Path | Contents |
| --- | --- |
| `skills/<name>/SKILL.md` | Reusable Agent Skills. |
| `mcp/server.mjs` | MCP stdio server for `skills/`: Skills extension plus one prompt per skill. |
| `evals/<skill>/<case>/` | Test cases that compare an agent with and without a skill. See [evals](evals/README.md). |
| `workflows/<name>.md` | GitHub Actions / gh-aw agentic workflows, when added. |

The Copilot plugin manifest exposes `skills/`. Copy ordinary GitHub Actions YAML into your repo's `.github/workflows/`; install gh-aw workflows with `gh aw add ragmha/rstack/<name>@vX.Y.Z`.

Keep this stack generic. Project-specific canvases and experiments live in [lab](https://github.com/ragmha/lab).

## Link from a post

Pin posts to a release so their links keep pointing to the version they describe. On raghib.io:

```yaml
---
rstack:
  version: v0.2.0
  uses: [skills/diagnose]
---
```

```markdown
[diagnose](rstack:skills/diagnose)
```

The site's `rstack:` links resolve to `https://github.com/ragmha/rstack/tree/<version>/<path>`; this example targets [diagnose at v0.2.0](https://github.com/ragmha/rstack/tree/v0.2.0/skills/diagnose). Elsewhere, use that full GitHub URL directly.

## Skills

### Context & Session Management

- [`stay-sharp`](skills/stay-sharp/SKILL.md) - Apply context backpressure (silent test/build/lint wrappers, failFast, output filtering) and proactively compact before context rot hits the warm (40%) or dumb (70%) zones.
- [`repo-status`](skills/repo-status/SKILL.md) - Give a read-only, evidence-based snapshot of the current repository, recent work, checks, and blockers.
- [`stack-audit`](skills/stack-audit/SKILL.md) - Audit installed skills, agents, and MCP servers for freshness and evidence-based use without treating zero calls as proof of uselessness.
- [`handoff`](skills/handoff/SKILL.md) - Compact the current conversation into a handoff document for another agent to pick up.
- [`zoom-out`](skills/zoom-out/SKILL.md) - Tell the agent to zoom out and give a higher-level perspective on a section of code.

### Planning & Design

- [`grill-me`](skills/grill-me/SKILL.md) - Interview the user relentlessly about a plan or design until reaching shared understanding.
- [`grill-with-docs`](skills/grill-with-docs/SKILL.md) - Grill a plan against the existing domain model, sharpen terminology, and update CONTEXT.md / ADRs inline as decisions crystallise.
- [`prototype`](skills/prototype/SKILL.md) - Build a throwaway prototype to flesh out a design — a runnable terminal app for state/business-logic, or several radically different UI variations toggleable from one route.
- [`recording-to-spec`](skills/recording-to-spec/SKILL.md) - Turn a local screen recording into an evidence-linked draft specification, separating visible behavior, narrated claims, inference, and proposed requirements.

### Issue Tracker Workflow

PRD → issues → triage → execution loop.

- [`to-prd`](skills/to-prd/SKILL.md) - Turn the current conversation into a PRD and publish it to the project issue tracker.
- [`to-issues`](skills/to-issues/SKILL.md) - Break a plan, spec, or PRD into independently-grabbable issues using tracer-bullet vertical slices.
- [`triage`](skills/triage/SKILL.md) - Triage issues through a state machine driven by triage roles — prepare them for an AFK agent or for the next person to grab.
- [`project-tracker-sync`](skills/project-tracker-sync/SKILL.md) - Keep a personal `project-tracker` repo in sync with whatever repo you're working on (kanban-style board across all your projects).

### Code Review & Architecture

- [`review`](skills/review/SKILL.md) - Review changes since a fixed point along two axes — Standards (does it follow this repo's coding standards?) and Spec (does it match what the issue/PRD asked for?). Runs both reviews in parallel sub-agents.
- [`improve-codebase-architecture`](skills/improve-codebase-architecture/SKILL.md) - Find deepening opportunities, informed by the domain language in CONTEXT.md and the decisions in `docs/adr/`.
- [`no-deprecated-code`](skills/no-deprecated-code/SKILL.md) - Zero-tolerance policy for deprecated APIs in generated or edited code: detect before writing, fix as you touch, verify before committing. Stack-agnostic with optional per-ecosystem lookup tables.
- [`refactor`](skills/refactor/SKILL.md) - Surgical code refactoring without changing behavior — extract functions, rename, break down god functions, improve type safety, eliminate code smells. Use for gradual improvements when a full rewrite would be too drastic.

### Security

- [`agent-guardrails`](skills/agent-guardrails/SKILL.md) - Review what an agent can read, change and send, then propose the smallest limits that still let it do its job.
- [`security-alert-triage`](skills/security-alert-triage/SKILL.md) - Triage security alerts by real risk in the codebase, fix the safe ones, and explain the rest with evidence.

### Testing

- [`evidence-check`](skills/evidence-check/SKILL.md) - Block "done" until every requirement has proof observed on the current code, with a gate that CI can run.
- [`tdd`](skills/tdd/SKILL.md) - Test-driven development with a strict red-green-refactor loop, vertical slices, and integration-test bias.
- [`migrate-to-shoehorn`](skills/migrate-to-shoehorn/SKILL.md) - Migrate test files from `as` type assertions to [`@total-typescript/shoehorn`](https://github.com/total-typescript/shoehorn) for safer partial test data.

### Repo Setup

- [`setup-pre-commit`](skills/setup-pre-commit/SKILL.md) - Set up Husky pre-commit hooks with lint-staged (Prettier), type checking, and tests.
- [`setup-skills`](skills/setup-skills/SKILL.md) - Set up an `## Agent skills` block in `AGENTS.md`/`CLAUDE.md` and `docs/agents/` so engineering skills know this repo's issue tracker, triage labels, and domain doc layout.

### Git Workflow

- [`conventional-commit`](skills/conventional-commit/SKILL.md) - Craft a Conventional Commits message for the currently staged changes — pick a type, scope, and imperative description, then commit.
- [`git-worktree`](skills/git-worktree/SKILL.md) - Isolate per-task feature work in sibling worktree directories instead of switching branches in the main checkout — protects open PRs from accidental cross-contamination.
- [`trunk-based-development`](skills/trunk-based-development/SKILL.md) - Orchestrate trunk-based development: short-lived branches off `main`, rebase (never merge) before PR, never commit directly to `main`. Delegates to `git-worktree` and `conventional-commit`.

### Debugging

- [`diagnose`](skills/diagnose/SKILL.md) - Disciplined diagnosis loop for hard bugs and performance regressions — reproduce → minimise → hypothesise → instrument → fix → regression-test.

### Cost & Billing

- [`ai-credits`](skills/ai-credits/README.md) - Track the true USD cost of agentic Copilot work and reconcile it against your plan. Ships a `cost.mjs` CLI and an optional Copilot CLI [statusline](skills/ai-credits/STATUSLINE.md).

### Writing

A three-stage pipeline: raw material → structured article → narrative beats.

- [`writing-fragments`](skills/writing-fragments/SKILL.md) - Mine yourself for fragments (claims, vignettes, sharp sentences) and append them to a single document as raw material.
- [`writing-shape`](skills/writing-shape/SKILL.md) - Take a markdown file of raw material and shape it into an article paragraph by paragraph, arguing about format at each step.
- [`writing-beats`](skills/writing-beats/SKILL.md) - Shape an article as a journey of beats, choose-your-own-adventure style — pick a starting beat, then offer options for where to pivot next.

### Skill Authoring

- [`write-a-skill`](skills/write-a-skill/SKILL.md) - Create new agent skills with proper structure, progressive disclosure, and bundled resources.

### Communication Style

- [`caveman`](skills/caveman/SKILL.md) - Ultra-compressed communication mode. Cuts token usage ~75% by dropping filler while keeping full technical accuracy.

### Wellness

- [`take-breaks`](skills/take-breaks/SKILL.md) - **Cat Gatekeeper** — a macOS launchd agent that opens a Terminal window with an animated ASCII cat and a 5-minute countdown every 30 minutes, forcing you to take a break.

## Provenance

| Origin | Skills |
|---|---|
| Upstream, [mattpocock/skills](https://github.com/mattpocock/skills) (MIT) | `grill-me`, `grill-with-docs`, `handoff`, `zoom-out`, `prototype`, `to-prd`, `to-issues`, `triage`, `review`, `improve-codebase-architecture`, `tdd`, `diagnose`, `migrate-to-shoehorn`, `setup-pre-commit`, `write-a-skill`, `caveman`, `writing-fragments`, `writing-shape`, `writing-beats` |
| Adapted from mattpocock/skills | `setup-skills` (from `setup-matt-pocock-skills`) |
| Original | Every skill not listed in this table |
| Unknown (source not yet verified) | `stay-sharp`, `git-worktree`, `trunk-based-development`, `no-deprecated-code`, `refactor`, `conventional-commit` |

`handoff`, `setup-skills` and `zoom-out` keep their non-standard frontmatter fields under `metadata` so they validate against the Agent Skills spec.

## Proposed skills (not installable)

These are candidates drawn from my own projects. **None ship in the plugin yet**, and no first release has been chosen. Examples are synthetic. Proposals that come from private work are generalized and contain no private code.

| Proposal | Trigger → output | Prerequisites | Maturity | Public evidence |
|---|---|---|---|---|
| `agent-config-evals` | "eval my agent config" → deterministic pass/fail report on agent instructions/skills | Agent CLI on PATH | Proven in one repo | [chomp](https://github.com/ragmha/chomp) (`evals/`, `demo/RUNBOOK.md`) |
| `safe-local-data-mutation` | "edit my local library safely" → snapshot, transactional write, verified restore path | Local SQLite-backed app | Proven in one repo, with tests | [apple-books-mcp](https://github.com/ragmha/apple-books-mcp) |
| `copilot-canvas-extension` | "build a canvas" → scaffolded Copilot canvas extension with actions | Copilot app with canvas support | Workshop material | [build-your-copilot-canvas-extension](https://github.com/ragmha/build-your-copilot-canvas-extension) |
| `tracker-migration` | "migrate Jira to Azure Boards" → readiness report, then staged, resumable migration | Source/target tracker access | Generalized from private work | — |
| `agent-telemetry` | "trace my agent session" → OTel traces/metrics for agent runs, with cost | OTel collector | Local prototype | — |

Planned extensions of existing skills (no new skill name):

- `ai-credits`: spend assessment across seats/orgs, reusing `cost.mjs`.
- `trunk-based-development`: a guided Gitflow → trunk migration, informed by [gitflow-to-trunk](https://github.com/ragmha/gitflow-to-trunk).

Deferred: native iOS UI inspection (depends on experimental simulator tooling) and incident replay (synthetic-only so far; overlaps `diagnose`). Rejected for now: a well-architected review skill whose origin and reuse rights are unclear.

## License

[MIT](LICENSE) — © 2026 Raghib Hasan. Third-party notices: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). One PR per skill change; keep `SKILL.md` triggers sharp so model-side invocation works.
