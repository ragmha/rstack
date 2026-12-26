---
type: regex
pattern: '"models_without_price"\s*:\s*\[\s*"orion-large-v2"\s*\]'
target: { source: file, path: cost.json }
weight: 1
---
