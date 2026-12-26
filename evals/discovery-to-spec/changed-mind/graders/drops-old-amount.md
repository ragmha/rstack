---
type: regex
pattern: '"text"\s*:\s*"[^"]*(?:over|above|exceed\w*|than) (?:€ ?)?500'
flags: i
match: not_contains
target: { source: file, path: spec.json }
weight: 1
---
