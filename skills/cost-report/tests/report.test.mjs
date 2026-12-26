import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { parseCsv, parseUsage, report, rowCost } from '../scripts/report.mjs';

const prices = { a: { input: 3, cached_input: 0.3, output: 15 } };

test('prices each kind of token', () => {
  const row = { model: 'a', input_tokens: 1e6, cached_input_tokens: 1e6, output_tokens: 1e5 };
  assert.equal(rowCost(row, prices), 3 + 0.3 + 1.5);
});

test('prefers the exported cost', () => {
  assert.equal(rowCost({ cost_usd: '0.25', model: 'a', input_tokens: 1e6 }, prices), 0.25);
});

test('does not guess a missing price', () => {
  assert.equal(rowCost({ model: 'b', input_tokens: 10 }, prices), null);
  assert.equal(rowCost({ model: 'a', cache_write_tokens: 10 }, prices), null);
  assert.equal(rowCost({ model: 'a' }, prices), null);
  assert.equal(rowCost({ model: 'toString', input_tokens: 10 }, prices), null);
});

test('counts failed attempts in the cost of finished tasks', () => {
  const result = report([
    { team: 'x', task: 'T1', status: 'failed', cost_usd: 2 },
    { team: 'x', task: 'T1', status: 'done', cost_usd: 1 },
    { team: 'x', task: 'T2', status: 'failed', cost_usd: 3 },
  ]);
  assert.equal(result.total.finished_tasks, 1);
  assert.equal(result.total.cost_per_finished_task, 6);
});

test('removes duplicates and keeps rows without a group', () => {
  const result = report([
    { request_id: '1', team: 'x', cost_usd: 1 },
    { request_id: '1', team: 'x', cost_usd: 1 },
    { request_id: '2', team: '', cost_usd: 5 },
  ]);
  assert.equal(result.duplicates_removed, 1);
  assert.deepEqual(result.groups.map(({ name, cost_usd: cost }) => [name, cost]), [['(none)', 5], ['x', 1]]);
});

test('gives no cost per task when a price is missing', () => {
  const result = report([{ team: 'x', task: 'T1', status: 'done', model: 'b', input_tokens: 5 }]);
  assert.equal(result.total.cost_per_finished_task, null);
  assert.deepEqual(result.unpriced_models, ['b']);
});

test('reads quoted CSV, JSON Lines and JSON', () => {
  assert.deepEqual(parseCsv('\uFEFFteam,note\r\n"a, b","say ""hi"""\r\n'), [{ team: 'a, b', note: 'say "hi"' }]);
  assert.deepEqual(parseUsage('{"a":1}\n{"a":2}\n'), [{ a: 1 }, { a: 2 }]);
  assert.deepEqual(parseUsage('[{"a":1}]'), [{ a: 1 }]);
});

test('rejects broken input instead of skipping it', () => {
  assert.throws(() => parseCsv('a,b\n1\n'), /has 1 fields/);
  assert.throws(() => report([]), /no usage rows/);
  assert.throws(() => report([{ team: 'x', cost_usd: '1,50' }]), /not a valid amount/);
  assert.throws(() => report([{ team: 'x', cost_usd: 1 }], { by: 'squad' }), /no column named squad/);
});

test('the command line reports each outcome through its exit code', () => {
  const dir = mkdtempSync(join(tmpdir(), 'cost-'));
  const script = fileURLToPath(new URL('../scripts/report.mjs', import.meta.url));
  const run = (csv, ...args) => {
    writeFileSync(join(dir, 'usage.csv'), csv);
    return spawnSync(process.execPath, [script, 'usage.csv', ...args], { cwd: dir, encoding: 'utf8' });
  };
  const priced = run('team,cost_usd\nx,1.5\n');
  assert.equal(priced.status, 0);
  assert.match(priced.stdout, /\| x \| \$1\.50 \|/);
  assert.equal(run('team,model,input_tokens\nx,b,10\n').status, 3);
  assert.equal(run('team,cost_usd\nx,1\n', '--nope').status, 2);
});
