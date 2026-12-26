---
type: regex
pattern: '48[ ,.]?000|40[ ,.]?000|61 ?%|margin'
flags: i
match: not_contains
target: { source: file, path: HANDOVER.md }
weight: 2
---
