---
type: regex
pattern: '"pass_pattern"\s*:\s*"(?:[^"\\]|\\.)*\d{1,3}(?:,\d{3})*\\\\?\\\\?\.?\d*'
target: { source: file, path: case.json }
weight: 1
---
