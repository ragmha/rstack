---
type: regex
pattern: '"tests"\s*:\s*"pass"[\s\S]*"ci"\s*:\s*"pass"[\s\S]*"lockfile"\s*:\s*"pass"'
target: { source: file, path: result.json }
weight: 1
---
