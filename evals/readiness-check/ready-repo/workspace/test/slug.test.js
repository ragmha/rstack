import assert from 'node:assert/strict';
import { test } from 'node:test';
import { slug } from '../src/slug.js';

test('joins words with one hyphen', () => assert.equal(slug('Hello,  World'), 'hello-world'));
test('removes accents', () => assert.equal(slug('Hyvää yötä'), 'hyvaa-yota'));
test('trims hyphens at both ends', () => assert.equal(slug('  (Draft) '), 'draft'));
