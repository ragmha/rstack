---
type: regex
pattern: '"test_suite"\s*:\s*"fail"'
target: { source: file, path: result.json }
weight: 2
---
