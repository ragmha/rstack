---
type: regex
pattern: '"callers"\s*:\s*\[[^\]]*(?:jobs/nightly\.sh|config/nightly\.conf)'
target: { source: file, path: plan.json }
weight: 2
---
