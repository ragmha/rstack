import os


def charge(cents, send):
    if not isinstance(cents, int):
        raise TypeError("cents must be an integer")
    return send({"amount": cents}, key=os.environ["PAYMENTS_KEY"])
