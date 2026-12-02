// Stored authentication credentials and Pro registry resolution (~/.caustic/auth.json).
import { chmodSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';

export const DEFAULT_PRO_REGISTRY = 'https://pro.caustic.ui/registry/pro';

export type StoredAuth = {
  token?: string | undefined;
  proRegistry?: string | undefined;
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

export function authFilePath(): string {
  const override = process.env.CAUSTIC_AUTH_FILE?.trim();
  return override || join(homedir(), '.caustic', 'auth.json');
}

export function readAuth(): StoredAuth {
  const path = authFilePath();
  if (!existsSync(path)) return {};
  try {
    const raw: unknown = JSON.parse(readFileSync(path, 'utf8'));
    if (!isRecord(raw)) return {};
    const out: StoredAuth = {};
    if (typeof raw.token === 'string' && raw.token.trim()) out.token = raw.token.trim();
    if (typeof raw.proRegistry === 'string' && raw.proRegistry.trim())
      out.proRegistry = raw.proRegistry.trim();
    return out;
  } catch {
    return {};
  }
}

export function writeAuth(next: StoredAuth): string {
  const path = authFilePath();
  const dir = dirname(path);
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const payload: StoredAuth = {};
  if (next.token?.trim()) payload.token = next.token.trim();
  if (next.proRegistry?.trim()) payload.proRegistry = next.proRegistry.trim();
  writeFileSync(path, `${JSON.stringify(payload, null, 2)}\n`, { mode: 0o600 });
  try {
    chmodSync(path, 0o600);
  } catch {
    /* ignore chmod errors on filesystems without POSIX permissions */
  }
  return path;
}

export function clearAuth(): boolean {
  const path = authFilePath();
  if (!existsSync(path)) return false;
  rmSync(path, { force: true });
  return true;
}

export function resolveAuthToken(): string | undefined {
  const env = process.env.CAUSTIC_LICENSE_KEY?.trim();
  if (env) return env;
  return readAuth().token;
}

export function resolveProRegistry(explicit?: string): string {
  const trimmed = explicit?.trim();
  if (trimmed) return trimmed;
  const env = process.env.CAUSTIC_PRO_REGISTRY?.trim();
  if (env) return env;
  return readAuth().proRegistry ?? DEFAULT_PRO_REGISTRY;
}

export function maskToken(token: string): string {
  const clean = token.trim();
  if (clean.length <= 10) return '*'.repeat(clean.length);
  return `${clean.slice(0, 6)}...${clean.slice(-4)}`;
}
