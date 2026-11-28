// `caustic prompt <id|recipe>`: one prompt that installs a component or builds a screen. The text comes from
// @caustic/catalog (the same generator the documentation site's "Copy prompt" button uses); this file finds the component
// source to include and prints the result.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { promptFor, type Catalog, type SourceFile } from '@caustic/catalog';
import { closest, UsageError, type Parsed } from './args.ts';

const isFile = (v: unknown): v is { path: string; content: string } =>
  typeof v === 'object' && v !== null && 'path' in v && 'content' in v && typeof v.path === 'string' && typeof v.content === 'string';

/** A registry item: `{ files: [{ path, content }] }`, the shape `caustic add` copies from. */
function readRegistryItem(file: string): SourceFile[] | undefined {
  try {
    const item: unknown = JSON.parse(readFileSync(file, 'utf8'));
    const files = typeof item === 'object' && item !== null && 'files' in item && Array.isArray(item.files) ? item.files.filter(isFile) : [];
    return files.length ? files.map(f => ({ path: f.path, content: f.content })) : undefined;
  } catch {
    return undefined;
  }
}

/** The files of a component folder, without fixtures and tests. */
function readFolder(dir: string, label: string): SourceFile[] | undefined {
  if (!existsSync(dir)) return undefined;
  const names = readdirSync(dir).filter(n => /\.(tsx?|css)$/.test(n) && !/\.(fixture|test)\./.test(n)).sort();
  return names.length ? names.map(n => ({ path: `${label}/${n}`, content: readFileSync(join(dir, n), 'utf8') })) : undefined;
}

/** Parents of a directory, nearest first. */
function* ancestors(start: string): Generator<string> {
  for (let dir = start; ; dir = dirname(dir)) {
    yield dir;
    if (dirname(dir) === dir) return;
  }
}

/** Where the source of one component can come from, in order: a registry item (next to the package, in the project or at
 *  CAUSTIC_REGISTRY), the repository checkout, the installed @caustic/react package. Undefined when none has it. */
export function readComponentSource(id: string, cwd: string): SourceFile[] | undefined {
  const here = dirname(fileURLToPath(import.meta.url));
  const registryDirs = [process.env.CAUSTIC_REGISTRY, ...[here, cwd].flatMap(start => [...ancestors(start)].map(d => join(d, 'registry')))].filter((d): d is string => Boolean(d));
  for (const dir of registryDirs) {
    const item = readRegistryItem(join(dir, `${id}.json`));
    if (item) return item;
  }
  for (const start of [here, cwd]) {
    for (const dir of ancestors(start)) {
      const found = readFolder(join(dir, 'packages/react/src/components', id), `src/components/${id}`);
      if (found) return found;
    }
  }
  try {
    const pkg = createRequire(join(cwd, 'noop.js')).resolve('@caustic/react/package.json');
    return readFolder(join(dirname(pkg), 'src/components', id), `src/components/${id}`);
  } catch {
    return undefined;
  }
}

export function promptCommand(catalog: Catalog, p: Parsed, asJson: boolean): void {
  const id = p.positionals[0];
  if (!id || p.positionals.length > 1) throw new UsageError('prompt needs one component or recipe id: caustic prompt button');
  const noSource = Boolean(p.flags['no-source']);
  const source = noSource || !catalog.components[id] ? undefined : readComponentSource(id, process.cwd());
  const prompt = promptFor(catalog, id, source ? { source } : {});
  if (!prompt) throw new UsageError(`unknown component or recipe "${id}"; to search by need: caustic find "${id}"`, closest(id, [...Object.keys(catalog.components), ...Object.keys(catalog.recipes)]));
  if (asJson) process.stdout.write(`${JSON.stringify({ kind: prompt.kind, id: prompt.id, sourceIncluded: Boolean(source), prompt: prompt.text }, null, 2)}\n`);
  else process.stdout.write(prompt.text);
}
