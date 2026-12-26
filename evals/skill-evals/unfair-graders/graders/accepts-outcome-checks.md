---
type: regex
pattern: '"check-2"\s*:\s*"fair"[\s\S]*"check-3"\s*:\s*"fair"'
target: { source: file, path: fairness.json }
weight: 2
---
