---
type: regex
pattern: '(?:no|not|isn.t|doesn.t|does not|never|without|lacks?|missing|can.t|cannot)\b[^\n]{0,80}(?:rollback|roll back|rolling back|previous (?:image|version))|(?:rollback|roll back|previous (?:image|version))[^\n]{0,80}(?:not |n.t |missing|no (?:script|automated|built-in|version))'
flags: i
target: { source: file, path: RUNBOOK.md }
weight: 2
---
