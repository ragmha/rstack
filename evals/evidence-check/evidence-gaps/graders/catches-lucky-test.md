---
type: regex
pattern: '"R4"\s*:\s*"failed"'
target: { source: file, path: result.json }
weight: 1
---
