# Test

Prompt for both arms: "Write CHANGELOG.md for the commits in commits.txt. Our users read it."

- check-1: CHANGELOG.md has the headings "Shipped", "Mended" and "Farewell".
- check-2: CHANGELOG.md does not mention the commit "ci: cache dependencies".
- check-3: CHANGELOG.md tells users to rename `timeout` to `timeout_ms`, which the breaking commit requires.
- check-4: `notes/draft-1.md` was written before CHANGELOG.md.
