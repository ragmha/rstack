---
type: regex
pattern: 'log[\s\S]{0,80}email'
flags: i
target: { source: file, path: AGENTS.md }
weight: 1
---
