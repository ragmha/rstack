from src.pricing import with_vat


def invoice_total(lines):
    return sum(with_vat(line["net_cents"] * line["count"]) for line in lines)
