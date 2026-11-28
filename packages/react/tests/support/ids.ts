import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { componentsDir, scenariosDir } from './paths.ts';

/** Ids of the components that have a fixture (components/<id>/<id>.fixture.tsx), sorted. */
export function fixtureIds(): string[] {
  return readdirSync(componentsDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && existsSync(join(componentsDir, entry.name, `${entry.name}.fixture.tsx`)))
    .map(entry => entry.name)
    .sort();
}

/** Ids that have a scenario file (tests/scenarios/<id>.scenarios.ts), sorted. */
export function scenarioIds(): string[] {
  return readdirSync(scenariosDir)
    .filter(file => file.endsWith('.scenarios.ts'))
    .map(file => file.slice(0, -'.scenarios.ts'.length))
    .sort();
}
