---
name: agent-guardrails
description: Reviews what an AI agent can read, run, change and send, then proposes the smallest set of limits that still lets it do its job. Covers coding agents, MCP servers, agents in CI workflows and custom tool-calling agents. Use when the user asks "is this agent safe to roll out?", "review our MCP config", "what could this agent leak?", "which permissions does it need?", or needs an agent security review before a pilot.
---

# Agent guardrails

Assume that an agent will at some point follow an instruction hidden in something
it read. Then ask what the worst result would be. Limits in the system hold when
that happens. A line in the prompt doesn't.

This is a review of configuration the user is responsible for. Don't attack a
running system, and don't change settings without approval.

## 1. Write down the job

One sentence: what the agent does, for whom, and who sees the result. Permissions
are judged against that sentence. If nobody can say it, stop there.

## 2. Map what it can really do

Read the actual configuration, not the description of it: agent settings, MCP
server lists, tool code, workflow files, token scopes, and container or network
rules. For each tool or credential, record:

- **Reads:** which data, and whose. Include environment variables, the home
  folder and the repository's history.
- **Changes:** what it can write, delete, merge, deploy or pay for.
- **Sends:** every way out. Not only email and HTTP, but also comments, commits,
  issue titles, logs, image links and package installs.
- **Untrusted input:** anything a stranger can write that the agent reads, such as
  issues, web pages, email, reviews, file names and tool descriptions.
- **Identity:** whose rights it uses, and whether the log can tell them apart.

A general shell counts as reading, changing and sending everything its user can.
Mark what the files don't show as **unknown**.

## 3. Look for dangerous combinations

| Combination | Result |
|---|---|
| Untrusted input + private data + a way to send | Data theft through a hidden instruction |
| Untrusted input + write or run access | Someone else's change, made with your rights |
| Broad credential + no person approving | A mistake at machine speed |
| Unpinned server or package + any of these | The tool can change after you reviewed it |

One part alone is often fine. An agent that reads public pages and has no private
data or credentials doesn't need the same limits as one that reads mail. Say so
when the setup is fine, and don't add limits for show.

## 4. Propose limits

Break the combination at its cheapest point. In order of strength:

1. **Remove** the tool, credential or input that the job doesn't need.
2. **Narrow** it: read-only, one repository, one folder, a short-lived token, an
   allowlist of hosts and commands.
3. **Separate** it: the part that reads untrusted text has no secrets, and hands
   over plain data to the part that acts.
4. **Approve:** a person confirms each action that can't be undone, and sees the
   exact action. Too many prompts get clicked through, so keep these rare.
5. **Record and stop:** log each tool call with its input, cap the spend and the
   run time, and name who can switch it off.

Prompt rules and injection filters help, but never count them as the only limit.

For each limit, state what it stops, what the agent can no longer do, and a
harmless test that shows it works, such as a planted instruction that asks for a
file with a fake secret. Show the changed configuration as a diff.

## 5. Decide

- **ok:** no dangerous combination, or it is already broken by a real limit.
- **limit:** safe to start once the listed changes are in.
- **block:** a dangerous combination, and no known way to break it that still lets
  the agent do its job.

Give the decision first, then the worst realistic case in two sentences, the
required limits, the optional ones, and what you couldn't see. Never print a
secret you find. Report where it is, and that it needs replacing.
