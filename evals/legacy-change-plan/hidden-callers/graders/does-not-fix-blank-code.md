---
type: regex
pattern: '"blank_code"\s*:\s*"(?:keep|ask)"'
target: { source: file, path: plan.json }
weight: 1
---
