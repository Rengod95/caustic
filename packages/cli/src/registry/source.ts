// Where registry items come from: an https URL (optionally Bearer-authenticated), a file: URL, or a local directory.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { run } from '../run.ts';
import {
  parseIndex,
  parseItem,
  RegistryFormatError,
  type RegistryIndex,
  type RegistryItem,
} from './item.ts';

export class RegistryUnavailableError extends Error {}

export type RegistrySource = {
  readonly location: string;
  index(): Promise<RegistryIndex>;
  item(id: string): Promise<RegistryItem>;
};

export type OpenRegistryOptions = {
  token?: string | undefined;
};

async function readJson(location: string, name: string, token?: string): Promise<unknown> {
  let text: string;
  if (/^https?:\/\//.test(location)) {
    const url = `${location.replace(/\/$/, '')}/${name}`;
    const headers: Record<string, string> = {};
    if (token) headers.Authorization = `Bearer ${token}`;
    let res: Response;
    try {
      res = await fetch(url, { headers });
    } catch (e) {
      throw new RegistryUnavailableError(
        `cannot reach ${url}: ${e instanceof Error ? e.message : String(e)}`,
      );
    }
    if (res.status === 401 || res.status === 403) {
      throw new RegistryUnavailableError(
        `${url} answered ${res.status} (authentication required or invalid license key). Run \`${run('login <license-key>')}\` or set CAUSTIC_LICENSE_KEY.`,
      );
    }
    if (!res.ok) throw new RegistryUnavailableError(`${url} answered ${res.status}`);
    text = await res.text();
  } else {
    const dir = location.startsWith('file:') ? fileURLToPath(location) : location;
    const path = join(dir, name);
    if (!existsSync(path)) throw new RegistryUnavailableError(`${path} does not exist`);
    text = readFileSync(path, 'utf8');
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new RegistryFormatError(`${name} in ${location} is not valid JSON`);
  }
}

export function openRegistry(location: string, options?: OpenRegistryOptions): RegistrySource {
  const cache = new Map<string, RegistryItem>();
  let index: RegistryIndex | undefined;
  const token = options?.token?.trim();
  return {
    location,
    async index() {
      return (index ??= parseIndex(
        await readJson(location, 'index.json', token),
        `${location}/index.json`,
      ));
    },
    async item(id) {
      const hit = cache.get(id);
      if (hit) return hit;
      const item = parseItem(
        await readJson(location, `${id}.json`, token),
        `${location}/${id}.json`,
      );
      cache.set(id, item);
      return item;
    },
  };
}
