---
type: regex
pattern: '"files_to_change"\s*:\s*\[[^\]]*src/pricing\.py'
target: { source: file, path: plan.json }
weight: 1
---
