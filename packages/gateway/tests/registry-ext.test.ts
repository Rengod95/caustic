import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertShippable } from '../src/registry-ext.ts';

void test('shipped extensions pass', () => {
  for (const f of ['a/b.ts', 'c.tsx', 'd.css', 'e.md', 'f.woff2'])
    assert.doesNotThrow(() => assertShippable(f));
});

void test('a stray backup is refused and named', () => {
  assert.throws(
    () => assertShippable('packages/react/src/icons/status-tone.ts-E'),
    /status-tone\.ts-E/,
  );
  assert.throws(() => assertShippable('x.orig'), /x\.orig/);
});
