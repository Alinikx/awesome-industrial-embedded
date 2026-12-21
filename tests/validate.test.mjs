import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { anchor, canonicalUrl, validate } from '../scripts/validate.mjs';

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');

test('release list has valid structure and all categories', () => {
  const result = validate(readme);
  assert.deepEqual(result.errors, []);
  assert.equal(result.categories, 21);
  assert.ok(result.entries >= result.categories);
});

test('GitHub anchors remove punctuation', () => {
  assert.equal(anchor('EMC/ESD'), 'emcesd');
  assert.equal(anchor('CAN and CANopen'), 'can-and-canopen');
});

test('normalizes GitHub URL variants and strips fragments', () => {
  assert.equal(canonicalUrl('https://GitHub.com/Owner/Repo/#readme'), 'https://github.com/owner/repo');
});

test('rejects credentials in URL', () => {
  assert.throws(() => canonicalUrl('https://user:pass@example.com/'));
});

test('detects duplicate links', () => {
  const firstUrl = readme.match(/^- \[[^\]]+\]\((https:\/\/[^)]+)\) - /m)[1];
  const changed = readme.replace(/(## RTOS\n\n- \[[^\]]+\]\()https:\/\/[^)]+/, '$1' + firstUrl);
  assert.ok(validate(changed).errors.some(error => error.startsWith('Duplicate URL:')));
});

test('detects malformed entries', () => {
  const changed = readme.replace(/(## RTOS\n\n- \[[^\]]+\]\([^)]*\) - )/, '$1bad ');
  assert.ok(validate(changed).errors.some(error => error.includes('invalid resource entry')));
});

test('detects missing contents entries', () => {
  const changed = readme.replace('- [RTOS](#rtos)\n', '');
  assert.ok(validate(changed).errors.some(error => error.includes('Contents entries')));
});

test('detects an empty category', () => {
  const changed = readme.replace(/(## RTOS\n)\n[\s\S]*?(?=## Industrial Communication)/, '$1\n');
  assert.ok(validate(changed).errors.includes('Empty category: RTOS'));
});

test('detects unsorted entries', () => {
  const changed = readme.replace(/(## RTOS\n\n)([^\n]+)\n([^\n]+)/, '$1$3\n$2');
  assert.ok(validate(changed).errors.some(error => error.includes('Unsorted entries')));
});
