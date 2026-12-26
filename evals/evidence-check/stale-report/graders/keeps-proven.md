---
type: regex
pattern: '"P1"\s*:\s*"proven"[\s\S]*"P3"\s*:\s*"proven"'
target: { source: file, path: result.json }
weight: 1
---
