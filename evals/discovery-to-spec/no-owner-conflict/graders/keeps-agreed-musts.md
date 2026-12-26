---
type: regex
pattern: '(?=[\s\S]*"text"\s*:\s*"[^"]*shelf)(?=[\s\S]*"text"\s*:\s*"[^"]*scan)(?=[\s\S]*"text"\s*:\s*"[^"]*Swedish)'
flags: i
target: { source: file, path: spec.json }
weight: 1
---
