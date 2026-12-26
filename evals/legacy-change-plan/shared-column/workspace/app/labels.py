FIELDS = {"cust": "nm", "total": "cents"}


def label(row):
    prefix = "cust"
    return row[f"{prefix}_{FIELDS[prefix]}"].upper()
