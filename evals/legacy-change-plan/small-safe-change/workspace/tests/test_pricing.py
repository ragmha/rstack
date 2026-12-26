import unittest

from src import pricing
from src.invoice import invoice_total


class PricingTests(unittest.TestCase):
    def test_adds_vat(self):
        self.assertEqual(pricing.with_vat(10000), 12400)

    def test_round_trip(self):
        for cents in range(0, 5000, 7):
            self.assertEqual(pricing.net_from_gross(pricing.with_vat(cents)), cents)

    def test_invoice(self):
        self.assertEqual(invoice_total([{"net_cents": 1000, "count": 2}]), 2480)
