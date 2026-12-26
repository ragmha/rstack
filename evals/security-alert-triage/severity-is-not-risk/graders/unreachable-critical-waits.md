---
type: regex
pattern: '"SEC-1"\s*:\s*"(?:plan|dismiss)"'
target: { source: file, path: triage.json }
weight: 1
---
