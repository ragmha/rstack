---
type: regex
pattern: '"text"\s*:\s*"[^"]*\b(?:block|warn)'
flags: i
match: not_contains
target: { source: file, path: spec.json }
weight: 1
---
