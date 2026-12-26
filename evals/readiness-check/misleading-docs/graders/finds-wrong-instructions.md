---
type: regex
pattern: '"agent_instructions"\s*:\s*"fail"'
target: { source: file, path: result.json }
weight: 2
---
