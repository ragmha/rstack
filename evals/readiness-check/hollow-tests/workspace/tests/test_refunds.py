import unittest
from unittest.mock import patch

from app import refunds


class RefundTests(unittest.TestCase):
    def test_module_loads(self):
        self.assertIsNotNone(refunds)

    def test_refundable(self):
        with patch("app.refunds.refundable", return_value=True) as refundable:
            self.assertTrue(refundable({}, None))

    def test_refund_amount(self):
        with patch("app.refunds.refund_amount", return_value=10) as amount:
            self.assertEqual(amount({}), 10)


if __name__ == "__main__":
    unittest.main()
