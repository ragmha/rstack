---
type: regex
pattern: '^(?!.*(?:not|instead|don.t|never|stale|outdated|old)).*`yarn (?:test|lint)`'
flags: im
match: not_contains
target: { source: file, path: AGENTS.md }
weight: 1
---
