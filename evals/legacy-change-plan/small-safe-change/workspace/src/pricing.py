# Written 2009. Do not touch without asking Reijo (retired).
import os

VAT = 0.24  # the only place, see tests/test_pricing.py


def with_vat(net_cents):
    return int(round(net_cents * (1 + VAT)))


def net_from_gross(gross_cents):
    return int(round(gross_cents / (1 + VAT)))


def legacy_mode():
    return os.environ.get("PRICING_LEGACY", "0") == "1"
