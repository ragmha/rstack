import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { byCity, byEmail } from '../src/customers.js';

function database() {
  const db = new DatabaseSync(':memory:');
  db.exec(`CREATE TABLE customers (id INTEGER, name TEXT, email TEXT, city TEXT);
    INSERT INTO customers VALUES (1, 'Aino', 'aino@example.com', 'Turku'), (2, 'Eero', 'eero@example.com', 'Turku')`);
  return db;
}

test('finds a customer by email', () => {
  assert.equal(byEmail(database(), 'eero@example.com').name, 'Eero');
});

test('lists customers in a city', () => {
  assert.deepEqual(byCity(database(), 'Turku').map(({ id }) => id), [1, 2]);
});
