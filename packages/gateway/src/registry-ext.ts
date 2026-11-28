// Which source files a registry item may ship. Anything else (an editor or sed backup such as `x.ts-E`, a `.orig`) is a mistake.
import { extname } from 'node:path';

const SHIPPED = new Set([
  '.ts',
  '.tsx',
  '.css',
  '.md',
  '.txt',
  '.json',
  '.woff2',
  '.woff',
  '.ttf',
  '.otf',
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.webp',
]);

/** Throws an Error naming the file when its extension is not one registry items ship. */
export function assertShippable(file: string): void {
  const ext = extname(file);
  if (!SHIPPED.has(ext)) {
    throw new Error(
      `registry: refusing to package ${file}: extension "${ext}" is not one items ship (${[...SHIPPED].join(', ')}). Remove the stray file (backup or temp copy?).`,
    );
  }
}
