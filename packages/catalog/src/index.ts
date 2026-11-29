// @caustic-ui/catalog: the routing catalog for agents. The schema and the role taxonomy are the authoring contract;
// loadCatalog() reads the generated dist/catalog.json (pnpm catalog).
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import type { Catalog } from './schema.ts';

export * from './schema.ts';
export * from './roles.ts';

/** Absolute path of the generated catalog.json, resolved through the package exports so it works from the workspace
 *  sources and from an installed package alike. */
export function catalogPath(): string {
  return createRequire(import.meta.url).resolve('@caustic-ui/catalog/catalog.json');
}

/** The top-level keys a catalog has, as the build writes them. The nested shape is what catalog:check verifies. */
const catalogKeys = [
  'version',
  'generatedFrom',
  'roles',
  'placements',
  'components',
  'recipes',
  'tokens',
  'semantic',
  'guide',
] as const;

/** True when a parsed value has every top-level key of a catalog. */
function isCatalog(value: unknown): value is Catalog {
  if (typeof value !== 'object' || value === null) return false;
  for (const key of catalogKeys) if (!Object.hasOwn(value, key)) return false;
  return true;
}

/** The generated catalog. Throws when dist/catalog.json is missing, is not valid JSON, or lacks a top-level key. */
export function loadCatalog(path: string = catalogPath()): Catalog {
  const parsed: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (!isCatalog(parsed)) throw new Error(`${path} is not a catalog: a top-level key is missing`);
  return parsed;
}
export {
  promptFor,
  componentPrompt,
  recipePrompt,
  type Prompt,
  type PromptOptions,
  type SourceFile,
} from './prompt.ts';
export {
  componentMd,
  roleMd,
  recipeMd,
  guideMd,
  tokensMd,
  llmsTxt,
  llmsFullTxt,
  markdownFiles,
  AGENT_HEADER,
} from './markdown.ts';
