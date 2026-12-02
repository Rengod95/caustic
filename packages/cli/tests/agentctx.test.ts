// `caustic prompt`, `caustic info`, `caustic tokens --values` and the generated markdown, against the generated catalog.
//   pnpm -s test:check
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promptFor } from '@caustic-ui/catalog';
import { causticBlock } from '../src/client.ts';
import { planFor, planLines } from '../src/plan.ts';
import { testCatalog } from './check/cli.ts';

const here = dirname(fileURLToPath(import.meta.url));
const bin = join(here, '../src/bin.ts');
const dist = join(here, '../../catalog/dist');
const catalog = testCatalog();
const run = (...args: string[]) =>
  spawnSync(process.execPath, ['--import', 'tsx', bin, ...args], {
    encoding: 'utf8',
    cwd: join(here, '../../..'),
  });

void describe('generated markdown', () => {
  void it('has a file per component, role and recipe, and the indexes', () => {
    for (const id of Object.keys(catalog.components))
      assert.ok(existsSync(join(dist, 'components', `${id}.md`)), id);
    for (const r of Object.keys(catalog.roles))
      assert.ok(existsSync(join(dist, 'roles', `${r}.md`)), r);
    for (const r of Object.keys(catalog.recipes))
      assert.ok(existsSync(join(dist, 'recipes', `${r}.md`)), r);
    for (const f of ['llms.txt', 'llms-full.txt', 'guide.md', 'tokens.md', 'DESIGN.md'])
      assert.ok(existsSync(join(dist, f)), f);
  });
  void it('llms.txt starts with the agent header and links each component file', () => {
    const txt = readFileSync(join(dist, 'llms.txt'), 'utf8');
    assert.match(txt, /## For agents/);
    assert.match(txt, /Do not guess names/);
    assert.match(txt, /\(components\/button\.md\)/);
    assert.match(txt, /npx @caustic-ui\/cli check/);
  });
  void it('DESIGN.md has front matter and the sections in order', () => {
    const md = readFileSync(join(dist, 'DESIGN.md'), 'utf8');
    assert.ok(md.startsWith('---\nversion: alpha\nname: Caustic'));
    const order = [
      '## Overview',
      '## Colors',
      '## Typography',
      '## Layout',
      '## Elevation & Depth',
      '## Shapes',
      '## Motion & Micro-interaction',
      '## Components',
      "## Do's and Don'ts",
    ];
    const at = order.map((h) => md.indexOf(h));
    assert.ok(
      at.every((n, i) => n > 0 && (i === 0 || n > (at[i - 1] ?? 0))),
      at.join(','),
    );
  });
});

void describe('caustic prompt', () => {
  void it('names both install paths, the rules and the checks', () => {
    const p = promptFor(catalog, 'button');
    assert.equal(p?.kind, 'component');
    assert.match(p?.text ?? '', /npm install @caustic-ui\/react/);
    assert.match(p?.text ?? '', /npx @caustic-ui\/cli add button/);
    assert.match(p?.text ?? '', /## Do not change/);
    assert.match(p?.text ?? '', /## Check before you finish/);
    assert.match(p?.text ?? '', /source is not included/);
  });
  void it('includes the source files when given', () => {
    const p = promptFor(catalog, 'button', {
      source: [{ path: 'src/components/button/button.tsx', content: 'export const x = `a`;' }],
    });
    assert.match(p?.text ?? '', /### src\/components\/button\/button\.tsx/);
    assert.match(p?.text ?? '', /export const x/);
  });
  void it('builds a recipe prompt and the CLI prints it', () => {
    const r = run('prompt', 'agent-session');
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /## Layout/);
    assert.match(r.stdout, /npx @caustic-ui\/cli add recipe-agent-session\n/);
    assert.equal(run('prompt', 'nope').status, 1);
  });
});

void describe('generated text', () => {
  void it('never tells the reader to run the bare bin name through npx, which fetches an unrelated package; it names @caustic-ui/cli', () => {
    const bareBinCommand = ['npx', 'caustic'].join(' ');
    const texts = [
      promptFor(catalog, 'button')?.text ?? '',
      promptFor(catalog, 'agent-session')?.text ?? '',
      planLines(planFor(catalog, 'an analytics dashboard with filters')).join('\n'),
      causticBlock('files'),
      causticBlock('commands'),
    ];
    const bare = new RegExp(`${bareBinCommand}\\b`);
    for (const t of texts) assert.ok(!bare.test(t), `found "${bareBinCommand}" in generated text`);
    assert.match(texts[0] ?? '', /npx @caustic-ui\/cli add button/);
    assert.match(texts[1] ?? '', /npx @caustic-ui\/cli add recipe-agent-session/);
    assert.match(
      texts[4] ?? '',
      /npx -y -p @caustic-ui\/cli -p @modelcontextprotocol\/sdk@1\.32\.2 caustic mcp/,
    );
  });
});

void describe('caustic docs', () => {
  void it('prints each bundled doc as it is in @caustic-ui/catalog', () => {
    for (const [name, file] of [
      ['guide', 'guide.md'],
      ['tokens', 'tokens.md'],
      ['design', 'DESIGN.md'],
      ['llms', 'llms.txt'],
      ['llms-full', 'llms-full.txt'],
    ]) {
      const r = run('docs', name);
      assert.equal(r.status, 0, r.stderr);
      assert.equal(r.stdout, readFileSync(join(dist, file), 'utf8'), name);
    }
  });
  void it('rejects a missing name and an unknown one, with the names it takes', () => {
    const none = run('docs');
    assert.equal(none.status, 1);
    assert.match(none.stderr, /guide\|tokens\|design\|llms\|llms-full/);
    const unknown = run('docs', 'gude');
    assert.equal(unknown.status, 1);
    assert.match(unknown.stderr, /closest: guide/);
  });
});

void describe('caustic grammar', () => {
  void it('prints grammar.md by default and grammar.json with --json', () => {
    const md = run('grammar');
    assert.equal(md.status, 0, md.stderr);
    assert.equal(md.stdout, readFileSync(join(dist, 'grammar.md'), 'utf8'));

    const js = run('grammar', '--json');
    assert.equal(js.status, 0, js.stderr);
    assert.deepEqual(
      JSON.parse(js.stdout),
      JSON.parse(readFileSync(join(dist, 'grammar.json'), 'utf8')),
    );
  });
  void it('filters to a single domain in markdown or --json and rejects unknown domains', () => {
    const md = run('grammar', 'spatial');
    assert.equal(md.status, 0, md.stderr);
    assert.match(md.stdout, /^## Domain B: Spatial Decision Matrix/);
    assert.doesNotMatch(md.stdout, /^## Domain C:/m);

    const js = run('grammar', 'spatial', '--json');
    assert.equal(js.status, 0, js.stderr);
    const parsed = JSON.parse(js.stdout);
    assert.equal(parsed.id, 'spatial');
    assert.ok(parsed.SL1);

    const bad = run('grammar', 'spatal');
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /closest: spatial/);
  });
});

void describe('caustic info and tokens --values', () => {
  void it('info --json reports packages, catalog digest and tokens', () => {
    const r = run('info', '--json');
    assert.equal(r.status, 0, r.stderr);
    const info = JSON.parse(r.stdout);
    assert.match(info.catalog.digest, /^sha256:[0-9a-f]{64}$/);
    assert.equal(info.catalog.components, Object.keys(catalog.components).length);
    assert.ok('@caustic-ui/react' in info.packages);
    assert.ok(info.tokens.semanticTokens > 50);
  });
  void it('tokens --values lists light and dark values with the use', () => {
    const r = run('tokens', '--values', 'text', '--json');
    assert.equal(r.status, 0, r.stderr);
    const out = JSON.parse(r.stdout);
    assert.match(out.tokens.text.light.css, /^#[0-9a-f]{6}/);
    assert.ok(out.tokens.text.dark.css);
    assert.ok(out.tokens.text.use.length > 10);
    assert.equal(run('tokens', '--values', 'nonsense').status, 1);
  });
});
