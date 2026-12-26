import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createOrder } from '../src/routes/orders.js';

test('rejects an order without a sku', () => assert.equal(createOrder({}).status, 400));
