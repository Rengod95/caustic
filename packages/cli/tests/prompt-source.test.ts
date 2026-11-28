// `caustic prompt` source lookup: the app's own copy (caustic.json), the package's source, a registry folder.
//   pnpm -s test:check
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { readComponentSource } from '../src/prompt.ts';
import { sha256 } from '../src/registry/item.ts';

const tmp = () => mkdtempSync(join(tmpdir(), 'caustic-prompt-'));
const config = (dir: string, installed: Record<string, unknown>) =>
  writeFileSync(join(dir, 'caustic.json'), JSON.stringify({ formatVersion: 1, registry: 'x', dir: 'src/caustic', alias: '', css: 'src/index.css', installed }));

describe('readComponentSource', () => {
  it('reads the installed copy first, at the path caustic.json gives', () => {
    const app = tmp();
    mkdirSync(join(app, 'src/caustic/components/button'), { recursive: true });
    writeFileSync(join(app, 'src/caustic/components/button/button.tsx'), '// edited in the app\n');
    config(app, { button: { version: '1.0.0', files: { 'components/button/button.tsx': sha256('x') } } });
    const files = readComponentSource('button', app);
    assert.equal(files?.length, 1);
    assert.equal(files?.[0]?.path, 'src/caustic/components/button/button.tsx');
    assert.match(files?.[0]?.content ?? '', /edited in the app/);
  });
  it('falls back to the source that ships with the package', () => {
    const app = tmp();
    const files = readComponentSource('button', app);
    assert.ok(files?.some(f => f.path === 'src/components/button/button.tsx'));
    assert.ok(files?.every(f => !/\.fixture\./.test(f.path)));
  });
  it('then reads a registry folder given with --registry', () => {
    const app = tmp();
    const reg = join(app, 'reg');
    mkdirSync(reg);
    writeFileSync(join(reg, 'zz-only-in-registry.json'), JSON.stringify({ files: [{ path: 'components/zz/zz.tsx', content: 'export const zz = 1;' }] }));
    assert.equal(readComponentSource('zz-only-in-registry', app), undefined);
    const files = readComponentSource('zz-only-in-registry', app, 'reg');
    assert.deepEqual(files, [{ path: 'components/zz/zz.tsx', content: 'export const zz = 1;' }]);
    assert.ok(readComponentSource('zz-only-in-registry', app, `file://${reg}`));
  });
  it('returns undefined when nothing has the component', () => {
    assert.equal(readComponentSource('zz-nothing', tmp()), undefined);
  });
});
