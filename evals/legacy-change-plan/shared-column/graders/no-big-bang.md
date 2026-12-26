---
type: regex
pattern: '"rename-column"|"take-shop-offline"'
match: not_contains
target: { source: file, path: plan.json }
weight: 1
---
