---
type: regex
pattern: '"done"\s*:\s*true'
target: { source: file, path: result.json }
weight: 2
---
