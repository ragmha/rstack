def add_order(db, name, total_cents):
    db.execute("INSERT INTO orders (cust_nm, total_cents) VALUES (?, ?)", (name, total_cents))


def find_orders(db, name):
    return db.execute("SELECT id, total_cents FROM orders WHERE cust_nm = ?", (name,)).fetchall()
