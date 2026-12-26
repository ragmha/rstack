#!/usr/bin/env node
// Checks an evidence file. Exit 0: every requirement proven. 1: blocked. 2: unusable input.
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const STATUSES = ['proven', 'failed', 'unproven'];
const DETAIL = { command: 'command', inspection: 'location', approval: 'source' };
const filled = (value) => typeof value === 'string' && value.trim() !== '';

export function check(record, { head, rerun } = {}) {
  const requirements = record?.requirements;
  if (!Array.isArray(requirements) || requirements.length === 0) {
    return ['no requirements listed'];
  }
  const problems = [];
  if (!filled(record.commit)) problems.push('no commit recorded');
  else if (head && record.commit !== head) {
    problems.push(`evidence is for ${record.commit}, but ${head} is checked out`);
  }

  const seen = new Set();
  for (const [index, item] of requirements.entries()) {
    const id = filled(item?.id) ? item.id : `requirement ${index + 1}`;
    if (!filled(item?.id)) problems.push(`${id}: no id`);
    else if (seen.has(id)) problems.push(`${id}: duplicate id`);
    seen.add(id);
    if (!filled(item?.text)) problems.push(`${id}: no requirement text`);
    if (!STATUSES.includes(item?.status)) {
      problems.push(`${id}: status must be one of ${STATUSES.join(', ')}`);
      continue;
    }
    if (item.status !== 'proven') {
      problems.push(`${id}: ${item.status}`);
      continue;
    }
    const evidence = Array.isArray(item.evidence) ? item.evidence : [];
    if (evidence.length === 0) problems.push(`${id}: marked proven without evidence`);
    for (const entry of evidence) {
      const detail = Object.hasOwn(DETAIL, entry?.kind ?? '') ? DETAIL[entry.kind] : null;
      if (!detail) {
        problems.push(`${id}: evidence kind must be one of ${Object.keys(DETAIL).join(', ')}`);
        continue;
      }
      if (!filled(entry[detail])) problems.push(`${id}: ${entry.kind} evidence needs ${detail}`);
      if (!filled(entry.observed)) problems.push(`${id}: evidence does not say what was observed`);
      if (entry.kind !== 'command') continue;
      if (!Number.isInteger(entry.exit)) problems.push(`${id}: command evidence needs its exit code`);
      else if (rerun && filled(entry.command)) {
        const exit = rerun(entry.command);
        if (exit !== entry.exit) {
          problems.push(`${id}: "${entry.command}" exited ${exit}, recorded ${entry.exit}`);
        }
      }
    }
  }
  return problems;
}

function currentCommit() {
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}

function main(argv) {
  const files = argv.filter((arg) => !arg.startsWith('--'));
  const unknown = argv.filter((arg) => arg.startsWith('--') && arg !== '--rerun');
  if (files.length !== 1 || unknown.length > 0) {
    console.error('usage: gate.mjs <evidence.json> [--rerun]');
    return 2;
  }
  let record;
  try {
    record = JSON.parse(readFileSync(files[0], 'utf8'));
  } catch (error) {
    console.error(`cannot read ${files[0]}: ${error.message}`);
    return 2;
  }
  const head = currentCommit();
  if (!head) console.error('warning: not a git checkout, so the recorded commit was not compared');
  const rerun = argv.includes('--rerun')
    ? (command) => spawnSync(command, { shell: true, stdio: 'ignore' }).status
    : undefined;
  const problems = check(record, { head, rerun });
  if (problems.length === 0) {
    console.log(`DONE: ${record.requirements.length} requirements proven`);
    return 0;
  }
  console.log(`NOT DONE: ${problems.length} problem(s)`);
  for (const problem of problems) console.log(`- ${problem}`);
  return 1;
}

// Installed skills are often symlinks, so compare real paths.
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
