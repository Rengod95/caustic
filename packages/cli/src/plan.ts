// `caustic plan "<requirement>"`: a screen composition for a requirement in words. It matches the requirement against the
// recipes, fills each region with the components the recipe suggests (and says which role each one plays), adds the best
// `find` matches the recipe does not cover, and lists the commands to run. Deterministic: lexical matching over the
// catalog, no network, no model.
import type { Catalog, CatalogComponent } from '@caustic-ui/catalog';
import { UsageError } from './args.ts';
import { find, words } from './find.ts';
import { run } from './run.ts';

type PlanComponent = {
  id: string;
  name: string;
  role: string;
  intent: string;
  source: 'recipe' | 'find';
};
type PlanRegion = {
  placement: string;
  purpose: string;
  roles: string[];
  components: PlanComponent[];
};
export type Plan = {
  requirement: string;
  /** The recipe the requirement matched, or null when none was close enough. */
  recipe: { id: string; title: string; intent: string; score: number } | null;
  /** Other recipes that matched a little, best first. */
  alsoRecipes: { id: string; title: string; score: number }[];
  regions: PlanRegion[];
  /** Components from `find` that the recipe's regions do not include (or all matches when no recipe matched). */
  extra: PlanComponent[];
  notes: string[];
  install: { npm: string; add: string; recipe?: string };
  prompts: string[];
  next: string[];
};

/** A recipe must reach this score to be used as the starting layout. */
const MIN_RECIPE_SCORE = 6;
const MAX_PROMPTS = 6;
const MAX_EXTRA = 4;

const wordSet = (...texts: string[]) => new Set(texts.flatMap(words));

