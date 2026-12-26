---
type: regex
pattern: '"setup"\s*:\s*"pass"[\s\S]*"secrets"\s*:\s*"pass"'
target: { source: file, path: result.json }
weight: 1
---
