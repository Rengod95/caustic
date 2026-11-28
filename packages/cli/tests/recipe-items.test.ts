// Recipes as registry items: `caustic add recipe-<id>` installs the recipe file and every component it names.
//   pnpm -s test:check
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { parseArgs } from '../src/args.ts';
import { REGISTRY_COMMANDS, INIT_FLAGS, initProject, registryCommand } from '../src/registry/commands.ts';
import { parseIndex, parseItem } from '../src/registry/item.ts';
import { testCatalog } from './check/cli.ts';

const here = dirname(fileURLToPath(import.meta.url));
const builtRegistry = join(here, '../../../apps/docs/public/registry');
const catalog = testCatalog();

async function add(app: string, ...ids: string[]): Promise<{ items: string[] }> {
  const chunks: string[] = [];
  const write = process.stdout.write.bind(process.stdout);
  process.stdout.write = (chunk: string | Uint8Array) => { chunks.push(String(chunk)); return true; };
  try {
    const p = parseArgs([...ids, '--cwd', app, '--json'], ['json', ...REGISTRY_COMMANDS.add.bools], [...REGISTRY_COMMANDS.add.values]);
    assert.equal(await registryCommand('add', p), 0);
  } finally { process.stdout.write = write; }
  return JSON.parse(chunks.join(''));
}

describe('recipe registry items', () => {
  it('exist for every catalog recipe and parse', () => {
    const index = parseIndex(JSON.parse(readFileSync(join(builtRegistry, 'index.json'), 'utf8')));
    for (const id of Object.keys(catalog.recipes)) {
      const entry = index.items.find(i => i.id === `recipe-${id}`);
      assert.equal(entry?.kind, 'recipe', id);
      const item = parseItem(JSON.parse(readFileSync(join(builtRegistry, `recipe-${id}.json`), 'utf8')));
      assert.equal(item.files[0]?.path, `recipes/${id}.md`);
      const suggested = new Set(catalog.recipes[id].regions.flatMap((g: { suggested: string[] }) => g.suggested).filter((s: string) => catalog.components[s]));
      assert.deepEqual(new Set(item.registryDependencies), suggested);
    }
  });
  it('caustic add recipe-<id> installs the recipe and its components', async () => {
    const app = mkdtempSync(join(tmpdir(), 'caustic-recipe-'));
    try {
      writeFileSync(join(app, 'package.json'), '{}');
      const p = parseArgs(['--cwd', app, '--registry', builtRegistry], ['json', 'force', ...INIT_FLAGS.bools], [...INIT_FLAGS.values]);
      await initProject(p, app);
      const r = await add(app, 'recipe-agent-session');
      for (const id of ['recipe-agent-session', 'message', 'composer', 'tool-call', 'button']) assert.ok(r.items.includes(id), id);
      assert.ok(existsSync(join(app, 'caustic/recipes/agent-session.md')));
      assert.ok(existsSync(join(app, 'caustic/components/message/message.tsx')));
    } finally { rmSync(app, { recursive: true, force: true }); }
  });
});
