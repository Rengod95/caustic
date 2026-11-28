import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
export const reactSrc = join(root, 'packages/react/src');
export const componentsDir = join(reactSrc, 'components');
export const tokensDist = join(root, 'packages/tokens/dist');
