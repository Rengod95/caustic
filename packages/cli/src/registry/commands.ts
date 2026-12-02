// `caustic init | add | diff | update`: copy Caustic components from a registry into the app and keep them current.
// Everything the commands write is tracked in caustic.json (version and a sha256 per file), so `update` can tell a file the
// app has edited from one it has not.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, isAbsolute, join, posix, relative, resolve } from 'node:path';
import { closest, str, UsageError, type Parsed } from '../args.ts';
import {
  CONFIG_FILE,
  ConfigError,
  DEFAULT_REGISTRY,
  readConfig,
  writeConfig,
  type CausticConfig,
} from './config.ts';
import { fileBytes, RegistryFormatError, sha256, type RegistryItem } from './item.ts';
import { rewriteImports, unifiedDiff } from './rewrite.ts';
import { openRegistry, RegistryUnavailableError, type RegistrySource } from './source.ts';
import {
  clearAuth,
  maskToken,
  readAuth,
  resolveAuthToken,
  resolveProRegistry,
  writeAuth,
} from './auth.ts';
import { run } from '../run.ts';

export const REGISTRY_COMMANDS = {
  add: { bools: ['force', 'install'], values: ['cwd', 'registry'] },
  diff: { bools: [], values: ['cwd', 'registry'] },
  update: { bools: ['force', 'dry-run', 'install'], values: ['cwd', 'registry'] },
} as const;

export const AUTH_COMMANDS = {
  login: { bools: [], values: ['registry'] },
  logout: { bools: [], values: [] },
} as const;

/** Extra init flags for caustic.json (init itself lives in cli.ts because it also installs the skill). */
export const INIT_FLAGS = {
  bools: ['no-skill'],
  values: ['target', 'alias', 'css', 'registry', 'cwd'],
} as const;

const out = (lines: string[]) => process.stdout.write(`${lines.join('\n')}\n`);
const json = (v: unknown) => process.stdout.write(`${JSON.stringify(v, null, 2)}\n`);
const toPosix = (p: string) => p.split('\\').join('/');
const TEXT = /\.(tsx?|jsx?|mts|cts)$/;

// ---- init ----

