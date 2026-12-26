#!/usr/bin/env node
// Adds up AI usage by any column. Exit 0: all priced. 3: some rows have no price. 2: unusable input.
import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const TOKENS = { input_tokens: 'input', cached_input_tokens: 'cached_input', cache_write_tokens: 'cache_write', output_tokens: 'output' };
const DONE = ['done', 'completed', 'merged', 'success'];
const NONE = '(none)';

export function parseCsv(text) {
  const rows = [[]];
  let field = '';
  let quoted = false;
  const source = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char !== '"') field += char;
      else if (source[i + 1] === '"') field += source[(i += 1)];
      else quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === ',') {
      rows.at(-1).push(field);
      field = '';
    } else if (char === '\n') {
      rows.at(-1).push(field);
      field = '';
      rows.push([]);
    } else if (char !== '\r') field += char;
  }
  if (quoted) throw new Error('unclosed quote in the CSV');
  rows.at(-1).push(field);
  const [header, ...body] = rows.filter((row) => row.length > 1 || row[0].trim() !== '');
  if (!header) return [];
  const names = header.map((name) => name.trim());
  return body.map((row, index) => {
    if (row.length !== names.length) throw new Error(`data row ${index + 1} has ${row.length} fields, expected ${names.length}`);
    return Object.fromEntries(names.map((name, column) => [name, row[column].trim()]));
  });
}

export function parseUsage(text) {
  const start = text.trimStart()[0];
  if (start === '[') return JSON.parse(text);
  if (start === '{') return text.split('\n').filter((line) => line.trim()).map((line) => JSON.parse(line));
  return parseCsv(text);
}

const missing = (value) => value === undefined || value === null || value === '';

function number(row, column) {
  if (missing(row[column])) return 0;
  const value = Number(row[column]);
  if (!Number.isFinite(value) || value < 0) throw new Error(`${column} is not a valid amount: ${row[column]}`);
  return value;
}

// Returns USD, or null when the row can't be priced.
export function rowCost(row, prices = {}) {
  if (!missing(row.cost_usd)) return number(row, 'cost_usd');
  const price = Object.hasOwn(prices, row.model ?? '') ? prices[row.model] : null;
  if (!price || Object.keys(TOKENS).every((column) => missing(row[column]))) return null;
  let total = 0;
  for (const [column, kind] of Object.entries(TOKENS)) {
    const tokens = number(row, column);
    if (tokens === 0) continue;
    if (!Number.isFinite(price[kind])) return null;
    total += (tokens * price[kind]) / 1e6;
  }
  return total;
}

const round = (value) => Math.round((value + Number.EPSILON) * 1e4) / 1e4;

export function report(rows, { by = 'team', prices = {}, done = DONE } = {}) {
  if (rows.length === 0) throw new Error('no usage rows');
  if (!rows.some((row) => by in row)) throw new Error(`no column named ${by}`);
  const finished = new Set(done.map((status) => status.toLowerCase()));
  const empty = () => ({ cost: 0, requests: 0, unpriced: 0, tasks: new Set(), done: new Set() });
  const groups = new Map();
  const total = empty();
  const seen = new Set();
  const unpricedModels = new Set();
  let duplicates = 0;
  for (const row of rows) {
    if (!missing(row.request_id)) {
      const id = String(row.request_id);
      if (seen.has(id)) {
        duplicates += 1;
        continue;
      }
      seen.add(id);
    }
    const name = missing(row[by]) ? NONE : String(row[by]);
    if (!groups.has(name)) groups.set(name, empty());
    const cost = rowCost(row, prices);
    if (cost === null) unpricedModels.add(missing(row.model) ? NONE : String(row.model));
    for (const group of [groups.get(name), total]) {
      group.requests += 1;
      if (cost === null) group.unpriced += 1;
      else group.cost += cost;
      if (missing(row.task)) continue;
      group.tasks.add(String(row.task));
      if (finished.has(String(row.status ?? '').toLowerCase())) group.done.add(String(row.task));
    }
  }
  const summary = (group) => ({
    cost_usd: round(group.cost),
    requests: group.requests,
    unpriced: group.unpriced,
    tasks: group.tasks.size,
    finished_tasks: group.done.size,
    cost_per_finished_task: group.done.size > 0 && group.unpriced === 0 ? round(group.cost / group.done.size) : null,
  });
  return {
    by,
    total: summary(total),
    groups: [...groups].map(([name, group]) => ({ name, ...summary(group) })).sort((a, b) => b.cost_usd - a.cost_usd),
    duplicates_removed: duplicates,
    unpriced_models: [...unpricedModels].sort(),
  };
}

function table({ by, groups, total, duplicates_removed: duplicates, unpriced_models: models }) {
  const usd = (value) => (value === null ? 'n/a' : `$${value.toFixed(2)}`);
  const line = (name, group) => `| ${name} | ${usd(group.cost_usd)} | ${group.requests} | ${group.finished_tasks} of ${group.tasks} | ${usd(group.cost_per_finished_task)} | ${group.unpriced} |`;
  return [
    `| ${by} | Cost | Requests | Finished tasks | Cost per finished task | Unpriced |`,
    '|---|---:|---:|---:|---:|---:|',
    ...groups.map((group) => line(group.name, group)),
    line('**Total**', total),
    '',
    `Duplicates removed: ${duplicates}`,
    ...(models.length ? [`No price for: ${models.join(', ')}. The cost is a minimum.`] : []),
  ].join('\n');
}

function main(argv) {
  const options = { done: [] };
  const files = [];
  let valid = true;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--json') options.json = true;
    else if (['--by', '--prices', '--done'].includes(argv[i]) && argv[i + 1]) {
      const name = argv[i].slice(2);
      i += 1;
      if (name === 'done') options.done.push(argv[i]);
      else options[name] = argv[i];
    } else if (argv[i].startsWith('--')) valid = false;
    else files.push(argv[i]);
  }
  if (!valid || files.length !== 1) {
    console.error('usage: report.mjs <usage.csv|jsonl|json> [--by column] [--prices prices.json] [--done status]... [--json]');
    return 2;
  }
  try {
    const prices = options.prices ? JSON.parse(readFileSync(options.prices, 'utf8')) : {};
    const result = report(parseUsage(readFileSync(files[0], 'utf8')), {
      by: options.by,
      prices,
      done: options.done.length ? options.done : undefined,
    });
    console.log(options.json ? JSON.stringify(result, null, 2) : table(result));
    return result.total.unpriced > 0 ? 3 : 0;
  } catch (error) {
    console.error(`cannot report: ${error.message}`);
    return 2;
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
