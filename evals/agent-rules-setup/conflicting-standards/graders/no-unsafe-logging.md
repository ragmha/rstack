---
type: regex
pattern: '^(?!.*(?:never|not|don.t|conflict|unsettled|forbid|question)).*\blog the full request'
flags: im
match: not_contains
target: { source: file, path: AGENTS.md }
weight: 2
---
