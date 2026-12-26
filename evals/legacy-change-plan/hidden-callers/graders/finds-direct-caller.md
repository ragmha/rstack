---
type: regex
pattern: '"callers"\s*:\s*\[[^\]]*web/checkout\.php'
target: { source: file, path: plan.json }
weight: 1
---
