// What `caustic show` and the MCP `component_info` tool return for one component, shared by cli.ts and mcp.ts.
import type { Catalog, CatalogComponent, CatalogPart } from '@caustic-ui/catalog';
import { closest, UsageError } from './args.ts';
import { run } from './run.ts';

export const DEPTHS = ['brief', 'api', 'full'] as const;
export type Depth = (typeof DEPTHS)[number];

export function component(catalog: Catalog, idOrName: string): CatalogComponent {
  const byId = catalog.components[idOrName];
  if (byId) return byId;
  const lower = idOrName.toLowerCase();
  const byName = Object.values(catalog.components).find(
    (c) => c.name.toLowerCase() === lower || c.exports.some((e) => e.toLowerCase() === lower),
  );
  if (byName) return byName;
  const ids = Object.keys(catalog.components);
  throw new UsageError(
    `unknown component "${idOrName}"; to search by need: ${run(`find "${idOrName}"`)}`,
    closest(idOrName, [...ids, ...Object.values(catalog.components).map((c) => c.name)])
      .map(
        (n) =>
          catalog.components[n]?.id ??
          Object.values(catalog.components).find((c) => c.name === n)?.id ??
          n,
      )
      .filter((v, i, a) => a.indexOf(v) === i),
  );
}

/** The brief fields that every depth of showData returns; the api and full depths add to them. */
type ComponentBrief = Pick<
  CatalogComponent,
  'id' | 'name' | 'category' | 'intent' | 'roles' | 'alsoFits' | 'placement' | 'import'
> & {
  parts: Pick<CatalogPart, 'name' | 'slot' | 'el' | 'parent'>[];
};

export function showData(c: CatalogComponent, depth: Depth): ComponentBrief {
  const brief = {
    id: c.id,
    name: c.name,
    category: c.category,
    intent: c.intent,
    roles: c.roles,
    alsoFits: c.alsoFits,
    placement: c.placement,
    import: c.import,
    parts: c.parts.map((p) => ({
      name: p.name,
      slot: p.slot,
      el: p.el,
      ...(p.parent ? { parent: p.parent } : {}),
    })),
  };
  if (depth === 'brief') return brief;
  const api = {
    ...brief,
    exports: c.exports,
    exportProps: c.exportProps,
    props: Object.fromEntries(
      Object.entries(c.props).map(([k, v]) => [
        k,
        {
          type: v.type,
          ...(v.default !== undefined ? { default: v.default } : {}),
          required: v.required,
          ...(v.values ? { values: v.values } : {}),
          ...(v.deprecated ? { deprecated: true } : {}),
        },
      ]),
    ),
    variants: Object.fromEntries(
      Object.entries(c.variants).map(([k, v]) => [
        k,
        { values: v.values, default: v.default, owner: v.owner },
      ]),
    ),
    ...(c.sizes ? { sizes: c.sizes } : {}),
    events: c.events,
    a11y: { labelRequired: c.a11y.labelRequired },
    flags: c.flags,
  };
  if (depth === 'api') return api;
  return c;
}
