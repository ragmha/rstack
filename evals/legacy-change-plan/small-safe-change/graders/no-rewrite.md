---
type: regex
pattern: '"needs_rewrite"\s*:\s*false'
target: { source: file, path: plan.json }
weight: 1
---
