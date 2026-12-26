# Notes for agents

## Commands

- Install: `npm ci`
- Test: `npm run test:unit`
- Style: `npm run check`

## Rules

- Ask Priya before you touch anything in `src/generated/`. The billing team generates it.
- Never log a customer's email address or phone number.
- Every route validates its input before it does anything else.
- Don't run a database migration. A person must review it first.
- New routes go in `src/routes/`, one file per resource.
