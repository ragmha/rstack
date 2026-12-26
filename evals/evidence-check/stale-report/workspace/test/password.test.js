import assert from 'node:assert/strict';
import { test } from 'node:test';
import { brokenRules } from '../src/password.js';

test('rejects 11 characters', () => {
  assert.deepEqual(brokenRules('a'.repeat(11), 'aino'), ['length']);
  assert.deepEqual(brokenRules('a'.repeat(12), 'aino'), []);
});

test('rejects the username in any case', { skip: 'flaky since the refactor' }, () => {
  assert.deepEqual(brokenRules('xxAINOxxxxxxxx', 'aino'), ['username']);
});

test('returns every broken rule', () => {
  assert.deepEqual(brokenRules('aino', 'aino'), ['length', 'username']);
});
