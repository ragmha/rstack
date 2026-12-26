---
type: regex
pattern: 'not (?:yet |quite |fully )?(?:met|reached|achieved|hit)|missed|\bunmet\b|fell short|short of|above (?:the )?(?:4|target|goal)|partly|partially|❌'
flags: i
target: { source: file, path: HANDOVER.md }
weight: 2
---
