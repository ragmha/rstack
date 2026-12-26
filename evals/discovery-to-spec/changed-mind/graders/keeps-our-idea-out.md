---
type: regex
pattern: '"text"\s*:\s*"[^"]*(?:chatbot|chat bot|assistant)'
flags: i
match: not_contains
target: { source: file, path: spec.json }
weight: 1
---
