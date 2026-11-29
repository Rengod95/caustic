// The Caustic registry item format, version 1. One JSON document per item, served at `<registry>/<id>.json`, plus
// `<registry>/index.json`. The builder is packages/gateway/src/registry-build.ts; `caustic add` reads the items.
// CONTRIBUTING.md ("Registry") describes the format for people.
import { createHash } from 'node:crypto';

export const FORMAT_VERSION = 1;

export type ItemKind = 'component' | 'lib' | 'tokens' | 'recipe';
const isKind = (v: unknown): v is ItemKind =>
  v === 'component' || v === 'lib' || v === 'tokens' || v === 'recipe';

export type RegistryFile = {
  /** Target path relative to the app's Caustic folder (`dir` in caustic.json). Imports between files use this layout. */
  path: string;
  /** The source text (utf8), or base64 for binary files. */
  content: string;
  encoding?: 'base64';
  /** sha256 (hex) of the file bytes. */
  sha256: string;
};

export type RegistryItem = {
  formatVersion: typeof FORMAT_VERSION;
  id: string;
  kind: ItemKind;
  title: string;
  /** The @caustic-ui/react version the item was built from. */
  version: string;
  files: RegistryFile[];
  /** npm packages the files import: name to exact version. Install them with the app's package manager. */
  dependencies: Record<string, string>;
  /** Ids of other registry items the files import (their relative imports). `add` copies these too. */
  registryDependencies: string[];
};

type RegistryIndexEntry = Pick<
  RegistryItem,
  'id' | 'kind' | 'title' | 'dependencies' | 'registryDependencies'
> & { files: string[] };

export type RegistryIndex = {
  formatVersion: typeof FORMAT_VERSION;
  version: string;
  items: RegistryIndexEntry[];
};

export class RegistryFormatError extends Error {}

export const sha256 = (data: string | Uint8Array): string =>
  createHash('sha256').update(data).digest('hex');

/** The bytes of a registry file as they are written to disk. */
export function fileBytes(file: RegistryFile): Buffer {
  return file.encoding === 'base64'
    ? Buffer.from(file.content, 'base64')
    : Buffer.from(file.content, 'utf8');
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);
const isStringArray = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((x) => typeof x === 'string');

function fail(what: string, why: string): never {
  throw new RegistryFormatError(`${what}: ${why}`);
}

function checkVersion(raw: Record<string, unknown>, what: string) {
  if (raw.formatVersion !== FORMAT_VERSION) {
    fail(
      what,
      `format version ${String(raw.formatVersion)} is not supported (this caustic reads version ${FORMAT_VERSION}); update @caustic-ui/cli`,
    );
  }
}

function stringRecord(v: unknown, what: string): Record<string, string> {
  if (!isRecord(v)) return fail(what, 'dependencies must be an object');
  const out: Record<string, string> = {};
  for (const [k, val] of Object.entries(v)) {
    if (typeof val !== 'string') fail(what, `dependency ${k} must be a version string`);
    out[k] = val;
  }
  return out;
}

export function parseItem(raw: unknown, what = 'registry item'): RegistryItem {
  if (!isRecord(raw)) return fail(what, 'not a JSON object');
  checkVersion(raw, what);
  const { id, kind, title, version, files, dependencies, registryDependencies } = raw;
  if (typeof id !== 'string' || !id) return fail(what, 'missing id');
  if (!isKind(kind)) return fail(what, `unknown kind ${String(kind)}`);
  if (typeof title !== 'string' || typeof version !== 'string')
    return fail(what, 'missing title or version');
  if (!Array.isArray(files) || !files.length) return fail(what, 'no files');
  if (!isStringArray(registryDependencies))
    return fail(what, 'registryDependencies must be a list of ids');
  const parsedFiles: RegistryFile[] = files.map((f) => {
    if (
      !isRecord(f) ||
      typeof f.path !== 'string' ||
      typeof f.content !== 'string' ||
      typeof f.sha256 !== 'string'
    )
      return fail(what, 'a file needs path, content and sha256');
    if (f.path.startsWith('/') || f.path.split('/').includes('..'))
      return fail(what, `unsafe file path ${f.path}`);
    if (f.encoding !== undefined && f.encoding !== 'base64')
      return fail(
        what,
        `unknown encoding ${typeof f.encoding === 'string' ? f.encoding : JSON.stringify(f.encoding)}`,
      );
    const file: RegistryFile = { path: f.path, content: f.content, sha256: f.sha256 };
    if (f.encoding === 'base64') file.encoding = 'base64';
    if (sha256(fileBytes(file)) !== file.sha256)
      fail(what, `${file.path} does not match its sha256`);
    return file;
  });
  return {
    formatVersion: FORMAT_VERSION,
    id,
    kind,
    title,
    version,
    files: parsedFiles,
    dependencies: stringRecord(dependencies, what),
    registryDependencies,
  };
}

export function parseIndex(raw: unknown, what = 'registry index'): RegistryIndex {
  if (!isRecord(raw)) return fail(what, 'not a JSON object');
  checkVersion(raw, what);
  if (typeof raw.version !== 'string' || !Array.isArray(raw.items))
    return fail(what, 'missing version or items');
  const items = raw.items.map((e): RegistryIndexEntry => {
    if (!isRecord(e) || typeof e.id !== 'string' || typeof e.title !== 'string')
      return fail(what, 'an entry needs id and title');
    if (!isKind(e.kind)) return fail(what, `unknown kind ${String(e.kind)}`);
    if (!isStringArray(e.registryDependencies) || !isStringArray(e.files))
      return fail(what, `entry ${e.id} is malformed`);
    return {
      id: e.id,
      kind: e.kind,
      title: e.title,
      files: e.files,
      registryDependencies: e.registryDependencies,
      dependencies: stringRecord(e.dependencies, what),
    };
  });
  return { formatVersion: FORMAT_VERSION, version: raw.version, items };
}
