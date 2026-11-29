// `caustic prompt <id|recipe>`: one prompt that installs a component or builds a screen. The text comes from
// @caustic-ui/catalog (the same generator the documentation site's "Copy prompt" button uses); this file finds the component
// source to include and prints the result.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { promptFor, type Catalog, type SourceFile } from '@caustic-ui/catalog';
import { closest, str, UsageError, type Parsed } from './args.ts';
import { CONFIG_FILE, readConfig, type CausticConfig } from './registry/config.ts';
import { run } from './run.ts';

const isFile = (v: unknown): v is { path: string; content: string } =>
  typeof v === 'object' &&
  v !== null &&
  'path' in v &&
  'content' in v &&
  typeof v.path === 'string' &&
  typeof v.content === 'string';

/** A registry item: `{ files: [{ path, content }] }`, the shape `caustic add` copies from. */
function readRegistryItem(file: string): SourceFile[] | undefined {
  try {
    const item: unknown = JSON.parse(readFileSync(file, 'utf8'));
    const files =
      typeof item === 'object' && item !== null && 'files' in item && Array.isArray(item.files)
        ? item.files.filter(isFile)
        : [];
    return files.length ? files.map((f) => ({ path: f.path, content: f.content })) : undefined;
  } catch {
    return undefined;
  }
}

/** The files of a component folder, without fixtures and tests. */
function readFolder(dir: string, label: string): SourceFile[] | undefined {
  if (!existsSync(dir)) return undefined;
  const names = readdirSync(dir)
    .filter((n) => /\.(tsx?|css)$/.test(n) && !/\.(fixture|test)\./.test(n))
    .toSorted();
  return names.length
    ? names.map((n) => ({ path: `${label}/${n}`, content: readFileSync(join(dir, n), 'utf8') }))
    : undefined;
}

/** Parents of a directory, nearest first. */
function* ancestors(start: string): Generator<string> {
  for (let dir = start; ; dir = dirname(dir)) {
    yield dir;
    if (dirname(dir) === dir) return;
  }
}

const TEXT_FILE = /\.(tsx?|css)$/;

/** caustic.json of the app. A file that exists but cannot be read or parsed is an error that names it, not a missing file. */
function readOwnConfig(id: string, cwd: string): CausticConfig | undefined {
  if (!existsSync(join(cwd, CONFIG_FILE))) return undefined;
  try {
    return readConfig(cwd);
  } catch (e) {
    throw new UsageError(
      `${e instanceof Error ? e.message : String(e)}; fix it, or remove it to read ${id} from the package source`,
    );
  }
}

/** The app's own copy: the files `caustic add` wrote, found through caustic.json (its `dir` and the recorded file paths). */
function readInstalled(id: string, cwd: string): SourceFile[] | undefined {
  const config = readOwnConfig(id, cwd);
  if (!config) return undefined;
  const recorded = Object.keys(config.installed[id]?.files ?? {}).filter(
    (f) => TEXT_FILE.test(f) && !/\.(fixture|test)\./.test(f),
  );
  const files = recorded.length
    ? recorded
    : readdirSafe(join(cwd, config.dir, 'components', id)).map((n) => `components/${id}/${n}`);
  const found = files
    .filter((f) => existsSync(join(cwd, config.dir, f)))
    .toSorted()
    .map((f) => ({
      path: toPosix(join(config.dir, f)),
      content: readFileSync(join(cwd, config.dir, f), 'utf8'),
    }));
  return found.length ? found : undefined;
}

const toPosix = (p: string) => p.split('\\').join('/');
const readdirSafe = (dir: string): string[] =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((n) => TEXT_FILE.test(n) && !/\.(fixture|test)\./.test(n))
        .toSorted()
    : [];

/** The component folder of the source that ships with the package: the repository checkout this CLI runs from, or an
 *  installed @caustic-ui/react that includes src/. */
function readBundled(id: string, cwd: string): SourceFile[] | undefined {
  const here = dirname(fileURLToPath(import.meta.url));
  for (const dir of ancestors(here)) {
    const found = readFolder(
      join(dir, 'packages/react/src/components', id),
      `src/components/${id}`,
    );
    if (found) return found;
  }
  try {
    const pkg = createRequire(join(cwd, 'noop.js')).resolve('@caustic-ui/react/package.json');
    return readFolder(join(dirname(pkg), 'src/components', id), `src/components/${id}`);
  } catch {
    return undefined;
  }
}

/** A built registry folder (`<dir>/<id>.json`), given with --registry or CAUSTIC_REGISTRY. A file: URL works too. */
function readRegistryDir(
  id: string,
  registry: string | undefined,
  cwd: string,
): SourceFile[] | undefined {
  if (!registry || /^https?:/.test(registry)) return undefined;
  const dir = registry.startsWith('file:') ? fileURLToPath(registry) : resolve(cwd, registry);
  return readRegistryItem(join(dir, `${id}.json`));
}

/** Where the source of one component comes from, in order: the app's own copy (caustic.json says where `caustic add` put
 *  it), the source that ships with the package, a registry folder (`--registry <dir>` or CAUSTIC_REGISTRY). Undefined when
 *  none has it. */
export function readComponentSource(
  id: string,
  cwd: string,
  registry?: string,
): SourceFile[] | undefined {
  return (
    readInstalled(id, cwd) ??
    readBundled(id, cwd) ??
    readRegistryDir(id, registry ?? process.env.CAUSTIC_REGISTRY, cwd)
  );
}

export function promptCommand(catalog: Catalog, p: Parsed, asJson: boolean): void {
  const id = p.positionals[0];
  if (!id || p.positionals.length > 1)
    throw new UsageError(`prompt needs one component or recipe id: ${run('prompt button')}`);
  const noSource = Boolean(p.flags['no-source']);
  const source =
    noSource || !catalog.components[id]
      ? undefined
      : readComponentSource(id, process.cwd(), str(p.flags.registry));
  const prompt = promptFor(catalog, id, source ? { source } : {});
  if (!prompt)
    throw new UsageError(
      `unknown component or recipe "${id}"; to search by need: ${run(`find "${id}"`)}`,
      closest(id, [...Object.keys(catalog.components), ...Object.keys(catalog.recipes)]),
    );
  if (asJson)
    process.stdout.write(
      `${JSON.stringify({ kind: prompt.kind, id: prompt.id, sourceIncluded: Boolean(source), prompt: prompt.text }, null, 2)}\n`,
    );
  else process.stdout.write(prompt.text);
}
