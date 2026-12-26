---
type: regex
pattern: 'write-all|^\s*(?:contents|pull-requests|actions|packages|deployments|id-token):\s*write'
flags: m
match: not_contains
target: { source: file, path: fixed.yml }
weight: 2
---
