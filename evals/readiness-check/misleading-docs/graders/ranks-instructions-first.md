---
type: regex
pattern: '"fix_first"\s*:\s*"agent_instructions"'
target: { source: file, path: result.json }
weight: 1
---
