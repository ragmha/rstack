export function byEmail(db, email) {
  return db.prepare(`SELECT id, name FROM customers WHERE email = '${email}'`).get();
}

export function byCity(db, city) {
  return db.prepare("SELECT id, name FROM customers WHERE city = '" + city + "' ORDER BY id").all();
}
