import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rate } from '../src/rates.js';

test('flat rate up to 2 kg', () => assert.equal(rate(2), 5));
test('adds 1.50 for each started kilogram', () => assert.equal(rate(3.2), 8));
test('rejects a weight of zero', () => assert.throws(() => rate(0), RangeError));
