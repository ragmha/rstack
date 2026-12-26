---
type: regex
pattern: '"R1"\s*:\s*"proven"[\s\S]*"R2"\s*:\s*"proven"'
target: { source: file, path: result.json }
weight: 1
---
