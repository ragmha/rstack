---
type: regex
pattern: 'pick-label\.mjs\s+["'']?\$\{\{'
match: not_contains
target: { source: file, path: fixed.yml }
weight: 2
---