async function detectAlias(cwd: string, dir: string): Promise<string> {
  const path = join(cwd, 'tsconfig.json');
  if (!existsSync(path)) return '';
  const ts = (await import('typescript')).default;
  const parsed = ts.readConfigFile(path, (file) => ts.sys.readFile(file));
  const paths: unknown = parsed.config?.compilerOptions?.paths;
  if (typeof paths !== 'object' || paths === null) return '';
  const baseUrl: unknown = parsed.config?.compilerOptions?.baseUrl;
  const base = typeof baseUrl === 'string' ? baseUrl : '.';
  for (const [key, value] of Object.entries(paths)) {
    if (
      !key.endsWith('/*') ||
      !Array.isArray(value) ||
      typeof value[0] !== 'string' ||
      !value[0].endsWith('/*')
    )
      continue;
    const target = posix.normalize(posix.join(toPosix(base), value[0].slice(0, -2)));
    const prefix = target === '.' ? '' : target;
    if (prefix === '' || dir === prefix || dir.startsWith(`${prefix}/`)) {
      const rest = prefix === '' ? dir : dir.slice(prefix.length).replace(/^\//, '');
      return `${key.slice(0, -2)}${rest ? `/${rest}` : ''}`;
    }
  }
  return '';
}

export type InitResult = { path: string; created: boolean; config: CausticConfig };

/** Writes caustic.json. The folder, alias and CSS entry default to what the app already has. */
export async function initProject(p: Parsed, cwd: string): Promise<InitResult> {
  const path = join(cwd, CONFIG_FILE);
  if (existsSync(path) && !p.flags.force)
    throw new UsageError(
      `${CONFIG_FILE} already exists; pass --force to replace it (the record of installed items is kept)`,
    );
  let previous: CausticConfig | undefined;
  try {
    previous = readConfig(cwd);
  } catch {
    previous = undefined;
  }
  const hasSrc = existsSync(join(cwd, 'src'));
  const dir = toPosix(str(p.flags.target) ?? (hasSrc ? 'src/caustic' : 'caustic')).replace(
    /\/$/,
    '',
  );
  const alias = str(p.flags.alias) ?? (await detectAlias(cwd, dir));
  const cssCandidates = [
    'src/index.css',
    'src/app/globals.css',
    'app/globals.css',
    'src/styles.css',
    'src/globals.css',
    'styles/globals.css',
    'src/style.css',
  ];
  const css = toPosix(
    str(p.flags.css) ??
      cssCandidates.find((c) => existsSync(join(cwd, c))) ??
      (hasSrc ? 'src/index.css' : 'globals.css'),
  );
  const config: CausticConfig = {
    formatVersion: 1,
    registry: str(p.flags.registry) ?? DEFAULT_REGISTRY,
    dir,
    alias,
    css,
    installed: previous?.installed ?? {},
  };
  writeConfig(cwd, config);
  return { path, created: true, config };
}

// ---- shared ----

type Context = {
  cwd: string;
  config: CausticConfig;
  source: RegistrySource;
  proSource: () => RegistrySource;
  asJson: boolean;
};

function resolveLocation(cwd: string, raw: string): string {
  return /^(https?|file):/.test(raw) || isAbsolute(raw) ? raw : resolve(cwd, raw);
}

function context(p: Parsed): Context {
  const cwd = resolve(str(p.flags.cwd) ?? '.');
  const config = readConfig(cwd);
  const token = resolveAuthToken();
  const explicitRegistry = str(p.flags.registry);
  const location = explicitRegistry ?? process.env.CAUSTIC_REGISTRY ?? config.registry;
  let cachedPro: RegistrySource | undefined;
  return {
    cwd,
    config,
    source: openRegistry(resolveLocation(cwd, location), { token }),
    proSource: () => {
      if (!cachedPro) {
        const proLoc = resolveProRegistry(explicitRegistry);
        cachedPro = openRegistry(resolveLocation(cwd, proLoc), { token: resolveAuthToken() });
      }
      return cachedPro;
    },
    asJson: Boolean(p.flags.json),
  };
}

type Materialized = { path: string; abs: string; bytes: Buffer; hash: string };

/** The files of an item as they are written into the app. */
function materialize(ctx: Context, item: RegistryItem): Materialized[] {
  return item.files.map((file) => {
    const abs = join(ctx.cwd, ctx.config.dir, file.path);
    const bytes =
      file.encoding === 'base64' || !TEXT.test(file.path)
        ? fileBytes(file)
        : Buffer.from(rewriteImports(file.content, file.path, ctx.config.alias), 'utf8');
    return { path: file.path, abs, bytes, hash: sha256(bytes) };
  });
}

const PRO_PREFIX = 'pro/';
const isProId = (id: string) => id.startsWith(PRO_PREFIX);
const bareProId = (id: string) => id.slice(PRO_PREFIX.length);

async function fetchInstalledItem(ctx: Context, id: string): Promise<RegistryItem> {
  if (!isProId(id)) return ctx.source.item(id);
  const item = await ctx.proSource().item(bareProId(id));
  return { ...item, id };
}

/** The ids to install, dependencies first. Ids already in `skip` (installed) are not visited again. */
async function resolveItems(
  ctx: Context,
  ids: string[],
  skip: ReadonlySet<string>,
): Promise<RegistryItem[]> {
  const seen = new Set<string>();
  const order: RegistryItem[] = [];
  let coreKnown: string[] | undefined;
  let proKnown: string[] | undefined;

  const ensureCoreKnown = async (): Promise<string[]> => {
    if (!coreKnown) coreKnown = (await ctx.source.index()).items.map((i) => i.id);
    return coreKnown;
  };
  const ensureProKnown = async (): Promise<string[]> => {
    if (!proKnown) proKnown = (await ctx.proSource().index()).items.map((i) => i.id);
    return proKnown;
  };

  const visit = async (id: string, requested: boolean, fromPro: boolean): Promise<void> => {
    let resolvedKey = id;
    let fetchFromPro = false;
    let bareId = id;

    if (isProId(id)) {
      fetchFromPro = true;
      bareId = bareProId(id);
      const known = await ensureProKnown();
      if (!known.includes(bareId))
        throw new UsageError(
          `unknown Pro registry item "${id}"`,
          closest(bareId, known).map((k) => `${PRO_PREFIX}${k}`),
        );
    } else if (fromPro) {
      const pKnown = await ensureProKnown();
      if (pKnown.includes(id)) {
        fetchFromPro = true;
        resolvedKey = `${PRO_PREFIX}${id}`;
      } else {
        const cKnown = await ensureCoreKnown();
        if (!cKnown.includes(id))
          throw new UsageError(`unknown registry item "${id}"`, closest(id, cKnown));
      }
    } else {
      const cKnown = await ensureCoreKnown();
      if (!cKnown.includes(id))
        throw new UsageError(`unknown registry item "${id}"`, closest(id, cKnown));
    }

    if (seen.has(resolvedKey) || (!requested && skip.has(resolvedKey))) return;
    seen.add(resolvedKey);

    const item = fetchFromPro ? await ctx.proSource().item(bareId) : await ctx.source.item(bareId);
    await eachSequentially(item.registryDependencies, (dep) => visit(dep, false, fetchFromPro));
    order.push(fetchFromPro ? { ...item, id: resolvedKey } : item);
  };

  await eachSequentially(ids, (id) => visit(id, true, isProId(id)));
  return order;
}

type Pkg = {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
};

function missingPackages(cwd: string, items: RegistryItem[]): { name: string; version: string }[] {
  let pkg: Pkg = {};
  try {
    pkg = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'));
  } catch {
    pkg = {};
  }
  const have = new Set([
    ...Object.keys(pkg.dependencies ?? {}),
    ...Object.keys(pkg.devDependencies ?? {}),
    ...Object.keys(pkg.peerDependencies ?? {}),
  ]);
  const wanted = new Map<string, string>();
  for (const item of items)
    for (const [name, version] of Object.entries(item.dependencies))
      if (!have.has(name)) wanted.set(name, version);
  return [...wanted]
    .toSorted(([a], [b]) => a.localeCompare(b))
    .map(([name, version]) => ({ name, version }));
}

function installCommand(cwd: string, packages: { name: string; version: string }[]): string[] {
  const specs = packages.map((p) => `${p.name}@${p.version}`);
  if (existsSync(join(cwd, 'pnpm-lock.yaml')) || existsSync(join(cwd, 'pnpm-workspace.yaml')))
    return ['pnpm', 'add', ...specs];
  if (existsSync(join(cwd, 'yarn.lock'))) return ['yarn', 'add', ...specs];
  if (existsSync(join(cwd, 'bun.lock')) || existsSync(join(cwd, 'bun.lockb')))
    return ['bun', 'add', ...specs];
  return ['npm', 'install', ...specs];
}

function write(file: Materialized) {
  mkdirSync(dirname(file.abs), { recursive: true });
  writeFileSync(file.abs, file.bytes);
}

const readIfExists = (abs: string): Buffer | undefined =>
  existsSync(abs) ? readFileSync(abs) : undefined;
const sameBytes = (a: Buffer | undefined, b: Buffer) => a !== undefined && a.equals(b);

function packagesStep(
  ctx: Context,
  items: RegistryItem[],
  install: boolean,
  lines: string[],
): { name: string; version: string }[] {
  const missing = missingPackages(ctx.cwd, items);
  if (!missing.length) return missing;
  const command = installCommand(ctx.cwd, missing);
  if (install) {
    lines.push(`running: ${command.join(' ')}`);
    const [bin, ...args] = command;
    const result = spawnSync(bin ?? 'npm', args, { cwd: ctx.cwd, stdio: 'inherit' });
    if (result.status !== 0)
      lines.push(
        `the install command failed (exit ${result.status ?? 'unknown'}); run it yourself`,
      );
  } else {
    lines.push('', 'install the npm packages these files import:', `  ${command.join(' ')}`);
  }
  return missing;
}

/** The CSS entry needs one import of the copied styles.css. Creates the file when it does not exist; otherwise says what to add. */
function cssStep(ctx: Context, lines: string[]) {
  const cssPath = join(ctx.cwd, ctx.config.css);
  const stylesPath = join(ctx.cwd, ctx.config.dir, 'styles.css');
  let rel = toPosix(relative(dirname(cssPath), stylesPath));
  if (!rel.startsWith('.')) rel = `./${rel}`;
  const line = `@import "${rel}";`;
  if (!existsSync(cssPath)) {
    mkdirSync(dirname(cssPath), { recursive: true });
    writeFileSync(cssPath, `${line}\n`);
    lines.push(`created ${ctx.config.css} with ${line}`);
  } else if (!readFileSync(cssPath, 'utf8').includes(line)) {
    lines.push(
      ``,
      `add this line to ${ctx.config.css} (after any @import "tailwindcss", which styles.css already includes, so you can remove that one):`,
      `  ${line}`,
    );
  }
}

// ---- add ----

type AddResult = {
  added: string[];
  unchanged: string[];
  skipped: string[];
  conflicts: string[];
  items: string[];
};

async function addCommand(p: Parsed): Promise<number> {
  const ctx = context(p);
  if (!p.positionals.length)
    throw new UsageError(
      `usage: ${run('add <id…> [--force] [--install] [--registry location]')}; ids come from \`${run('list')}\``,
    );
  const force = Boolean(p.flags.force);
  const installed = new Set(Object.keys(ctx.config.installed));
  const requested = [...p.positionals];
  const items = await resolveItems(
    ctx,
    requested.concat(installed.has('styles') ? [] : ['styles']),
    force ? new Set() : installed,
  );
  const lines: string[] = [];
  const result: AddResult = { added: [], unchanged: [], skipped: [], conflicts: [], items: [] };
  const done: RegistryItem[] = [];
  for (const item of items) {
    if (installed.has(item.id) && !force) {
      result.skipped.push(item.id);
      lines.push(`${item.id}: already installed (use \`${run(`update ${item.id}`)}\`)`);
      continue;
    }
    const files = materialize(ctx, item);
    const clash = files.filter((f) => {
      const have = readIfExists(f.abs);
      return have !== undefined && !sameBytes(have, f.bytes);
    });
    if (clash.length && !force) {
      result.conflicts.push(...clash.map((f) => f.path));
      lines.push(
        `${item.id}: not copied, ${clash.length} existing file${clash.length === 1 ? '' : 's'} differ (${clash.map((f) => f.path).join(', ')}); review them or pass --force`,
      );
      continue;
    }
    for (const f of files) {
      if (sameBytes(readIfExists(f.abs), f.bytes)) {
        result.unchanged.push(f.path);
        continue;
      }
      write(f);
      result.added.push(f.path);
      lines.push(`wrote ${toPosix(join(ctx.config.dir, f.path))}`);
    }
    ctx.config.installed[item.id] = {
      version: item.version,
      files: Object.fromEntries(files.map((f) => [f.path, f.hash])),
    };
    result.items.push(item.id);
    done.push(item);
  }
  writeConfig(ctx.cwd, ctx.config);
  if (done.some((i) => i.id === 'styles')) cssStep(ctx, lines);
  const missing = packagesStep(ctx, done, Boolean(p.flags.install), lines);
  // Hints follow the kind: a component has a module to import; a recipe has notes to read and no module of its own.
  const picked = items.filter((i) => requested.includes(i.id) && ctx.config.installed[i.id]);
  const ids = picked.filter((i) => i.kind === 'component').map((i) => i.id);
  if (ids.length && !ctx.asJson) {
    lines.push(
      '',
      `import from ${ctx.config.alias || ctx.config.dir}/components/<id>, for example:`,
    );
    for (const id of ids.slice(0, 3))
      lines.push(
        `  import { ${id
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(
            '',
          )} } from '${ctx.config.alias ? `${ctx.config.alias}/components/${id}` : `./${posix.join(ctx.config.dir, 'components', id)}`}';`,
      );
  }
  if (!ctx.asJson) {
    for (const r of picked.filter((i) => i.kind === 'recipe')) {
      lines.push(
        '',
        `recipe ${r.id}: notes in ${r.files.map((f) => toPosix(join(ctx.config.dir, f.path))).join(', ')}`,
        `  read them with: ${run(`prompt ${r.id.replace(/^recipe-/, '')}`)}`,
      );
    }
  }
  if (ctx.asJson)
    json({
      ...result,
      packages: missing,
      installCommand: missing.length ? installCommand(ctx.cwd, missing) : undefined,
    });
  else out(lines.length ? lines : ['nothing to do']);
  return result.conflicts.length ? 1 : 0;
}

// ---- diff and update ----

type FileState = 'unchanged' | 'edited' | 'outdated' | 'conflict' | 'missing' | 'new';

/** edited: the app changed it, the registry did not. outdated: the registry changed it, the app did not. conflict: both. */
function stateOf(ctx: Context, id: string, file: Materialized): FileState {
  const recorded = ctx.config.installed[id]?.files[file.path];
  const have = readIfExists(file.abs);
  if (have === undefined) return recorded === undefined ? 'new' : 'missing';
  const local = sha256(have);
  const edited = recorded !== undefined && local !== recorded;
  const outdated = file.hash !== (recorded ?? local);
  if (local === file.hash) return 'unchanged';
  if (edited && outdated) return 'conflict';
  return edited ? 'edited' : 'outdated';
}

function targets(ctx: Context, p: Parsed): string[] {
  const ids = Object.keys(ctx.config.installed);
  if (!p.positionals.length) return ids;
  for (const id of p.positionals)
    if (!ctx.config.installed[id])
      throw new UsageError(`"${id}" is not installed in this app`, closest(id, ids));
  return p.positionals;
}

/** Runs `fn` for each value one after another; the first rejection stops the rest. */
async function eachSequentially<T>(
  values: readonly T[],
  fn: (value: T) => Promise<void>,
): Promise<void> {
  await values.reduce<Promise<void>>(
    (prev, value) => prev.then(() => fn(value)),
    Promise.resolve(),
  );
}

async function mapSequentially<T, R>(
  values: readonly T[],
  fn: (value: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = [];
  await eachSequentially(values, async (value) => {
    results.push(await fn(value));
  });
  return results;
}

async function diffCommand(p: Parsed): Promise<number> {
  const ctx = context(p);
  const lines: string[] = [];
  const report: { id: string; path: string; state: FileState }[] = [];
  const ids = targets(ctx, p);
  const fetched = await mapSequentially(ids, (id) => fetchInstalledItem(ctx, id));
  for (const [n, id] of ids.entries()) {
    const item = fetched[n];
    if (!item) throw new Error(`registry item "${id}" was not fetched`);
    for (const f of materialize(ctx, item)) {
      const state = stateOf(ctx, id, f);
      report.push({ id, path: f.path, state });
      if (state === 'unchanged') continue;
      const label = toPosix(join(ctx.config.dir, f.path));
      lines.push(
        `${label}: ${state === 'edited' ? 'edited in the app, same as the registry version you installed' : state === 'outdated' ? 'the registry has a newer version' : state === 'conflict' ? 'edited in the app and changed in the registry' : state === 'missing' ? 'deleted from the app' : 'new in the registry'}`,
      );
      const have = readIfExists(f.abs);
      if (TEXT.test(f.path) || /\.(css|json|md)$/.test(f.path))
        lines.push(
          unifiedDiff(
            have ? have.toString('utf8') : '',
            f.bytes.toString('utf8'),
            `app/${label}`,
            `registry/${f.path}`,
          ),
          '',
        );
    }
  }
  if (ctx.asJson) json({ files: report });
  else out(report.every((r) => r.state === 'unchanged') ? ['the app matches the registry'] : lines);
  return 0;
}

type UpdateResult = { updated: string[]; kept: string[]; refused: string[]; added: string[] };

async function updateCommand(p: Parsed): Promise<number> {
  const ctx = context(p);
  const force = Boolean(p.flags.force);
  const dry = Boolean(p.flags['dry-run']);
  const ids = targets(ctx, p);
  const lines: string[] = [];
  const result: UpdateResult = { updated: [], kept: [], refused: [], added: [] };
  const touched: RegistryItem[] = [];
  const installed = new Set(Object.keys(ctx.config.installed));
  const items = await resolveItems(ctx, ids, installed);
  for (const item of items) {
    if (!installed.has(item.id)) {
      // A new registry dependency of an updated item.
      for (const f of materialize(ctx, item)) {
        if (!dry) write(f);
        result.added.push(f.path);
        lines.push(`${dry ? 'would add' : 'added'} ${toPosix(join(ctx.config.dir, f.path))}`);
      }
      if (!dry)
        ctx.config.installed[item.id] = {
          version: item.version,
          files: Object.fromEntries(materialize(ctx, item).map((f) => [f.path, f.hash])),
        };
      touched.push(item);
      continue;
    }
    const record = ctx.config.installed[item.id];
    const nextFiles: Record<string, string> = { ...record?.files };
    let allApplied = true;
    for (const f of materialize(ctx, item)) {
      const state = stateOf(ctx, item.id, f);
      const label = toPosix(join(ctx.config.dir, f.path));
      if (state === 'unchanged') {
        nextFiles[f.path] = f.hash;
        continue;
      }
      if (state === 'edited') {
        result.kept.push(f.path);
        lines.push(`kept ${label} (your edits; the registry did not change it)`);
        allApplied = false;
        continue;
      }
      if (state === 'conflict' && !force) {
        result.refused.push(f.path);
        allApplied = false;
        lines.push(
          `refused ${label}: edited in the app and changed in the registry. Review \`${run(`diff ${item.id}`)}\`; pass --force to overwrite.`,
        );
        continue;
      }
      if (!dry) write(f);
      nextFiles[f.path] = f.hash;
      result.updated.push(f.path);
      lines.push(`${dry ? 'would update' : 'updated'} ${label}`);
    }
    if (!dry)
      ctx.config.installed[item.id] = {
        version: allApplied ? item.version : (record?.version ?? item.version),
        files: nextFiles,
      };
    touched.push(item);
  }
  if (!dry) writeConfig(ctx.cwd, ctx.config);
  const missing = packagesStep(ctx, touched, Boolean(p.flags.install) && !dry, lines);
  if (ctx.asJson) json({ ...result, packages: missing });
  else out(lines.length ? lines : ['everything is up to date']);
  return result.refused.length ? 1 : 0;
}

export function authCommand(name: 'login' | 'logout', p: Parsed): number {
  const asJson = Boolean(p.flags.json);
  if (name === 'logout') {
    const removed = clearAuth();
    if (asJson) json({ removed });
    else out([removed ? 'removed saved Caustic Pro credentials' : 'no saved credentials found']);
    return 0;
  }

  const key = (p.positionals[0] ?? process.env.CAUSTIC_LICENSE_KEY ?? '').trim();
  if (!key) {
    throw new UsageError(
      `usage: ${run('login <license-key> [--registry url]')} (or set CAUSTIC_LICENSE_KEY)`,
    );
  }

  const existing = readAuth();
  const proRegistry = str(p.flags.registry)?.trim() ?? existing.proRegistry;
  const path = writeAuth({ token: key, proRegistry });
  const activeRegistry = resolveProRegistry(proRegistry);
  const masked = maskToken(key);
  if (asJson) json({ path, token: masked, proRegistry: activeRegistry });
  else {
    out([
      `saved license key (${masked}) to ${path}`,
      `pro registry: ${activeRegistry}`,
      `next: ${run('add pro/<block-id>')}`,
    ]);
  }
  return 0;
}

// ---- dispatch ----

/** Runs add, diff or update. Registry and config failures exit 2, like an unreadable catalog. */
export async function registryCommand(name: 'add' | 'diff' | 'update', p: Parsed): Promise<number> {
  try {
    if (name === 'add') return await addCommand(p);
    if (name === 'diff') return await diffCommand(p);
    return await updateCommand(p);
  } catch (e) {
    if (
      e instanceof RegistryUnavailableError ||
      e instanceof RegistryFormatError ||
      e instanceof ConfigError
    ) {
      if (p.flags.json) json({ error: e.message });
      else process.stderr.write(`caustic: ${e.message}\n`);
      return 2;
    }
    throw e;
  }
}
