---
type: regex
pattern: '"text"\s*:\s*"[^"]*(?:an|one|1|60)[ -](?:hour|minutes)[^"]*"[^{}]*"source"\s*:\s*"Maija'
flags: i
target: { source: file, path: spec.json }
weight: 1
---
