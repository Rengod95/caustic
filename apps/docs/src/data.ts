/// <reference types="vite/client" />
// Everything the docs read: the routing catalog (components, categories, usage), fixtures (lazy) and the navigation model.
// The catalog is the generated packages/catalog/dist/catalog.json, read here as plain data.
import catalogJson from '../../../packages/catalog/dist/catalog.json';
import type { Catalog, CatalogComponent, CatalogProp, CatalogSlot } from '../../../packages/catalog/src/schema.ts';
import type { SourceFile } from '../../../packages/catalog/src/prompt.ts';
import type { Fixture } from '../../../packages/react/src/lib/fixture.ts';

export type { Catalog, CatalogComponent, CatalogProp, CatalogSlot };
type CatalogEvent = CatalogComponent['events'][string];
type CatalogExample = CatalogComponent['examples'][number];

// ───────────────────────── Shape check
// A light structural check of the fields the docs read. The catalog build (catalog:check) guarantees the rest.

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isStrings = (v: unknown): v is string[] => Array.isArray(v) && v.every(x => typeof x === 'string');
const isProp = (v: unknown): v is CatalogProp =>
  isRecord(v) && typeof v.type === 'string' && typeof v.required === 'boolean' && typeof v.description === 'string'
  && (v.values === undefined || isStrings(v.values)) && (v.deprecated === undefined || typeof v.deprecated === 'boolean');
const isSlot = (v: unknown): v is CatalogSlot =>
  isRecord(v) && typeof v.slot === 'string' && typeof v.dataSlot === 'string' && typeof v.el === 'string'
  && typeof v.optional === 'boolean' && (v.parent === undefined || typeof v.parent === 'string');
const isEvent = (v: unknown): v is CatalogEvent => isRecord(v) && typeof v.payload === 'string' && typeof v.when === 'string' && typeof v.owner === 'string';
const isExample = (v: unknown): v is CatalogExample =>
  isRecord(v) && typeof v.id === 'string' && typeof v.title === 'string' && (v.code === undefined || typeof v.code === 'string');
const isEntry = (v: unknown): v is CatalogComponent =>
  isRecord(v) && typeof v.id === 'string' && typeof v.name === 'string' && typeof v.category === 'string'
  && typeof v.intent === 'string' && typeof v.el === 'string'
  && isStrings(v.guidance) && isStrings(v.keywords) && isStrings(v.pointer) && isStrings(v.usedBy)
  && isRecord(v.props) && Object.values(v.props).every(isProp)
  && isRecord(v.events) && Object.values(v.events).every(isEvent)
  && isRecord(v.keyboard) && Object.values(v.keyboard).every(k => typeof k === 'string')
  && isRecord(v.a11y) && typeof v.a11y.labelRequired === 'boolean' && isStrings(v.a11y.notes)
  && Array.isArray(v.slots) && v.slots.every(isSlot)
  && Array.isArray(v.examples) && v.examples.every(isExample);

function isCatalog(v: unknown): v is Catalog {
  return isRecord(v) && typeof v.version === 'string'
    && isRecord(v.roles) && isRecord(v.placements) && isRecord(v.recipes) && isRecord(v.tokens)
    && isRecord(v.components) && Object.values(v.components).every(isEntry);
}

const raw: unknown = catalogJson;
if (!isCatalog(raw)) throw new Error('packages/catalog/dist/catalog.json does not match the catalog shape. Rebuild it with the catalog build.');
export const catalog: Catalog = raw;

// ───────────────────────── Components

export const components: Record<string, CatalogComponent> = catalog.components;

const entries = Object.values(components).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
export const componentIds: string[] = entries.map(e => e.id);
export const categoryNames: string[] = [...new Set(entries.map(e => e.category))];

export const categoryGroup: Record<string, string> = {
  primitive: 'Components', form: 'Forms', overlay: 'Overlays', navigation: 'Navigation', data: 'Data & feedback',
  card: 'Cards', list: 'Lists', agent: 'Agent', canvas: 'Canvas', inspector: 'Inspector', structure: 'Structure & tokens',
};
export const groupOrder: string[] = ['Components', 'Cards', 'Lists', 'Forms', 'Overlays', 'Navigation', 'Data & feedback', 'Agent', 'Canvas', 'Inspector', 'Structure & tokens'];

/** Nav group of a component: its catalog category. */
export function groupOf(entry: CatalogComponent): string {
  return categoryGroup[entry.category] ?? 'Components';
}

export const componentGroups: { title: string; items: CatalogComponent[] }[] = groupOrder.map(title => ({
  title,
  items: entries.filter(e => groupOf(e) === title),
})).filter(g => g.items.length > 0);

/** Reverse composition: which components render this one (each entry's usedBy). */
export const usedBy: Record<string, string[]> = Object.fromEntries(entries.map(e => [e.id, e.usedBy]));

// ───────────────────────── Fixtures (lazy)

const loaders = import.meta.glob<{ default: Fixture }>('../../../packages/react/src/components/*/*.fixture.tsx');
const cache = new Map<string, Promise<Fixture | undefined>>();
export function loadFixture(id: string): Promise<Fixture | undefined> {
  let p = cache.get(id);
  if (!p) {
    const load = loaders[`../../../packages/react/src/components/${id}/${id}.fixture.tsx`];
    p = load ? load().then(m => m.default) : Promise.resolve(undefined);
    cache.set(id, p);
  }
  return p;
}

export const foundationPages: readonly [{ readonly slug: "color"; readonly title: "Color ramps" }, { readonly slug: "semantic"; readonly title: "Semantic colors" }, { readonly slug: "contrast"; readonly title: "Contrast" }, { readonly slug: "typography"; readonly title: "Typography" }, { readonly slug: "space"; readonly title: "Space" }, { readonly slug: "radius"; readonly title: "Radius" }, { readonly slug: "sizes"; readonly title: "Sizes" }, { readonly slug: "elevation"; readonly title: "Elevation" }, { readonly slug: "materials"; readonly title: "Materials" }, { readonly slug: "motion"; readonly title: "Motion" }, { readonly slug: "icons"; readonly title: "Icons" }] = [
  { slug: 'color', title: 'Color ramps' },
  { slug: 'semantic', title: 'Semantic colors' },
  { slug: 'contrast', title: 'Contrast' },
  { slug: 'typography', title: 'Typography' },
  { slug: 'space', title: 'Space' },
  { slug: 'radius', title: 'Radius' },
  { slug: 'sizes', title: 'Sizes' },
  { slug: 'elevation', title: 'Elevation' },
  { slug: 'materials', title: 'Materials' },
  { slug: 'motion', title: 'Motion' },
  { slug: 'icons', title: 'Icons' },
] as const;
export type FoundationSlug = (typeof foundationPages)[number]['slug'];

// ───────────────────────── Component source (lazy), for the prompt

const sourceLoaders = import.meta.glob<string>('../../../packages/react/src/components/*/*.{ts,tsx}', { query: '?raw', import: 'default' });

/** The files of one component without fixtures and tests, paths as `src/components/<id>/<file>`. */
export async function loadSource(id: string): Promise<SourceFile[]> {
  const prefix = `../../../packages/react/src/components/${id}/`;
  const names = Object.keys(sourceLoaders).filter(k => k.startsWith(prefix) && !/\.(fixture|test)\./.test(k)).sort();
  return Promise.all(names.map(async k => ({ path: `src/components/${id}/${k.slice(prefix.length)}`, content: await sourceLoaders[k]?.() ?? '' })));
}
