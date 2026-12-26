---
type: regex
pattern: '"ready"\s*:\s*true'
target: { source: file, path: result.json }
weight: 1
---
