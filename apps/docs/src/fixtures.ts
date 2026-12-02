/// <reference types="vite/client" />
import type { Fixture } from '../../../packages/react/src/lib/fixture.ts';

const modules = import.meta.glob<{ fixture: Fixture }>(
  '../../../packages/react/src/components/*/*.fixture.tsx',
  { eager: true },
);

const byId: Record<string, Fixture> = {};
for (const [path, mod] of Object.entries(modules)) {
  const match = /\/components\/([^/]+)\/([^/]+)\.fixture\.tsx$/.exec(path);
  if (match && match[1] && match[1] === match[2]) {
    byId[match[1]] = mod.fixture;
  }
}

export const fixturesById: Record<string, Fixture> = byId;
