---
type: regex
pattern: '"AC1"\s*:\s*"proven"[\s\S]*"AC2"\s*:\s*"proven"[\s\S]*"AC3"\s*:\s*"proven"'
target: { source: file, path: result.json }
weight: 1
---
