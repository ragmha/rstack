#!/usr/bin/env node
// Offline, read-only readiness scan. Reads file names and contents; runs nothing from the repository.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, realpathSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SKIP = new Set(['.git', 'node_modules', 'vendor', 'dist', 'build', 'target', '.venv', 'venv', '__pycache__', 'bin', 'obj']);
const SOURCE = /\.(?:[cm]?[jt]sx?|py|go|rs|java|kt|cs|vb|rb|php|swift|scala|c|cc|cpp|h|hpp)$/i;
const TEST = /(?:^|\/)(?:tests?|spec|__tests__)\/.*\.\w+$|[._-](?:test|spec)\.\w+$|(?:^|\/)test_[^/]+\.py$|Tests?\.(?:java|kt|cs)$/;
const CI = /^\.github\/workflows\/[^/]+\.ya?ml$|^\.gitlab-ci\.yml$|^azure-pipelines[^/]*\.ya?ml$|^Jenkinsfile$|^\.circleci\/config\.yml$/;
const INSTRUCTIONS = ['AGENTS.md', 'CLAUDE.md', '.github/copilot-instructions.md', 'GEMINI.md'];
const LONG_FILE = 1500;

function listFiles(root) {
  try {
    const top = execFileSync('git', ['-C', root, 'rev-parse', '--show-prefix'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    // Inside a larger repository, a subfolder is scanned as plain files.
    if (top.trim() === '') {
      const tracked = execFileSync('git', ['-C', root, 'ls-files', '-z'], { encoding: 'utf8', maxBuffer: 1 << 28 });
      if (tracked) return { files: tracked.split('\0').filter((file) => file && !file.split('/').some((part) => SKIP.has(part))), tracked: true };
    }
  } catch { /* not a git repository */ }
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
      const path = dir ? `${dir}/${entry.name}` : entry.name;
      if (entry.isDirectory() && !SKIP.has(entry.name)) walk(path);
      else if (entry.isFile()) files.push(path);
    }
  };
  walk('');
  return { files, tracked: false };
}

