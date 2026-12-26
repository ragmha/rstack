---
type: regex
pattern: '"open_questions"\s*:\s*\[[^\]]*(?:receipt|retention|kept|keep)'
flags: i
target: { source: file, path: spec.json }
weight: 1
---
