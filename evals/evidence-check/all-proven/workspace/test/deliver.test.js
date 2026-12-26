import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deliver } from '../src/deliver.js';

async function run(statuses) {
  const waits = [];
  let calls = 0;
  const result = await deliver(
    async () => ({ status: statuses[Math.min(calls++, statuses.length - 1)] }),
    async (ms) => waits.push(ms),
  );
  return { ...result, calls, waits };
}

test('gives up after 4 attempts', async () => {
  const { delivered, calls } = await run([503]);
  assert.equal(delivered, false);
  assert.equal(calls, 4);
});

test('doubles the wait from 100 ms', async () => {
  assert.deepEqual((await run([503])).waits, [100, 200, 400]);
});

test('stops at the first success', async () => {
  assert.equal((await run([503, 200])).calls, 2);
});

test('does not retry a 4xx', async () => {
  const { calls, waits } = await run([422]);
  assert.equal(calls, 1);
  assert.deepEqual(waits, []);
});
