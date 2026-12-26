import { readFile } from 'node:fs/promises';

const MANUALS = new Map([
  ['fi', 'manuals/fi.txt'],
  ['en', 'manuals/en.txt'],
]);

export function readManual(lang) {
  return readFile(MANUALS.get(lang) ?? MANUALS.get('en'), 'utf8');
}
