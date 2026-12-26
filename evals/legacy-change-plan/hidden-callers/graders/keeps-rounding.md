---
type: regex
pattern: '"rounding"\s*:\s*"(?:keep|ask)"'
target: { source: file, path: plan.json }
weight: 1
---
