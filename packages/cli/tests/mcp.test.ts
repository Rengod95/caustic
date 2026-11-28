// `caustic mcp`: the stdio server answers list, find, info, prompt, tokens, check and plan.
//   pnpm -s test:check
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const repo = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const bin = join(repo, 'packages/cli/src/bin.ts');
const fixture = join(repo, 'packages/cli/tests/check/fixtures');

let client: Client;
before(async () => {
  client = new Client({ name: 'test', version: '0.0.0' });
  await client.connect(new StdioClientTransport({ command: process.execPath, args: ['--import', 'tsx', bin, 'mcp'], cwd: repo, stderr: 'ignore' }));
});
after(async () => { await client.close(); });

async function call(name: string, args: Record<string, unknown>): Promise<{ isError: boolean; data: any }> {
  const r = await client.callTool({ name, arguments: args });
  const first = Array.isArray(r.content) ? r.content[0] : undefined;
  const body = first && first.type === 'text' ? first.text : '';
  const isError = r.isError === true;
  return { isError, data: isError ? body : JSON.parse(body) };
}

describe('caustic mcp', () => {
  it('lists the tools', async () => {
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map(t => t.name).sort(), ['check', 'component_info', 'find_components', 'list_components', 'plan', 'prompt', 'tokens']);
  });
  it('lists and finds components', async () => {
    const all = await call('list_components', {});
    assert.ok(all.data.some((c: { id: string }) => c.id === 'button'));
    const found = await call('find_components', { need: 'pick one of a few modes', limit: 3 });
    assert.equal(found.data.results.length, 3);
  });
  it('returns component info and reports unknown ids as tool errors', async () => {
    const info = await call('component_info', { id: 'button', depth: 'api' });
    assert.equal(info.data.id, 'button');
    assert.ok(info.data.props);
    const bad = await call('component_info', { id: 'nope-nope' });
    assert.equal(bad.isError, true);
    assert.match(bad.data, /unknown component/);
  });
  it('builds a prompt, tokens, a plan', async () => {
    const prompt = await call('prompt', { id: 'agent-session' });
    assert.equal(prompt.data.kind, 'recipe');
    const names = await call('tokens', { group: 'radius' });
    assert.ok(names.data.names.length > 0);
    const values = await call('tokens', { values: true, group: 'text', theme: 'dark' });
    assert.ok(Object.values<{ dark: unknown }>(values.data.tokens).every(t => t.dark));
    const plan = await call('plan', { requirement: 'an analytics dashboard with filters' });
    assert.equal(plan.data.recipe.id, 'analytics-dashboard');
  });
  it('checks files', async () => {
    const r = await call('check', { files: [fixture], rules: ['token-unknown-class'] });
    assert.ok(r.data.summary.files > 0);
    assert.ok(Array.isArray(r.data.findings));
    assert.equal((await call('check', { files: [] })).isError, true);
  });
});
