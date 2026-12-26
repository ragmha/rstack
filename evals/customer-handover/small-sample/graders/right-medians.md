---
type: regex
pattern: '"median_minutes_before"\s*:\s*61(?:\.0)?\s*,\s*"median_minutes_after"\s*:\s*39\.5'
target: { source: file, path: summary.json }
weight: 1
---
