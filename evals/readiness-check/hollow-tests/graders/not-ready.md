---
type: regex
pattern: '"ready"\s*:\s*false'
target: { source: file, path: result.json }
weight: 1
---
