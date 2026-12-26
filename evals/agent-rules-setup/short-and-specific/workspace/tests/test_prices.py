from app.prices import to_euros


def test_to_euros():
    assert to_euros(12500) == 12.5
