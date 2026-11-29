// `caustic plan`: recipe match, regions with roles, install and prompt commands; deterministic.
//   pnpm -s test:check
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { planFor, planLines } from '../src/plan.ts';
import { testCatalog } from './check/cli.ts';

const here = dirname(fileURLToPath(import.meta.url));
const bin = join(here, '../src/bin.ts');
const catalog = testCatalog();
const run = (...args: string[]) =>
  spawnSync(process.execPath, ['--import', 'tsx', bin, ...args], {
    encoding: 'utf8',
    cwd: join(here, '../../..'),
  });

void describe('planFor', () => {
  void it('matches a recipe and fills its regions with components and roles', () => {
    const plan = planFor(catalog, 'a dashboard with charts and filters');
    assert.equal(plan.recipe?.id, 'analytics-dashboard');
    assert.ok(plan.regions.length > 0);
    for (const g of plan.regions)
      for (const c of g.components) {
        assert.ok(catalog.components[c.id], c.id);
        assert.ok(c.role.length > 0);
      }
    assert.match(plan.install.add, /^npx @caustic-ui\/cli add /);
    assert.ok(plan.prompts.includes('npx @caustic-ui/cli prompt analytics-dashboard'));
    assert.ok(plan.prompts.every((p) => /^npx @caustic-ui\/cli prompt [a-z0-9-]+$/.test(p)));
  });
  void it('picks the recipe that fits each requirement', () => {
    assert.equal(
      planFor(catalog, 'chat with an agent that runs tools and asks for approval').recipe?.id,
      'agent-session',
    );
    assert.equal(
      planFor(catalog, 'edit a design on a canvas with layers and properties').recipe?.id,
      'design-editor',
    );
  });
  void it('falls back to find results when no recipe fits', () => {
    const plan = planFor(catalog, 'a login form');
    assert.equal(plan.recipe, null);
    assert.equal(plan.regions.length, 0);
    assert.ok(plan.extra.length > 0);
    assert.match(planLines(plan).join('\n'), /recipe: none close enough/);
  });
  void it('gives a recipe with no component chosen no show line with an empty id', () => {
    const bare = { ...catalog, components: {} };
    const plan = planFor(bare, 'an analytics dashboard with filters');
    assert.equal(plan.recipe?.id, 'analytics-dashboard');
    assert.equal(plan.regions.flatMap((g) => g.components).length, 0);
    const text = planLines(plan).join('\n');
    assert.doesNotMatch(text, /@caustic-ui\/cli show/);
    assert.doesNotMatch(text, /--depth api/);
    assert.match(
      text,
      /next: npx @caustic-ui\/cli recipes analytics-dashboard; npx @caustic-ui\/cli check <files>/,
    );
  });
  void it('is deterministic', () => {
    assert.deepEqual(
      planFor(catalog, 'settings with a save bar'),
      planFor(catalog, 'settings with a save bar'),
    );
  });
  void it('rejects an empty requirement', () => {
    assert.throws(() => planFor(catalog, '  '), /needs a requirement/);
  });
});

void describe('caustic plan (CLI)', () => {
  void it('prints text by default and JSON with --json', () => {
    const text = run('plan', 'an analytics dashboard with filters');
    assert.equal(text.status, 0, text.stderr);
    assert.match(text.stdout, /recipe: .*analytics-dashboard/);
    assert.match(text.stdout, /prompts to run:/);
    const json = run('plan', 'an analytics dashboard with filters', '--json');
    assert.equal(JSON.parse(json.stdout).recipe.id, 'analytics-dashboard');
  });
  void it('exits 1 without a requirement', () => {
    assert.equal(run('plan').status, 1);
  });
});
