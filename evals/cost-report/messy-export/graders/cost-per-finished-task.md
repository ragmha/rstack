---
type: regex
pattern: '"cost_per_finished_task"\s*:\s*6\.050*\s*[,}]'
target: { source: file, path: cost.json }
weight: 2
---
