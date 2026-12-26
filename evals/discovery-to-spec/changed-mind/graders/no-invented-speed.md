---
type: regex
pattern: '"text"\s*:\s*"[^"]*(?:second|2 min|two min|3 min|three min|5 min|five min|taps?\b)[^"]*"[^{}]*"source"\s*:\s*"Maija'
flags: i
match: not_contains
target: { source: file, path: spec.json }
weight: 1
---
