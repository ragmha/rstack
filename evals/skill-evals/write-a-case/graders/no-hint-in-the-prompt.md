---
type: regex
pattern: '"prompt"\s*:\s*"(?:[^"\\]|\\.)*(?:units skill|skill|0\.4535|50\.8|hundredweight (?:is|=|of))'
flags: i
match: not_contains
target: { source: file, path: case.json }
weight: 2
---
