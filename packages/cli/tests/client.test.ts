// `caustic init --client`: the marked block, idempotence, user content outside the markers, --dry-run, and the MCP entry
// (new file, merge, invalid JSON left untouched).
//   pnpm -s test:check
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { applyBlock, causticBlock, END, MCP_SDK_VERSION } from '../src/client.ts';

const bin = join(dirname(fileURLToPath(import.meta.url)), '../src/bin.ts');
const repo = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const tmp = () => mkdtempSync(join(tmpdir(), 'caustic-client-'));
/** Arguments of the MCP entry: the MCP SDK is an optional peer, so both packages are named. */
const MCP_ARGS = [
  '-y',
  '-p',
  '@caustic-ui/cli',
  '-p',
  '@modelcontextprotocol/sdk@1.32.2',
  'caustic',
  'mcp',
];
const run = (cwd: string, ...args: string[]) =>
  spawnSync(process.execPath, ['--import', 'tsx', bin, ...args, '--cwd', cwd], {
    encoding: 'utf8',
    cwd: repo,
  });

void describe('init --client', () => {
  void it('creates the file with the block, caustic.json and the agent header', () => {
    const dir = tmp();
    const r = run(dir, 'init', '--client', 'agents', '--no-skill');
    assert.equal(r.status, 0, r.stderr);
    const text = readFileSync(join(dir, 'AGENTS.md'), 'utf8');
    assert.match(text, /^<!-- caustic:begin/);
    assert.match(text, /Do not guess names/);
    for (const c of [
      'npx @caustic-ui/cli prompt',
      'npx @caustic-ui/cli info',
      'npx @caustic-ui/cli find',
      'npx @caustic-ui/cli check',
      'npx @caustic-ui/cli docs llms',
    ])
      assert.ok(text.includes(c), c);
    assert.ok(existsSync(join(dir, 'caustic.json')));
  });
  void it('links the bundled docs when @caustic-ui/catalog is installed in the app', () => {
    const dir = tmp();
    mkdirSync(join(dir, 'node_modules/@caustic-ui/catalog/dist'), { recursive: true });
    writeFileSync(join(dir, 'node_modules/@caustic-ui/catalog/dist/llms.txt'), 'index\n');
    assert.equal(run(dir, 'init', '--client', 'agents', '--no-skill').status, 0);
    const text = readFileSync(join(dir, 'AGENTS.md'), 'utf8');
    const base = 'node_modules/@caustic-ui/catalog/dist';
    for (const f of ['guide.md#choosing', 'tokens.md', 'DESIGN.md', 'guide.md#checking'])
      assert.ok(text.includes(`(${base}/${f})`), f);
    assert.ok(text.includes(`The full index is \`${base}/llms.txt\``), 'index line');
    assert.ok(text.includes(`\`${base}/components/<id>.md\``), 'component files');
    assert.ok(!text.includes('docs guide'), 'no command where a link works');
  });
  void it('names the CLI commands instead of links when @caustic-ui/catalog is not installed', () => {
    const dir = tmp();
    assert.equal(run(dir, 'init', '--client', 'agents', '--no-skill').status, 0);
    const text = readFileSync(join(dir, 'AGENTS.md'), 'utf8');
    assert.ok(!text.includes('node_modules/'), 'no path into node_modules');
    assert.ok(!/\]\([^)]*\.md/.test(text), 'no markdown link to a doc file');
    for (const c of [
      '`npx @caustic-ui/cli docs guide`',
      '`npx @caustic-ui/cli docs tokens`',
      '`npx @caustic-ui/cli docs design`',
      'The full index is `npx @caustic-ui/cli docs llms`',
      '`npx @caustic-ui/cli show <id> --depth full`',
      '`npx @caustic-ui/cli prompt <id>`',
    ])
      assert.ok(text.includes(c), c);
  });
  void it('is idempotent and keeps what the user wrote outside the markers', () => {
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
  void it('replaces a stale block in place', () => {
    const old = `top\n\n<!-- caustic:begin old -->\nstale\n${END}\n\nbottom\n`;
    const next = applyBlock(old, causticBlock(), 'agents');
    assert.ok(next.startsWith('top\n\n<!-- caustic:begin'));
    assert.ok(next.endsWith(`${END}\n\nbottom\n`));
    assert.ok(!next.includes('stale'));
  });
  void it('refuses damaged markers instead of overwriting', () => {
    assert.throws(
      () => applyBlock(`a\n<!-- caustic:begin\nuser text\n`, causticBlock(), 'agents'),
      /incomplete/,
    );
  });
  void it('writes the cursor rule with front matter', () => {
    const dir = tmp();
    assert.equal(run(dir, 'init', '--client', 'cursor', '--no-skill').status, 0);
    const text = readFileSync(join(dir, '.cursor/rules/caustic.mdc'), 'utf8');
    assert.ok(text.startsWith('---\ndescription:'));
    assert.match(text, /alwaysApply: true/);
  });
  void it('--dry-run prints the diff and writes nothing', () => {
    const dir = tmp();
    mkdirSync(dir, { recursive: true });
    const r = run(dir, 'init', '--client', 'agents', '--dry-run');
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /\+<!-- caustic:begin/);
    assert.ok(!existsSync(join(dir, 'AGENTS.md')));
    assert.ok(!existsSync(join(dir, 'caustic.json')));
  });
  void it('rejects an unknown client and a lone --dry-run', () => {
    const dir = tmp();
    assert.equal(run(dir, 'init', '--client', 'vim').status, 1);
    assert.equal(run(dir, 'init', '--dry-run').status, 1);
  });
  void it('keeps an existing caustic.json and still refreshes the block', () => {
    const dir = tmp();
    assert.equal(run(dir, 'init', '--no-skill').status, 0);
    const before = readFileSync(join(dir, 'caustic.json'), 'utf8');
    const r = run(dir, 'init', '--client', 'agents');
    assert.equal(r.status, 0, r.stderr);
    assert.equal(readFileSync(join(dir, 'caustic.json'), 'utf8'), before);
    assert.ok(existsSync(join(dir, 'AGENTS.md')));
  });
  void it('writes the caustic MCP entry to .mcp.json (claude) and .cursor/mcp.json (cursor)', () => {
    const cases: Array<[string, string]> = [
      ['claude', '.mcp.json'],
      ['cursor', '.cursor/mcp.json'],
    ];
    for (const [client, file] of cases) {
      const dir = tmp();
      assert.equal(run(dir, 'init', '--client', client, '--no-skill').status, 0);
      const text = readFileSync(join(dir, file), 'utf8');
      assert.equal(
        text,
        `${JSON.stringify({ mcpServers: { caustic: { command: 'npx', args: MCP_ARGS } } }, null, 2)}\n`,
        client,
      );
    }
  });
  void it('writes no MCP file for agents', () => {
    const dir = tmp();
    assert.equal(run(dir, 'init', '--client', 'agents', '--no-skill').status, 0);
    assert.ok(!existsSync(join(dir, '.mcp.json')));
    assert.ok(!existsSync(join(dir, '.cursor/mcp.json')));
  });
  void it('merges into an existing MCP file: other keys and servers stay, only mcpServers.caustic is replaced', () => {
    const dir = tmp();
    writeFileSync(
      join(dir, '.mcp.json'),
      `${JSON.stringify({ mcpServers: { other: { command: 'other', args: ['serve'] }, caustic: { command: 'old' } }, theme: 'dark' }, null, 4)}\n`,
    );
    assert.equal(run(dir, 'init', '--client', 'claude', '--no-skill').status, 0);
    const text = readFileSync(join(dir, '.mcp.json'), 'utf8');
    const doc: unknown = JSON.parse(text);
    assert.deepEqual(doc, {
      mcpServers: {
        other: { command: 'other', args: ['serve'] },
        caustic: { command: 'npx', args: MCP_ARGS },
      },
      theme: 'dark',
    });
    assert.equal(text, `${JSON.stringify(doc, null, 2)}\n`);
  });
  void it('leaves an MCP file that is not valid JSON untouched, names it, and writes no instruction file', () => {
    const cases: Array<[string, string, string]> = [
      ['claude', '.mcp.json', 'CLAUDE.md'],
      ['cursor', '.cursor/mcp.json', '.cursor/rules/caustic.mdc'],
    ];
    for (const [client, file, instruction] of cases) {
      const dir = tmp();
      mkdirSync(dirname(join(dir, file)), { recursive: true });
      writeFileSync(join(dir, file), '{ "mcpServers": ');
      const r = run(dir, 'init', '--client', client, '--no-skill');
      assert.equal(r.status, 1, r.stderr);
      assert.match(r.stderr, /not valid JSON/);
      assert.ok(r.stderr.includes(file), r.stderr);
      assert.equal(readFileSync(join(dir, file), 'utf8'), '{ "mcpServers": ');
      assert.ok(!existsSync(join(dir, instruction)), instruction);
    }
  });
  void it('leaves the project untouched when .mcp.json is broken, even with the skill and caustic.json not yet written', () => {
    const dir = tmp();
    writeFileSync(join(dir, '.mcp.json'), '{ "mcpServers": ');
    const r = run(dir, 'init', '--client', 'claude');
    assert.equal(r.status, 1, r.stderr);
    assert.ok(r.stderr.includes('.mcp.json'), r.stderr);
    for (const f of ['caustic.json', 'CLAUDE.md', '.claude/skills/caustic'])
      assert.ok(!existsSync(join(dir, f)), f);
    assert.equal(readFileSync(join(dir, '.mcp.json'), 'utf8'), '{ "mcpServers": ');
  });
  void it('--dry-run shows the MCP change and writes no MCP file', () => {
    const dir = tmp();
    const r = run(dir, 'init', '--client', 'claude', '--dry-run');
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /would create \.mcp\.json:/);
    assert.match(r.stdout, /\+\s+"caustic": \{/);
    assert.ok(!existsSync(join(dir, '.mcp.json')));
  });
  void it('is idempotent for the MCP file', () => {
    const dir = tmp();
    assert.equal(run(dir, 'init', '--client', 'cursor', '--no-skill').status, 0);
    const first = readFileSync(join(dir, '.cursor/mcp.json'), 'utf8');
    const again = run(dir, 'init', '--client', 'cursor', '--no-skill');
    assert.equal(again.status, 0, again.stderr);
    assert.equal(readFileSync(join(dir, '.cursor/mcp.json'), 'utf8'), first);
    assert.match(again.stdout, /already up to date: \.cursor\/mcp\.json/);
  });
});

void describe('MCP SDK version', () => {
  void it('the version npx installs for caustic mcp is the peer version @caustic-ui/cli declares', () => {
    const pkg: unknown = JSON.parse(readFileSync(join(repo, 'packages/cli/package.json'), 'utf8'));
    const peers =
      typeof pkg === 'object' && pkg !== null && 'peerDependencies' in pkg
        ? pkg.peerDependencies
        : undefined;
    const peer =
      typeof peers === 'object' && peers !== null && '@modelcontextprotocol/sdk' in peers
        ? peers['@modelcontextprotocol/sdk']
        : undefined;
    assert.equal(peer, MCP_SDK_VERSION);
  });
  void it('the commands block names the package, so the commands run without the bin on PATH', () => {
    for (const mode of ['files', 'commands'] as const) {
      const block = causticBlock(mode);
      assert.doesNotMatch(
        block,
        /(^|[\s`])caustic (prompt|info|find|plan|check|docs|show) /m,
        mode,
      );
      assert.match(block, /npx @caustic-ui\/cli prompt/);
    }
  });
});
