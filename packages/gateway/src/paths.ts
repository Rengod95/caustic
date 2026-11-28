import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root: string = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
export const reactSrc: string = join(root, 'packages/react/src');
export const componentsDir: string = join(reactSrc, 'components');
export const tokensDist: string = join(root, 'packages/tokens/dist');
