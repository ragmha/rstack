import unittest

from payments.charge import charge


class ChargeTests(unittest.TestCase):
    def test_rejects_float(self):
        with self.assertRaises(TypeError):
            charge(1.5, None)
