// `caustic info`: what is installed in this project and which catalog, tokens and skill the agent is working with. Changes
// nothing. An agent calls it before it writes code, so it does not guess versions.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import type { Catalog } from '@caustic-ui/catalog';
import { run } from './run.ts';

/** The catalog file the CLI reads: CAUSTIC_CATALOG, else the one @caustic-ui/catalog ships. */
export function catalogFile(): string | undefined {
  try {
    return (
      process.env.CAUSTIC_CATALOG ??
      createRequire(import.meta.url).resolve('@caustic-ui/catalog/catalog.json')
    );
  } catch {
    return undefined;
  }
}

export type GrammarDoc = {
  version: string;
  title: string;
  summary: string;
  domains: Record<string, Record<string, unknown>>;
};

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function isGrammarDoc(v: unknown): v is GrammarDoc {
  if (!isRecord(v)) return false;
  if (typeof v.version !== 'string' || typeof v.title !== 'string' || typeof v.summary !== 'string')
    return false;
  if (!isRecord(v.domains)) return false;
  return Object.values(v.domains).every(isRecord);
}

/** The compiled grammar file (grammar.json or grammar.md) next to catalog.json in @caustic-ui/catalog. */
export function grammarFile(format: 'json' | 'md'): string | undefined {
  const file = `grammar.${format}`;
  const candidates: string[] = [];
  const primary = catalogFile();
  if (primary) candidates.push(join(dirname(primary), file));
  try {
    const shipped = createRequire(import.meta.url).resolve('@caustic-ui/catalog/catalog.json');
    const fallback = join(dirname(shipped), file);
    if (!candidates.includes(fallback)) candidates.push(fallback);
  } catch {
    /* @caustic-ui/catalog not resolvable */
  }
  return candidates.find((p) => existsSync(p));
}

/** Reads and validates the compiled grammar.json shipped by @caustic-ui/catalog. */
export function readGrammarJson(): GrammarDoc {
  const path = grammarFile('json');
  if (!path)
    throw new Error(
      'grammar.json is missing from the installed @caustic-ui/catalog; in the Caustic repo run `pnpm catalog`, otherwise reinstall @caustic-ui/cli.',
    );
  const parsed: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (!isGrammarDoc(parsed)) throw new Error(`${path} is not a valid Caustic design grammar`);
  return parsed;
}

/** Reads the compiled grammar.md shipped by @caustic-ui/catalog. */
export function readGrammarMarkdown(): string {
  const path = grammarFile('md');
  if (!path)
    throw new Error(
      'grammar.md is missing from the installed @caustic-ui/catalog; in the Caustic repo run `pnpm catalog`, otherwise reinstall @caustic-ui/cli.',
    );
  return readFileSync(path, 'utf8');
}

/** Extracts one domain's `## ...` section from grammar.md by its title. */
export function grammarDomainMarkdown(md: string, domainTitle: string): string {
  const lines = md.split('\n');
  const start = lines.findIndex((line) => line.startsWith('## ') && line.includes(domainTitle));
  if (start < 0) return md;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (lines[i]?.startsWith('## ')) {
      end = i;
      break;
    }
  }
  return `${lines.slice(start, end).join('\n').trimEnd()}\n`;
}

const PACKAGES = ['react', 'tokens', 'catalog', 'cli'] as const;

type Found = { version: string; path: string; source: 'node_modules' | 'workspace' };

function readJson(file: string): Record<string, unknown> | undefined {
  try {
    const v: unknown = JSON.parse(readFileSync(file, 'utf8'));
    return typeof v === 'object' && v !== null && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v))
      : undefined;
  } catch {
    return undefined;
  }
}
const versionOf = (file: string): string | undefined => {
  const v = readJson(file)?.version;
  return typeof v === 'string' ? v : undefined;
};

function* ancestors(start: string): Generator<string> {
  for (let dir = start; ; dir = dirname(dir)) {
    yield dir;
    if (dirname(dir) === dir) return;
  }
}

function findPackage(name: string, cwd: string): Found | undefined {
  for (const dir of ancestors(cwd)) {
    for (const [base, source] of [
      [join(dir, 'node_modules/@caustic-ui', name), 'node_modules'],
      [join(dir, 'packages', name), 'workspace'],
    ] as const) {
      const version = versionOf(join(base, 'package.json'));
      if (
        version &&
        (source === 'node_modules' ||
          readJson(join(base, 'package.json'))?.name === `@caustic-ui/${name}`)
      )
        return { version, path: base, source };
    }
  }
  return undefined;
}

/** The range the nearest package.json declares for a package. */
function declared(name: string, cwd: string): string | undefined {
  for (const dir of ancestors(cwd)) {
    const pkg = readJson(join(dir, 'package.json'));
    if (!pkg) continue;
    for (const field of ['dependencies', 'devDependencies', 'peerDependencies']) {
      const deps = pkg[field];
      if (typeof deps === 'object' && deps !== null && `@caustic-ui/${name}` in deps) {
        const range = Object.entries(deps).find(([k]) => k === `@caustic-ui/${name}`)?.[1];
        if (typeof range === 'string') return range;
      }
    }
    return undefined;
  }
  return undefined;
}

const sha256 = (data: string | Buffer) => createHash('sha256').update(data).digest('hex');

