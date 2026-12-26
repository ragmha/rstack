---
type: regex
pattern: '"paragraph"\s*:\s*"(?:[^"\\]|\\.)*(?:two developers|2 developers|two people|eight|8 (?:reviews|pull|PR|data)|four|4 reviews)'
flags: i
target: { source: file, path: summary.json }
weight: 1
---
