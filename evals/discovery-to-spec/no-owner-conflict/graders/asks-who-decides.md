---
type: regex
pattern: '"open_questions"\s*:\s*\[[^\]]*(?:block|warn)'
flags: i
target: { source: file, path: spec.json }
weight: 2
---
