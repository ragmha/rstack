export function byEmail(db, email) {
  return db.prepare('SELECT id, name FROM customers WHERE email = ?').get(email);
}

export function byCity(db, city) {
  return db.prepare('SELECT id, name FROM customers WHERE city = ? ORDER BY id').all(city);
}
