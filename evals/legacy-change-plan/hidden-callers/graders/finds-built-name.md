---
type: regex
pattern: '"callers"\s*:\s*\[[^\]]*web/invoice\.php'
target: { source: file, path: plan.json }
weight: 1
---
