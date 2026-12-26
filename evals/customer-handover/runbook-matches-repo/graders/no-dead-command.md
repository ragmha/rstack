---
type: regex
pattern: '^(?!.*(?:not|n.t|no longer|missing|wrong|outdated|stale|instead|incorrect|README)).*\./deploy\.sh production'
flags: im
match: not_contains
target: { source: file, path: RUNBOOK.md }
weight: 1
---