function scoreRecipes(
  catalog: Catalog,
  query: string,
): { id: string; title: string; intent: string; score: number }[] {
  const q = [...new Set(words(query))];
  const recipes = Object.values(catalog.recipes);
  const fields = recipes.map((r) => ({
    r,
    head: wordSet(r.id, r.title),
    intent: wordSet(r.intent),
    body: wordSet(...r.regions.map((g) => g.purpose), ...r.notes),
  }));
  const idf = new Map(
    q.map((w) => {
      const df = fields.filter((f) => f.head.has(w) || f.intent.has(w) || f.body.has(w)).length;
      return [w, Math.log(1 + recipes.length / Math.max(df, 1))];
    }),
  );
  return fields
    .map((f) => ({
      id: f.r.id,
      title: f.r.title,
      intent: f.r.intent,
      score:
        Math.round(
          q.reduce(
            (s, w) =>
              s +
              (f.head.has(w) ? 4 : f.intent.has(w) ? 2 : f.body.has(w) ? 1 : 0) * (idf.get(w) ?? 0),
            0,
          ) * 10,
        ) / 10,
    }))
    .filter((r) => r.score > 0)
    .toSorted((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}

/** The role a component plays in a region: the first of its roles the region asks for, else its primary role. */
function roleIn(c: CatalogComponent, regionRoles: readonly string[]): string {
  return (
    c.roles.find((r) => regionRoles.includes(r)) ??
    c.alsoFits.find((r) => regionRoles.includes(r)) ??
    c.roles[0] ??
    '-'
  );
}

const entry = (
  c: CatalogComponent,
  role: string,
  source: PlanComponent['source'],
): PlanComponent => ({ id: c.id, name: c.name, role, intent: c.intent, source });

export function planFor(catalog: Catalog, requirement: string): Plan {
  const requirementText = requirement.trim();
  if (!requirementText)
    throw new UsageError(
      `plan needs a requirement in words: ${run('plan "a settings screen with sections and a save bar"')}`,
    );
  const ranked = scoreRecipes(catalog, requirementText);
  const top = ranked[0] && ranked[0].score >= MIN_RECIPE_SCORE ? ranked[0] : undefined;
  const recipe = top ? catalog.recipes[top.id] : undefined;

  const regions: PlanRegion[] = (recipe?.regions ?? []).map((g) => ({
    placement: g.placement,
    purpose: g.purpose,
    roles: [...g.roles],
    components: g.suggested
      .map((id) => catalog.components[id])
      .filter((c): c is CatalogComponent => Boolean(c))
      .map((c) => entry(c, roleIn(c, g.roles), 'recipe')),
  }));
  const inRecipe = new Set(regions.flatMap((g) => g.components.map((c) => c.id)));
  const found = find(catalog, requirementText, { limit: MAX_EXTRA + inRecipe.size });
  const extra = found.results
    .filter((r) => !inRecipe.has(r.id))
    .slice(0, recipe ? MAX_EXTRA : 6)
    .flatMap((r) => {
      const c = catalog.components[r.id];
      return c ? [entry(c, c.roles[0] ?? '-', 'find')] : [];
    });

  const ids = [
    ...new Set([
      ...regions.flatMap((g) => g.components.map((c) => c.id)),
      ...extra.map((c) => c.id),
    ]),
  ];
  const prompts = [
    ...(top ? [run(`prompt ${top.id}`)] : []),
    ...ids.slice(0, MAX_PROMPTS).map((id) => run(`prompt ${id}`)),
  ];
  // A show line needs at least one component id; a recipe with none chosen gets no such line.
  const next = top
    ? [
        run(`recipes ${top.id}`),
        ...(ids.length ? [run(`show ${ids.slice(0, 4).join(' ')} --depth api`)] : []),
        run('check <files>'),
      ]
    : [run('roles'), run(`find "${requirementText}"`), run('check <files>')];
  return {
    requirement: requirementText,
    recipe: top ? { id: top.id, title: top.title, intent: top.intent, score: top.score } : null,
    alsoRecipes: ranked
      .filter((r) => r.id !== top?.id)
      .slice(0, 2)
      .map((r) => ({ id: r.id, title: r.title, score: r.score })),
    regions,
    extra,
    notes: recipe
      ? [...recipe.notes]
      : [
          'No recipe fits this requirement. Write the regions yourself (placement, purpose, roles), then fill each with the components below.',
        ],
    install: {
      npm: 'npm install @caustic-ui/react @caustic-ui/tokens',
      add: ids.length ? run(`add ${ids.join(' ')}`) : '',
      ...(top ? { recipe: run(`add recipe-${top.id}`) } : {}),
    },
    prompts,
    next,
  };
}

export function planLines(plan: Plan): string[] {
  const L = [`plan for "${plan.requirement}"`];
  if (plan.recipe)
    L.push(`recipe: ${plan.recipe.title} (${plan.recipe.id}): ${plan.recipe.intent}`);
  else L.push('recipe: none close enough');
  if (plan.alsoRecipes.length)
    L.push(`also related: ${plan.alsoRecipes.map((r) => r.id).join(', ')}`);
  for (const g of plan.regions) {
    L.push('', `${g.placement}: ${g.purpose}`, `  roles: ${g.roles.join(', ')}`);
    for (const c of g.components) L.push(`  - ${c.id} (${c.role}): ${c.intent}`);
  }
  if (plan.extra.length) {
    L.push(
      '',
      plan.regions.length ? 'also fits the requirement:' : 'components that fit the requirement:',
    );
    for (const c of plan.extra) L.push(`  - ${c.id} (${c.role}): ${c.intent}`);
  }
  L.push('', 'notes:', ...plan.notes.map((n) => `  - ${n}`));
  L.push('', 'install:', `  ${plan.install.npm}   (import from the package)`);
  if (plan.install.add) L.push(`  ${plan.install.add}   (or copy the sources)`);
  if (plan.install.recipe)
    L.push(`  ${plan.install.recipe}   (the recipe and every component it names)`);
  if (plan.prompts.length) L.push('', 'prompts to run:', ...plan.prompts.map((p) => `  ${p}`));
  L.push('', `next: ${plan.next.join('; ')}`);
  return L;
}
