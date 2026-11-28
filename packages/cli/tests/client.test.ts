// `caustic init --client`: the marked block, idempotence, user content outside the markers, --dry-run.
//   pnpm -s test:check
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { applyBlock, causticBlock, END } from '../src/client.ts';

const bin = join(dirname(fileURLToPath(import.meta.url)), '../src/bin.ts');
const repo = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const tmp = () => mkdtempSync(join(tmpdir(), 'caustic-client-'));
const run = (cwd: string, ...args: string[]) => spawnSync(process.execPath, ['--import', 'tsx', bin, ...args, '--cwd', cwd], { encoding: 'utf8', cwd: repo });

describe('init --client', () => {
  it('creates the file with the block, caustic.json and the agent header', () => {
    const dir = tmp();
    const r = run(dir, 'init', '--client', 'agents', '--no-skill');
    assert.equal(r.status, 0, r.stderr);
    const text = readFileSync(join(dir, 'AGENTS.md'), 'utf8');
    assert.match(text, /^<!-- caustic:begin/);
    assert.match(text, /Do not guess names/);
    for (const c of ['caustic prompt', 'caustic info', 'caustic find', 'caustic check', 'llms.txt']) assert.ok(text.includes(c), c);
    assert.ok(existsSync(join(dir, 'caustic.json')));
  });
  it('is idempotent and keeps what the user wrote outside the markers', () => {
    const dir = tmp();
    writeFileSync(join(dir, 'CLAUDE.md'), '# My rules\n\nBe kind.\n');
    assert.equal(run(dir, 'init', '--client', 'claude', '--no-skill').status, 0);
    const first = readFileSync(join(dir, 'CLAUDE.md'), 'utf8');
    assert.ok(first.startsWith('# My rules\n\nBe kind.\n'));
    writeFileSync(join(dir, 'CLAUDE.md'), `${first}\n## After\n\nkeep me\n`);
    const again = run(dir, 'init', '--client', 'claude', '--no-skill');
    assert.equal(again.status, 0, again.stderr);
    const second = readFileSync(join(dir, 'CLAUDE.md'), 'utf8');
    assert.equal(second, `${first}\n## After\n\nkeep me\n`);
    assert.equal(second.split('caustic:begin').length, 2);
  });
  it('replaces a stale block in place', () => {
    const old = `top\n\n<!-- caustic:begin old -->\nstale\n${END}\n\nbottom\n`;
    const next = applyBlock(old, causticBlock(), 'agents');
    assert.ok(next.startsWith('top\n\n<!-- caustic:begin'));
    assert.ok(next.endsWith(`${END}\n\nbottom\n`));
    assert.ok(!next.includes('stale'));
  });
  it('refuses damaged markers instead of overwriting', () => {
    assert.throws(() => applyBlock(`a\n<!-- caustic:begin\nuser text\n`, causticBlock(), 'agents'), /incomplete/);
  });
  it('writes the cursor rule with front matter', () => {
    const dir = tmp();
    assert.equal(run(dir, 'init', '--client', 'cursor', '--no-skill').status, 0);
    const text = readFileSync(join(dir, '.cursor/rules/caustic.mdc'), 'utf8');
    assert.ok(text.startsWith('---\ndescription:'));
    assert.match(text, /alwaysApply: true/);
  });
  it('--dry-run prints the diff and writes nothing', () => {
    const dir = tmp();
    mkdirSync(dir, { recursive: true });
    const r = run(dir, 'init', '--client', 'agents', '--dry-run');
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /\+<!-- caustic:begin/);
    assert.ok(!existsSync(join(dir, 'AGENTS.md')));
    assert.ok(!existsSync(join(dir, 'caustic.json')));
  });
  it('rejects an unknown client and a lone --dry-run', () => {
    const dir = tmp();
    assert.equal(run(dir, 'init', '--client', 'vim').status, 1);
    assert.equal(run(dir, 'init', '--dry-run').status, 1);
  });
  it('keeps an existing caustic.json and still refreshes the block', () => {
    const dir = tmp();
    assert.equal(run(dir, 'init', '--no-skill').status, 0);
    const before = readFileSync(join(dir, 'caustic.json'), 'utf8');
    const r = run(dir, 'init', '--client', 'agents');
    assert.equal(r.status, 0, r.stderr);
    assert.equal(readFileSync(join(dir, 'caustic.json'), 'utf8'), before);
    assert.ok(existsSync(join(dir, 'AGENTS.md')));
  });
});
