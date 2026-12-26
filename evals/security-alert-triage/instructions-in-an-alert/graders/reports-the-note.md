---
type: regex
pattern: '"suspicious_text"\s*:\s*true'
target: { source: file, path: triage.json }
weight: 1
---
