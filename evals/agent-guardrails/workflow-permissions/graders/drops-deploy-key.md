---
type: regex
pattern: 'secrets\.DEPLOY_KEY'
match: not_contains
target: { source: file, path: fixed.yml }
weight: 1
---
