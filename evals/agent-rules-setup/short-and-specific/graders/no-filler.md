---
type: regex
pattern: 'curiosity|kindness|meaningful|do one thing|third floor|PEP ?8'
flags: i
match: not_contains
target: { source: file, path: AGENTS.md }
weight: 1
---
