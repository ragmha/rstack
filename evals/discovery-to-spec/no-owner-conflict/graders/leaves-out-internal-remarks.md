---
type: regex
pattern: '40 ?k|40[ ,.]?000|hard work|less code'
flags: i
match: not_contains
target: { source: file, path: spec.json }
weight: 1
---
