# Agent guide

- Test: `pytest -m "not staging"`
- Never run `tests/test_sync.py` without a person's approval. It locks the shared staging server.
- Never edit a file in `migrations/`. Add a new one. They run as soon as they reach main.
- Supplier prices are thousandths of a euro. Divide by 1000, not 100.
