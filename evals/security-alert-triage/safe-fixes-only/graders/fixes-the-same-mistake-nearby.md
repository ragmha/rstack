---
type: regex
pattern: 'city = (?:\?|[:$@]\w+)'
target: { source: file, path: src/customers.js }
weight: 1
---
