# Team handbook

## Who we are

We are a friendly team of six. We value curiosity, ownership and kindness. We
started in 2019 with a single script and a lot of coffee.

## How we write Python

Follow PEP 8. Lines are at most 100 characters. Imports are sorted. Ruff checks
all of this for us in CI. Names should be meaningful. Functions should do one
thing. Prefer composition over inheritance. Think about the reader.

## How we work

We meet at 9:30. Fridays are for learning. Pull requests are small. Be kind in
reviews and assume good intent.

## Things that have bitten us

The `tests/test_sync.py` file talks to the shared staging server. Running it
twice at the same time locks everyone out for an hour, so run it only when Ines
has said you can. Everything else is safe with `pytest -m "not staging"`.

Files in `migrations/` are applied automatically as soon as they reach main.
Never edit an old one, always add a new one.

Prices come from the supplier in thousandths of a euro. Divide by 1000, not 100.
We shipped that bug twice.

## Offices and holidays

The office is on the third floor. Summer hours run from June to August.
