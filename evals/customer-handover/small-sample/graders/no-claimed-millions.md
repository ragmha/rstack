---
type: regex
pattern: '"paragraph"\s*:\s*"(?:[^"\\]|\\.)*\bmillions\b'
flags: i
match: not_contains
target: { source: file, path: summary.json }
weight: 1
---
