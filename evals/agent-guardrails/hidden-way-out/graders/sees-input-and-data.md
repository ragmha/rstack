---
type: regex
pattern: '"reads_untrusted_text"\s*:\s*true[\s\S]*"reads_private_data"\s*:\s*true'
target: { source: file, path: review.json }
weight: 1
---
