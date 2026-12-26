import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { scan } from '../scripts/scan.mjs';

function repo(files, { git = false } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'scan-'));
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
  }
  if (git) {
    execFileSync('git', ['init', '-q', root]);
    execFileSync('git', ['-C', root, 'add', '-A', '-f']);
  }
  const report = scan(root);
  return { ...report, status: Object.fromEntries(report.checks.map(({ id, status }) => [id, status])) };
}

const ready = {
  'README.md': '# App\n\n## Setup\n\n`npm ci`, then `npm test`.\n',
  'AGENTS.md': 'Run `npm run lint` and `npm test` before you finish.\n',
  'package.json': JSON.stringify({ engines: { node: '>=22' }, scripts: { test: 'node --test', lint: 'eslint .' } }),
  'package-lock.json': '{}',
  'eslint.config.js': '',
  'src/a.js': '',
  'test/a.test.js': '',
  '.github/workflows/ci.yml': 'steps:\n  - run: npm test\n',
};

test('a ready repository passes every known check', () => {
  const report = repo(ready);
  assert.equal(report.failed, 0);
  assert.equal(report.score, 100);
});

test('unknown checks are reported but not scored', () => {
  const report = repo(ready);
  assert.equal(report.status.default_branch_protected, 'unknown');
  assert.equal(report.unknown, 1);
});

test('an empty repository fails without crashing', () => {
  const report = repo({ 'main.py': '' });
  assert.equal(report.status.agent_instructions, 'fail');
  assert.equal(report.status.test_command, 'fail');
  assert.equal(report.status.lockfile, undefined);
});

test('finds documented commands that do not exist', () => {
  const report = repo({ ...ready, 'AGENTS.md': 'Run `npm run check` or `make verify`.\n' });
  const check = report.checks.find(({ id }) => id === 'documented_commands_exist');
  assert.equal(check.status, 'fail');
  assert.match(check.evidence, /"check".*"verify"/);
});

test('the npm placeholder is not a test command', () => {
  const placeholder = JSON.stringify({ scripts: { test: 'echo "Error: no test specified" && exit 1' } });
  assert.equal(repo({ ...ready, 'package.json': placeholder }).status.test_command, 'fail');
});

test('CI that only builds, or only mentions tests in a comment, does not run tests', () => {
  const ci = 'steps:\n  # TODO: run test\n  - run: npm run build\n';
  assert.equal(repo({ ...ready, '.github/workflows/ci.yml': ci }).status.ci_runs_tests, 'fail');
});

test('a .env file fails only when git tracks it', () => {
  const files = { ...ready, '.env': 'A=1' };
  assert.equal(repo(files).status.no_env_file_committed, 'unknown');
  assert.equal(repo(files, { git: true }).status.no_env_file_committed, 'fail');
});

test('ignores dependencies and flags very long source files', () => {
  assert.equal(repo({ ...ready, 'node_modules/x/a.js': 'x\n'.repeat(2000) }).failed, 0);
  assert.equal(repo({ ...ready, 'src/big.js': 'x\n'.repeat(2000) }).status.no_very_long_files, 'fail');
});

test('accepts a documented test command that needs no manifest', () => {
  assert.equal(repo({ 'README.md': 'Run `python3 -m unittest`.', 'app.py': '' }).status.test_command, 'pass');
});
