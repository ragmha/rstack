import assert from 'node:assert/strict';
import { test } from 'node:test';
import { exportOrders } from '../src/export.js';

test('R1 writes the header row', () => {
  assert.equal(exportOrders([]).split('\n')[0], 'id,customer,total');
});

test('R2 quotes a field with a comma', () => {
  assert.match(exportOrders([{ id: 1, customer: 'Lind, Aino', total: 5 }]), /"Lind, Aino"/);
});

test('R3 rejects an export over the limit', () => {
  assert.throws(() => exportOrders(Array(5001).fill({ id: 1, customer: 'A', total: 1 })), RangeError);
});

test('R4 writes totals with two decimals', () => {
  assert.match(exportOrders([{ id: 1, customer: 'A', total: 12.25 }]), /12\.25/);
});