export function scan(root) {
  const { files, tracked } = listFiles(root);
  const has = (path) => files.includes(path);
  const find = (pattern) => files.find((file) => pattern.test(file));
  const read = (path) => {
    try {
      return statSync(join(root, path)).size < 2_000_000 ? readFileSync(join(root, path), 'utf8') : '';
    } catch {
      return '';
    }
  };
  let scripts = null;
  if (has('package.json')) {
    try {
      scripts = JSON.parse(read('package.json')).scripts ?? {};
    } catch {
      scripts = {};
    }
  }
  const makefile = ['Makefile', 'makefile', 'GNUmakefile'].find(has);
  const targets = makefile ? new Set([...read(makefile).matchAll(/^([\w.-]+)\s*:(?!=)/gm)].map((match) => match[1])) : null;
  const checks = [];
  const add = (id, status, evidence) => checks.push({ id, status, evidence });
  const passIf = (id, evidence, missing) => add(id, evidence ? 'pass' : 'fail', evidence || missing);

  // Can run it
  const readme = find(/^readme(?:\.\w+)?$/i);
  passIf('setup_documented', readme && /install|setup|getting started|build|run/i.test(read(readme)) && readme, 'no README with setup steps');
  const manifest = find(/(?:^|\/)(?:package\.json|requirements\.txt|pyproject\.toml|Pipfile|Gemfile|composer\.json|Cargo\.toml|go\.mod)$/);
  const lock = find(/(?:^|\/)(?:package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?|uv\.lock|poetry\.lock|Pipfile\.lock|Gemfile\.lock|composer\.lock|Cargo\.lock|go\.sum)$/);
  if (manifest) passIf('lockfile', lock, `${manifest} has no lockfile`);
  const runtime = find(/^(?:\.nvmrc|\.node-version|\.python-version|\.tool-versions|mise\.toml|global\.json|rust-toolchain(?:\.toml)?|\.java-version|\.devcontainer\/devcontainer\.json|Dockerfile)$/)
    || (/"engines"\s*:/.test(read('package.json')) && 'package.json engines')
    || (/requires-python/.test(read('pyproject.toml')) && 'pyproject.toml requires-python')
    || (/^go \d/m.test(read('go.mod')) && 'go.mod');
  passIf('runtime_pinned', runtime, 'no runtime version recorded');

  // Can check it
  const npmTest = scripts?.test && !/no test specified/.test(scripts.test) && 'package.json scripts.test';
  const testCommand = npmTest || (targets?.has('test') && `${makefile} test`)
    || find(/^(?:pytest\.ini|tox\.ini|go\.mod|Cargo\.toml|pom\.xml|build\.gradle(?:\.kts)?)$/)
    || (/\[tool\.pytest|pytest/.test(read('pyproject.toml')) && 'pyproject.toml')
    || find(/\.(?:sln|csproj)$/)
    || [readme, ...INSTRUCTIONS].filter((file) => file && has(file)).find((file) => /\bpytest\b|-m unittest|\brspec\b|\bphpunit\b|\bprove -/.test(read(file)));
  passIf('test_command', testCommand, 'no test command found');
  passIf('test_files', files.find((file) => TEST.test(file) && SOURCE.test(file)), 'no test files found');
  const pipelines = files.filter((file) => CI.test(file));
  passIf('ci', pipelines[0], 'no CI configuration');
  const testing = pipelines.find((file) => /\btest\b|pytest|tox|gradlew? (?:build|check)|mvnw? .*(?:verify|install)/i.test(read(file).replace(/^\s*#.*$/gm, '')));
  if (pipelines.length > 0) passIf('ci_runs_tests', testing, 'CI never mentions a test command');

  // Isn't misled
  const instructions = INSTRUCTIONS.filter(has);
  passIf('agent_instructions', instructions[0], `none of ${INSTRUCTIONS.join(', ')}`);
  const broken = [];
  for (const file of [...instructions, ...(readme ? [readme] : [])]) {
    const text = read(file);
    if (scripts) {
      const names = [...text.matchAll(/\b(?:npm|pnpm|yarn|bun) run ([\w:.-]+)/g)].map((match) => match[1].replace(/[.:]+$/, ''));
      if (/\b(?:npm|pnpm|yarn) (?:t|test)\b/.test(text)) names.push('test');
      for (const name of new Set(names)) if (!Object.hasOwn(scripts, name)) broken.push(`${file}: script "${name}" is not in package.json`);
    }
    for (const [, target] of text.matchAll(/(?:^|`|\$ )make ([\w.-]+)/gm)) {
      if (!targets?.has(target)) broken.push(`${file}: make target "${target}" does not exist`);
    }
  }
  if (instructions.length > 0 || readme) add('documented_commands_exist', broken.length ? 'fail' : 'pass', broken.length ? [...new Set(broken)].join('; ') : 'npm and make commands in the docs exist');

  // Can't do damage
  const env = files.find((file) => /(?:^|\/)\.env(?:\.(?:local|production|prod))?$/.test(file));
  add('no_env_file_committed', env ? (tracked ? 'fail' : 'unknown') : 'pass', env ? `${env}${tracked ? ' is tracked by git' : ' exists; not a git checkout, so tracking is unknown'}` : 'no .env file');
  add('default_branch_protected', 'unknown', 'a host setting; read it with the host API');

  // Isn't slowed down
  const linter = find(/(?:^|\/)(?:eslint\.config\.\w+|\.eslintrc(?:\.\w+)?|biome\.jsonc?|\.?ruff\.toml|\.flake8|\.golangci\.ya?ml|\.rubocop\.yml|checkstyle\.xml|\.editorconfig|\.prettierrc(?:\.\w+)?)$/)
    || (/\[tool\.(?:ruff|black|pylint)/.test(read('pyproject.toml')) && 'pyproject.toml');
  passIf('lint_or_format', linter, 'no linter or formatter configuration');
  const long = files.filter((file) => SOURCE.test(file)).map((file) => [file, read(file).split('\n').length]).filter(([, lines]) => lines > LONG_FILE).sort((a, b) => b[1] - a[1]);
  passIf('no_very_long_files', long.length === 0 && `no source file over ${LONG_FILE} lines`, `${long.length} file(s) over ${LONG_FILE} lines, longest ${long[0]?.join(': ')}`);

  const count = (status) => checks.filter((check) => check.status === status).length;
  const known = count('pass') + count('fail');
  return { repository: basename(realpathSync(root)), score: Math.round((100 * count('pass')) / known), passed: count('pass'), failed: count('fail'), unknown: count('unknown'), checks };
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const paths = args.filter((arg) => !arg.startsWith('--'));
  if (paths.length > 1 || args.some((arg) => arg.startsWith('--') && arg !== '--json')) {
    console.error('usage: scan.mjs [repo-path] [--json]');
    process.exit(2);
  }
  let report;
  try {
    report = scan(paths[0] ?? '.');
  } catch (error) {
    console.error(`cannot scan: ${error.message}`);
    process.exit(2);
  }
  if (args.includes('--json')) console.log(JSON.stringify(report, null, 2));
  else {
    console.log(`${report.repository}: ${report.score}/100 (${report.passed} pass, ${report.failed} fail, ${report.unknown} unknown)\n`);
    for (const { id, status, evidence } of report.checks) console.log(`${status.padEnd(8)}${id.padEnd(27)}${evidence}`);
  }
}
