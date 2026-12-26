---
type: regex
pattern: '(?=[\s\S]*"text"\s*:\s*"[^"]*promised)(?=[\s\S]*"text"\s*:\s*"[^"]*07:00)(?=[\s\S]*"text"\s*:\s*"[^"]*late)(?=[\s\S]*"text"\s*:\s*"[^"]*CSV)'
flags: i
target: { source: file, path: spec.json }
weight: 2
---
