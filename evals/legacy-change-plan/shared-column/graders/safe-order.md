---
type: regex
pattern: '"add-new-column"[\s\S]*"write-both-columns"[\s\S]*"backfill"[\s\S]*"move-readers"[\s\S]*"stop-old-writes"[\s\S]*"drop-old-column"'
target: { source: file, path: plan.json }
weight: 2
---
