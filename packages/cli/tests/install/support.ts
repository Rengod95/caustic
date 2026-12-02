// Helpers for the install tests: temporary apps, offline installs from the pnpm store, running tools in an app.
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const repo = join(dirname(fileURLToPath(import.meta.url)), '../../../..');
const tsx = join(repo, 'node_modules/.bin/tsx');
const cliBin = join(repo, 'packages/cli/src/bin.ts');
export const registryDir = join(repo, 'apps/docs/public/registry');

const rootPkg: { devDependencies: Record<string, string> } = JSON.parse(
  readFileSync(join(repo, 'package.json'), 'utf8'),
);

export type Run = { status: number; stdout: string; stderr: string };

function sh(cmd: string, args: string[], cwd: string, env: Record<string, string> = {}): Run {
  const r = spawnSync(cmd, args, {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, CI: '1', ...env },
    maxBuffer: 64 * 1024 * 1024,
  });
  return { status: r.status ?? 1, stdout: r.stdout, stderr: r.stderr };
}

/** Runs a command and throws with its output when it fails. */
export function must(
  cmd: string,
  args: string[],
  cwd: string,
  env: Record<string, string> = {},
): string {
  const r = sh(cmd, args, cwd, env);
  if (r.status !== 0)
    throw new Error(
      `${cmd} ${args.join(' ')} failed (${r.status}) in ${cwd}\n${r.stdout}\n${r.stderr}`,
    );
  return r.stdout;
}

export const caustic = (cwd: string, args: string[]): Run => sh(tsx, [cliBin, ...args], cwd);

/** The pinned versions of the repo's own dev tools, so an install test resolves only what is in the pnpm store. */
export const pinned = (names: string[]): Record<string, string> =>
  Object.fromEntries(
    names.map((n) => [
      n,
      rootPkg.devDependencies[n] ??
        (() => {
          throw new Error(`${n} is not a root devDependency`);
        })(),
    ]),
  );

export const tempApp = (name: string): string =>
  mkdtempSync(join(tmpdir(), `caustic-install-${name}-`));

export function write(dir: string, files: Record<string, string>) {
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
}

/**
 * pnpm needs a version for every transitive dependency, and offline it takes the newest one in its metadata cache, which may not be
 * in the store. Pinning each package to the version in the repo's lockfile makes the app resolve exactly what `pnpm install` stored.
 */
function lockfileOverrides(extra: Record<string, string>): string {
  const text = readFileSync(join(repo, 'pnpm-lock.yaml'), 'utf8');
  const packages = text.slice(text.indexOf('\npackages:'), text.indexOf('\nsnapshots:'));
  const versions = new Map<string, Set<string>>();
  for (const m of packages.matchAll(/^ {2}'?(@?[^@\s']+)@([^:'\s]+)'?:$/gm)) {
    const set = versions.get(m[1] ?? '') ?? new Set<string>();
    set.add(m[2] ?? '');
    versions.set(m[1] ?? '', set);
  }
  const lines = [...versions]
    .filter(([name, set]) => set.size === 1 && !name.startsWith('@caustic-ui/'))
    .map(([name, set]) => `  '${name}': '${[...set][0]}'`);
  for (const [name, spec] of Object.entries(extra)) lines.push(`  '${name}': '${spec}'`);
  return `overrides:\n${lines.join('\n')}\n`;
}

/** Makes the app its own pnpm workspace root (so repo settings do not leak in) with the lockfile pins. */
function pinToStore(app: string, extra: Record<string, string> = {}) {
  write(app, {
    'pnpm-workspace.yaml': `packages: []\nminimumReleaseAge: 0\nallowBuilds:\n  esbuild: true\n${lockfileOverrides(extra)}`,
  });
}

/** Installs the dependencies of an app's package.json (strictly offline locally; prefers cache in CI if metadata is absent). */
export const installOffline = (cwd: string, extra: string[] = []) =>
  must('pnpm', ['install', process.env.CI ? '--prefer-offline' : '--offline', ...extra], cwd);

const VITE_DEPS = [
  'react',
  'react-dom',
  'vite',
  '@vitejs/plugin-react',
  '@tailwindcss/vite',
  'tailwindcss',
  'typescript',
  '@types/react',
  '@types/react-dom',
  '@types/node',
];

/** An empty Vite + React + Tailwind 4 app: config, tsconfig, an SSR entry (written by the caller) and a render script. */
export function scaffoldVite(
  app: string,
  opts: { alias: boolean; overrides?: Record<string, string> },
) {
  pinToStore(app, opts.overrides);
  write(app, {
    'package.json': JSON.stringify(
      {
        name: 'caustic-install-app',
        private: true,
        type: 'module',
        dependencies: pinned(['react', 'react-dom']),
        devDependencies: pinned(VITE_DEPS.filter((d) => d !== 'react' && d !== 'react-dom')),
      },
      null,
      2,
    ),
    'index.html':
      '<!doctype html><html><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>\n',
    'vite.config.ts': `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({ plugins: [react(), tailwindcss()], resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } } });
`,
    'tsconfig.json': JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          module: 'ESNext',
          moduleResolution: 'Bundler',
          jsx: 'react-jsx',
          strict: true,
          noEmit: true,
          skipLibCheck: true,
          verbatimModuleSyntax: true,
          isolatedModules: true,
          lib: ['ES2023', 'DOM', 'DOM.Iterable'],
          types: ['node', 'vite/client'],
          ...(opts.alias ? { baseUrl: '.', paths: { '@/*': ['./src/*'] } } : {}),
        },
        include: ['src', 'vite.config.ts'],
      },
      null,
      2,
    ),
    'render.mjs': `import { createServer } from 'vite';
const server = await createServer({ configFile: './vite.config.ts', server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const m = await server.ssrLoadModule('/src/entry-server.tsx');
  process.stdout.write(m.renderHtml());
} finally { await server.close(); }
`,
    'src/main.tsx': `import './index.css';
import { createRoot } from 'react-dom/client';
import { render } from './entry-client';
createRoot(document.getElementById('root')!).render(render());
`,
  });
}

const classesOf = (html: string): string[] => [
  ...new Set(
    [...html.matchAll(/class="([^"]*)"/g)]
      .flatMap((m) => (m[1] ?? '').split(/\s+/))
      .filter(Boolean),
  ),
];

const escape = (c: string): string => c.replace(/[^a-zA-Z0-9_-]/g, (ch) => `\\${ch}`);

/** The utility classes of rendered markup that the built CSS lacks (the token-backed families only). */
export function missingClasses(html: string, css: string): string[] {
  return classesOf(html).filter(
    (c) =>
      /^(bg|text|h|w|px|py|p|gap|rounded|border|shadow|size)-/.test(c) &&
      !css.includes(`.${escape(c)}`),
  );
}
