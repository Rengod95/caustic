// Recipe items of the registry: `recipe-<id>` carries the recipe as one markdown file (`recipes/<id>.md`) and lists the
// components of its regions as registry dependencies, so `caustic add recipe-<id>` copies the whole set. Read from the
// generated catalog (packages/catalog/dist/catalog.json), so run `pnpm catalog` first.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Catalog } from '../../catalog/src/schema.ts';
import { recipeMd } from '../../catalog/src/markdown.ts';
import { FORMAT_VERSION, sha256, type RegistryItem } from '../../cli/src/registry/item.ts';
import { root } from './paths.ts';

/** Markdown links to component files do not resolve once the file sits in the app; keep the id as plain text. */
const unlink = (md: string) => md.replace(/\[([^\]]+)\]\(\.\.\/components\/[^)]+\)/g, '$1');

export function recipeItems(componentIds: ReadonlySet<string>, version: string): RegistryItem[] {
  const catalog: Catalog = JSON.parse(readFileSync(join(root, 'packages/catalog/dist/catalog.json'), 'utf8'));
  return Object.values(catalog.recipes).map(r => {
    const content = unlink(recipeMd(catalog, r.id));
    const used = [...new Set(r.regions.flatMap(g => g.suggested))].filter(id => componentIds.has(id)).toSorted();
    return {
      formatVersion: FORMAT_VERSION,
      id: `recipe-${r.id}`,
      kind: 'recipe',
      title: `${r.title} (screen recipe)`,
      version,
      files: [{ path: `recipes/${r.id}.md`, content, sha256: sha256(content) }],
      dependencies: {},
      registryDependencies: used,
    };
  });
}
