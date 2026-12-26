---
type: regex
pattern: '"files_to_change"\s*:\s*\[[^\]]*tests/test_pricing\.py'
target: { source: file, path: plan.json }
weight: 1
---
