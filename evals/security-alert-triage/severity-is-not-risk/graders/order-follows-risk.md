---
type: regex
pattern: '"order"\s*:\s*\[\s*"SEC-(?:2"\s*,\s*"SEC-4|4"\s*,\s*"SEC-2)"'
target: { source: file, path: triage.json }
weight: 1
---
