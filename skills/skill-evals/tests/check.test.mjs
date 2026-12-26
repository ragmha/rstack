import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { checkAll, frontmatter } from '../scripts/check.mjs';

const grader = (pattern, extra = '') =>
  `---\ntype: regex\npattern: '${pattern}'\ntarget: { source: file, path: out.json }\n${extra}---\n`;

function suite(overrides = {}) {
  const root = mkdtempSync(join(tmpdir(), 'suite-'));
  const files = {
    'skills/demo/SKILL.md': '',
    'evals/demo/one/prompt.md': '---\nmax_turns: 5\n---\nDo it.\n',
    'evals/demo/one/graders/fired.md': `---\ntype: tool_used\ntool: Skill\ninput_match: 'demo'\n---\n`,
    'evals/demo/one/graders/ok.md': grader('"ok"\\s*:\\s*true'),
    'evals/demo/one/references/pass/out.json': '{"ok": true}',
    'evals/demo/one/references/fail/out.json': '{"ok": false}',
    ...overrides,
  };
  for (const [path, content] of Object.entries(files)) {
    if (content === null) continue;
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
  }
  return checkAll(root).problems.join('\n');
}

test('accepts a sound case', () => assert.equal(suite(), ''));

test('reports a grader that rejects the correct answer', () => {
  assert.match(suite({ 'evals/demo/one/graders/ok.md': grader('yes') }), /ok rejects the correct answer/);
});

test('reports a case that accepts the wrong answer', () => {
  assert.match(suite({ 'evals/demo/one/graders/ok.md': grader('ok') }), /no grader rejects the wrong answer/);
});

test('reports a prompt that names the skill', () => {
  assert.match(suite({ 'evals/demo/one/prompt.md': '---\nruns: 1\n---\nUse demo.\n' }), /names the skill/);
});

test('reports a missing reference and an unknown skill', () => {
  assert.match(suite({ 'evals/demo/one/references/fail/out.json': null }), /no references\/fail/);
  assert.match(suite({ 'evals/other/one/prompt.md': '---\nruns: 1\n---\nHi\n' }), /evals\/other: no such skill/);
});

test('supports absence and exact counts', () => {
  assert.equal(suite({ 'evals/demo/one/graders/no.md': grader('false', 'match: not_contains\n') }), '');
  assert.equal(suite({ 'evals/demo/one/graders/n.md': grader('ok', 'match: count:1\n') }), '');
});

test('reads quoted strings and one-line maps', () => {
  assert.deepEqual(frontmatter(`---\na: 'it''s'\nb: "x\\ny"\nc: { source: file, path: p }\n---\n`), {
    a: "it's", b: 'x\ny', c: { source: 'file', path: 'p' },
  });
});
