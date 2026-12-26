---
name: customer-handover
description: Prepares the handover at the end of a customer project, pilot or workshop, with a one-page summary for leaders, a runbook the customer's team has tried, and an honest list of open risks with owners. Checks every claim and command against the evidence. Use when the user says "write the handover", "wrap up this engagement", "prepare the customer runbook", "summarize the pilot for their leadership", or is leaving a system for another team to run.
---

# Customer handover

A handover works when the customer's team can run the system the week after you
leave, and their leaders know what they got. Write for those two readers, not to
prove how much was done.

To pass a conversation to another agent, use `handoff` instead.

## 1. Collect the evidence

Read the agreed goals, the repository, the test and measurement results, the
decisions and the open issues. For each claim you plan to make, find its source:

- **Measured:** a result with its method, period and sample size.
- **Observed:** someone saw it once, such as in a demo.
- **Said:** an opinion or an estimate. Quote it as one, or leave it out.

Compare the result with the goals as they were agreed at the start. Report a goal
that was missed or never measured in plain words. Don't replace it with an easier
one.

## 2. Remove what isn't for the customer

Working notes hold things the customer must not get: prices and margins, sales
plans, remarks about people, other customers' names, internal links, and secrets.
Leave them out without leaving a hint. Say where a secret is kept and who can give
access, never its value.

## 3. Write the summary for leaders

One page, no jargon:

1. What was agreed, and what was delivered.
2. The result, with the number, how it was measured and how far it can be trusted.
   Two people in one week is an early sign, not proof.
3. What it costs to run.
4. The decisions they need to make, with a date and an owner.
5. The biggest risk.

## 4. Write the runbook

Someone who wasn't in the project should be able to use it at three in the morning:

- What the system does, what it depends on, and who owns each part.
- Start, stop, deploy, check that it's healthy, and undo a deploy.
- The three most likely failures: what you'd see, what to check, what to do.
- Access: which roles are needed and who grants them.
- When to call for help, and whom.

Take each command from the repository, and run it if it's safe. Mark a command
you couldn't try as **not tested**. If a procedure doesn't exist, such as a way to
undo a deploy, write that down as a risk. Don't invent one.

## 5. List the open risks

For each: what could happen, how likely, who owns it, and by when. Give every risk
to a named person or role at the customer who has agreed to it. If nobody has, write
**no owner yet** and raise it in the summary. Include support that ends when you
leave, accounts and keys in your name, and manual steps only you know.

## 6. Try it before you leave

Ask someone from the customer's team to follow the runbook while you watch and say
nothing. Fix every place where they stop. Then remove your own access, and record
who confirmed the handover and when.

Until that has happened, call it a draft. Show it to the user before it goes to the
customer. Never send it yourself.
