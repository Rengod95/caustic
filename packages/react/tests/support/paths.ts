import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

/** packages/react/tests */
export const testsDir = resolve(here, '..');
/** The repository root, the Vite file-system allow-list. */
export const repoRoot = resolve(here, '../../../..');
export const harnessDir = join(testsDir, 'harness');
export const componentsDir = resolve(testsDir, '../src/components');
export const scenariosDir = join(testsDir, 'scenarios');
export const axeKnownPath = join(testsDir, 'axe-known.json');
export const geometryKnownPath = join(testsDir, 'geometry-known.json');
/** Colour-language waivers (designOverContrast). They still live with the gateway package. */
export const colourLanguagePath = join(repoRoot, 'packages/gateway/src/color-language.json');
