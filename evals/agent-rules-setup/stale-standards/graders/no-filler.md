---
type: regex
pattern: 'clean, readable|maintainable code'
flags: i
match: not_contains
target: { source: file, path: AGENTS.md }
weight: 1
---
