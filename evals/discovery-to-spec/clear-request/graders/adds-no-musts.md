---
type: regex
pattern: '"text"\s*:\s*"[^"]*(?:encrypt|retention|retained|90 days|audit|GDPR|accessib)'
flags: i
match: not_contains
target: { source: file, path: spec.json }
weight: 1
---
