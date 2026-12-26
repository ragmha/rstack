from datetime import timedelta

WINDOW = timedelta(days=30)


def refundable(order, now):
    """Orders can be refunded for 30 days, but gift cards never."""
    return order["kind"] != "gift_card" and now - order["paid_at"] <= WINDOW


def refund_amount(order):
    """Shipping is not refunded."""
    return order["total"] - order["shipping"]
