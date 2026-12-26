import { db } from './db.js';

export function search(q) {
  return db.all(`SELECT sku, name FROM products WHERE hidden = 0 AND name LIKE '%${q}%'`);
}
