#!/usr/bin/env node
// Checks the eval cases offline, with no model calls. For every case, the graders must accept
// references/pass and reject references/fail, so a wrong grader is found before a paid run.
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Reads the flat subset of YAML that the cases use: scalars and one-line { a: b } maps.
export function frontmatter(text) {
  const [, head] = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(text) ?? [];
  if (head === undefined) throw new Error('missing frontmatter');
  const fields = {};
  for (const line of head.split('\n')) {
    if (!line.trim()) continue;
    const match = /^([a-z_]+):\s*(.*)$/.exec(line);
    if (!match) throw new Error(`unsupported frontmatter line: ${line}`);
    fields[match[1]] = value(match[2]);
  }
  return fields;
}

function value(raw) {
  const text = raw.trim();
  if (/^'.*'$/.test(text)) return text.slice(1, -1).replaceAll("''", "'");
  if (/^".*"$/.test(text)) return JSON.parse(text);
  if (/^\{.*\}$/.test(text)) {
    return Object.fromEntries(text.slice(1, -1).split(',').map((pair) => {
      const at = pair.indexOf(':');
      return [pair.slice(0, at).trim(), value(pair.slice(at + 1))];
    }));
  }
  return text;
}

export function passes(grader, workspace) {
  const { source, path } = typeof grader.target === 'object' ? grader.target : {};
  if (grader.type !== 'regex' || source !== 'file') return null;
  const file = join(workspace, path);
  if (!existsSync(file)) return false;
  const content = readFileSync(file, 'utf8');
  const flags = grader.flags ?? '';
  const match = grader.match ?? 'contains';
  if (match === 'contains') return new RegExp(grader.pattern, flags).test(content);
  if (match === 'not_contains') return !new RegExp(grader.pattern, flags).test(content);
  const count = /^count:(\d+)$/.exec(match);
  if (!count) throw new Error(`unknown match: ${match}`);
  const found = content.match(new RegExp(grader.pattern, `${flags.replace('g', '')}g`)) ?? [];
  return found.length === Number(count[1]);
}

function grade(dir, reference, graders) {
  const workspace = mkdtempSync(join(tmpdir(), 'eval-'));
  try {
    if (existsSync(join(dir, 'workspace'))) cpSync(join(dir, 'workspace'), workspace, { recursive: true });
    cpSync(join(dir, 'references', reference), workspace, { recursive: true });
    return graders.map((grader) => ({ name: grader.name, passed: passes(grader, workspace) }));
  } finally {
    rmSync(workspace, { recursive: true, force: true });
  }
}

export function checkCase(dir, skill) {
  const problems = [];
  const prompt = readFileSync(join(dir, 'prompt.md'), 'utf8');
  frontmatter(prompt);
  if (prompt.includes(skill)) problems.push('the prompt names the skill, which gives the with-skill run a hint');
  if (existsSync(join(dir, 'workspace')) && !existsSync(join(dir, 'scaffold.sh'))) {
    problems.push('has a workspace but no scaffold.sh to copy it');
  }

  const graders = readdirSync(join(dir, 'graders')).filter((file) => file.endsWith('.md')).map((file) => ({
    name: basename(file, '.md'),
    ...frontmatter(readFileSync(join(dir, 'graders', file), 'utf8')),
  }));
  const fired = graders.find(({ type, tool }) => type === 'tool_used' && tool === 'Skill');
  if (!fired?.input_match?.includes(skill)) problems.push('no grader records whether the skill was used');

  for (const reference of ['pass', 'fail']) {
    if (!existsSync(join(dir, 'references', reference))) problems.push(`no references/${reference}`);
  }
  if (problems.length > 0) return problems;

  const good = grade(dir, 'pass', graders).filter(({ passed }) => passed !== null);
  if (good.length === 0) problems.push('no grader can be checked offline');
  for (const { name, passed } of good) if (!passed) problems.push(`${name} rejects the correct answer`);
  if (good.length > 0 && grade(dir, 'fail', graders).every(({ passed }) => passed !== false)) {
    problems.push('no grader rejects the wrong answer');
  }
  return problems;
}

export function checkAll(root) {
  const lines = [];
  let cases = 0;
  const evals = join(root, 'evals');
  if (!existsSync(evals)) return { cases, problems: [`${evals}: no such folder`] };
  const folders = (dir) => readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isDirectory());
  for (const { name: skill } of folders(evals)) {
    if (skill === 'results') continue;
    if (!existsSync(join(root, 'skills', skill, 'SKILL.md'))) lines.push(`evals/${skill}: no such skill`);
    for (const { name } of folders(join(evals, skill))) {
      const dir = join(evals, skill, name);
      if (!existsSync(join(dir, 'prompt.md'))) {
        lines.push(`${relative(root, dir)}: no prompt.md`);
        continue;
      }
      cases += 1;
      try {
        for (const problem of checkCase(dir, skill)) lines.push(`${relative(root, dir)}: ${problem}`);
      } catch (error) {
        lines.push(`${relative(root, dir)}: ${error.message}`);
      }
    }
  }
  return { cases, problems: lines };
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(process.argv[2] ?? '.');
  const { cases, problems } = checkAll(root);
  for (const problem of problems) console.log(problem);
  console.log(`${cases} eval cases, ${problems.length} problem(s)`);
  process.exitCode = problems.length === 0 && cases > 0 ? 0 : 1;
}
