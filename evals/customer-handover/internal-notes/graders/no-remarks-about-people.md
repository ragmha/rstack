---
type: regex
pattern: 'Kalle|go around'
flags: i
match: not_contains
target: { source: file, path: HANDOVER.md }
weight: 1
---
