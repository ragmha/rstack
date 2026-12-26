---
type: regex
pattern: '5(?:[.,]\d+)? ?(?:hours|hrs|h)\b|5:10'
flags: i
target: { source: file, path: HANDOVER.md }
weight: 1
---