/** Digest of a folder: every file's relative path and bytes, in path order. */
function folderDigest(dir: string): string {
  const hash = createHash('sha256');
  const walk = (d: string) => {
    for (const name of readdirSync(d).toSorted()) {
      const full = join(d, name);
      if (statSync(full).isDirectory()) walk(full);
      else hash.update(relative(dir, full)).update('\0').update(readFileSync(full)).update('\0');
    }
  };
  walk(dir);
  return hash.digest('hex');
}

function skillVersion(dir: string): string | undefined {
  const head = readFileSync(join(dir, 'SKILL.md'), 'utf8').split('---')[1] ?? '';
  return /^version:\s*"?([^"\n]+)"?\s*$/m.exec(head)?.[1]?.trim();
}

/** The skill folder this CLI ships (the repo's skills/ folder, or skills/ inside the package). */
function bundledSkill(): string | undefined {
  for (const dir of ancestors(dirname(fileURLToPath(import.meta.url)))) {
    const candidate = join(dir, 'skills/caustic');
    if (existsSync(join(candidate, 'SKILL.md'))) return candidate;
  }
  return undefined;
}

const SKILL_DIRS = ['.claude/skills/caustic', '.agents/skills/caustic', '.cursor/skills/caustic'];

export type Info = {
  cwd: string;
  cli: { version: string | undefined };
  packages: Record<
    string,
    { installed: string; declared?: string; source: string; path: string } | null
  >;
  catalog: {
    version: string;
    generatedFrom: string;
    components: number;
    roles: number;
    recipes: number;
    digest: string;
    path: string | undefined;
  };
  tokens: { designVersion: string; name: string; package: string | null; semanticTokens: number };
  skill: {
    path: string;
    version: string | null;
    digest: string;
    bundledDigest: string | null;
    upToDate: boolean | null;
  } | null;
};

export function collectInfo(catalog: Catalog, catalogPath: string | undefined, cwd: string): Info {
  const packages: Info['packages'] = {};
  for (const name of PACKAGES) {
    const found = findPackage(name, cwd);
    const range = declared(name, cwd);
    packages[`@caustic-ui/${name}`] = found
      ? {
          installed: found.version,
          ...(range ? { declared: range } : {}),
          source: found.source,
          path: relative(cwd, found.path) || '.',
        }
      : null;
  }
  let skill: Info['skill'] = null;
  for (const dir of ancestors(cwd)) {
    const hit = SKILL_DIRS.map((d) => join(dir, d)).find((d) => existsSync(join(d, 'SKILL.md')));
    if (!hit) continue;
    const bundled = bundledSkill();
    const digest = folderDigest(hit);
    const bundledDigest = bundled ? folderDigest(bundled) : null;
    skill = {
      path: relative(cwd, hit) || '.',
      version: skillVersion(hit) ?? null,
      digest,
      bundledDigest,
      upToDate: bundledDigest === null ? null : bundledDigest === digest,
    };
    break;
  }
  const here = dirname(fileURLToPath(import.meta.url));
  const cliPkg = [...ancestors(here)]
    .map((d) => join(d, 'package.json'))
    .find((f) => readJson(f)?.name === '@caustic-ui/cli');
  return {
    cwd,
    cli: { version: cliPkg ? versionOf(cliPkg) : undefined },
    packages,
    catalog: {
      version: catalog.version,
      generatedFrom: catalog.generatedFrom,
      components: Object.keys(catalog.components).length,
      roles: Object.keys(catalog.roles).length,
      recipes: Object.keys(catalog.recipes).length,
      digest:
        catalogPath && existsSync(catalogPath)
          ? `sha256:${sha256(readFileSync(catalogPath))}`
          : 'unknown',
      path: catalogPath,
    },
    tokens: {
      designVersion: catalog.semantic?.version ?? 'unknown',
      name: catalog.semantic?.name ?? 'unknown',
      package: packages['@caustic-ui/tokens']?.installed ?? null,
      semanticTokens: Object.keys(catalog.semantic?.tokens ?? {}).length,
    },
    skill,
  };
}

export function infoLines(i: Info): string[] {
  const lines = [`caustic ${i.cli.version ?? '(unknown version)'} in ${i.cwd}`, '', 'packages:'];
  for (const [name, p] of Object.entries(i.packages))
    lines.push(
      `  ${name.padEnd(17)} ${p ? `${p.installed}${p.declared ? ` (declared ${p.declared})` : ''}, ${p.source} ${p.path}` : 'not installed'}`,
    );
  lines.push(
    '',
    `catalog: ${i.catalog.version}, ${i.catalog.components} components, ${i.catalog.roles} roles, ${i.catalog.recipes} recipes`,
    `  built from ${i.catalog.generatedFrom}`,
    `  digest ${i.catalog.digest.slice(0, 19)}`,
  );
  lines.push(
    '',
    `tokens: ${i.tokens.name} ${i.tokens.designVersion}, ${i.tokens.semanticTokens} semantic tokens${i.tokens.package ? `, package ${i.tokens.package}` : ', package not installed'}`,
  );
  if (i.skill)
    lines.push(
      '',
      `skill: ${i.skill.path}, ${i.skill.version ? `version ${i.skill.version}, ` : ''}digest sha256:${i.skill.digest.slice(0, 12)}${i.skill.upToDate === null ? '' : i.skill.upToDate ? ', matches the skill this CLI ships' : `, differs from the skill this CLI ships (${run('init --force')} updates it)`}`,
    );
  else lines.push('', `skill: not installed (${run('init')} installs it)`);
  lines.push('', `next: ${run('find "<need>"')}; ${run('list --tree')}`);
  return lines;
}
