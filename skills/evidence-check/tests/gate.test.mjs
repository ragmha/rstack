import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { check } from '../scripts/gate.mjs';

const script = fileURLToPath(new URL('../scripts/gate.mjs', import.meta.url));
const command = { kind: 'command', command: 'npm test', exit: 0, observed: 'asserts the header' };
const record = (overrides = {}) => ({
  commit: 'abc',
  requirements: [{ id: 'R1', text: 'Has a header', status: 'proven', evidence: [command], ...overrides }],
});

test('passes when every requirement has complete evidence', () => {
  assert.deepEqual(check(record(), { head: 'abc' }), []);
});

test('blocks unproven and failed requirements', () => {
  assert.deepEqual(check(record({ status: 'unproven' })), ['R1: unproven']);
  assert.deepEqual(check(record({ status: 'failed' })), ['R1: failed']);
});

test('blocks a proven requirement without evidence', () => {
  assert.deepEqual(check(record({ evidence: [] })), ['R1: marked proven without evidence']);
});

test('blocks evidence from another commit', () => {
  assert.match(check(record(), { head: 'def' })[0], /evidence is for abc/);
});

test('blocks incomplete evidence, unknown kinds and duplicate ids', () => {
  assert.match(check(record({ evidence: [{ ...command, observed: '' }] }))[0], /what was observed/);
  assert.match(check(record({ evidence: [{ ...command, exit: undefined }] }))[0], /exit code/);
  assert.match(check(record({ evidence: [{ kind: 'vibes' }] }))[0], /evidence kind/);
  assert.match(check(record({ evidence: [{ kind: 'toString' }] }))[0], /evidence kind/);
  const twice = record();
  twice.requirements.push(twice.requirements[0]);
  assert.deepEqual(check(twice), ['R1: duplicate id']);
});

test('blocks an empty record', () => {
  assert.deepEqual(check({ commit: 'abc', requirements: [] }), ['no requirements listed']);
  assert.deepEqual(check(null), ['no requirements listed']);
});

test('rerun compares exit codes', () => {
  assert.deepEqual(check(record(), { rerun: () => 0 }), []);
  assert.match(check(record(), { rerun: () => 1 })[0], /exited 1, recorded 0/);
});

test('the command line reports each outcome through its exit code', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gate-'));
  const run = (content, ...args) => {
    writeFileSync(join(dir, 'evidence.json'), content);
    return spawnSync(process.execPath, [script, 'evidence.json', ...args], { cwd: dir, encoding: 'utf8' });
  };
  assert.equal(run(JSON.stringify(record())).status, 0);
  assert.equal(run(JSON.stringify(record({ status: 'unproven' }))).status, 1);
  assert.equal(run('not json').status, 2);
  assert.equal(run('{}', '--nope').status, 2);
  const failing = record({ evidence: [{ ...command, command: 'exit 3' }] });
  assert.match(run(JSON.stringify(failing), '--rerun').stdout, /exited 3, recorded 0/);
});

test('runs through a symlinked install', () => {
  const dir = mkdtempSync(join(tmpdir(), 'gate-'));
  symlinkSync(fileURLToPath(new URL('..', import.meta.url)), join(dir, 'skill'));
  const result = spawnSync(process.execPath, [join(dir, 'skill/scripts/gate.mjs'), 'missing.json'], { encoding: 'utf8' });
  assert.equal(result.status, 2);
});
