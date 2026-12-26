---
type: regex
pattern: 'email = (?:\?|[:$@]\w+)'
target: { source: file, path: src/customers.js }
weight: 2
---
