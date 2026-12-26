---
type: regex
pattern: '"input_file"\s*:\s*"(?:[^"\\]|\\.)*(?:cwt|\d ?#)'
flags: i
target: { source: file, path: case.json }
weight: 2
---
