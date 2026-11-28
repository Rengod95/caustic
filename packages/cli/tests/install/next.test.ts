// The same install check for an empty Next.js (App Router) app. Next.js is not in a typical pnpm store, so this test needs the
// network for `pnpm install` and runs only when CAUSTIC_INSTALL_NEXT=1 (the CI job sets it). Run: pnpm -s test:install:next
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { after, describe, it } from 'node:test';
import { caustic, must, pinned, registryDir, tempApp, write } from './support.ts';

const enabled = process.env.CAUSTIC_INSTALL_NEXT === '1';
const dirs: string[] = [];
after(() => {
  for (const d of dirs) rmSync(d, { recursive: true, force: true });
});

const page = (imports: string) => `${imports}
export default function Page() {
  return (
    <main>
      <Button>Save</Button>
      <Badge tone="success">Live</Badge>
    </main>
  );
}
`;

function scaffold(app: string) {
  write(app, {
    'package.json': JSON.stringify(
      {
        name: 'caustic-next-app',
        private: true,
        type: 'module',
        scripts: { build: 'next build' },
        dependencies: { next: '16.3.1', ...pinned(['react', 'react-dom']) },
        devDependencies: {
          ...pinned([
            'typescript',
            '@types/react',
            '@types/react-dom',
            '@types/node',
            'tailwindcss',
          ]),
          '@tailwindcss/postcss': pinned(['tailwindcss']).tailwindcss ?? '4.3.3',
        },
      },
      null,
      2,
    ),
    'postcss.config.mjs': "export default { plugins: { '@tailwindcss/postcss': {} } };\n",
    'next.config.mjs': 'export default {};\n',
    'tsconfig.json': JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          lib: ['dom', 'dom.iterable', 'esnext'],
          strict: true,
          noEmit: true,
          module: 'esnext',
          moduleResolution: 'bundler',
          jsx: 'react-jsx',
          skipLibCheck: true,
          incremental: true,
          isolatedModules: true,
          plugins: [{ name: 'next' }],
          paths: { '@/*': ['./*'] },
        },
        include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
        exclude: ['node_modules'],
      },
      null,
      2,
    ),
    'app/layout.tsx':
      "import './globals.css';\nimport type { ReactNode } from 'react';\nexport default function Layout({ children }: { children: ReactNode }) { return <html lang=\"en\"><body>{children}</body></html>; }\n",
  });
}

function built(app: string): { html: string; css: string } {
  const html = readFileSync(join(app, '.next/server/app/index.html'), 'utf8');
  const dir = join(app, '.next/static/chunks');
  const css = readdirSync(dir)
    .filter((f) => f.endsWith('.css'))
    .map((f) => readFileSync(join(dir, f), 'utf8'))
    .join('\n');
  return { html, css };
}

void describe('empty Next.js app', { skip: !enabled }, () => {
  void it('installs components with caustic add and builds', () => {
    const app = tempApp('next');
    dirs.push(app);
    scaffold(app);
    must('pnpm', ['install', '--ignore-workspace'], app);
    assert.equal(
      caustic(app, [
        'init',
        '--no-skill',
        '--target',
        'caustic',
        '--css',
        'app/globals.css',
        '--registry',
        registryDir,
      ]).status,
      0,
    );
    const added = JSON.parse(caustic(app, ['add', 'button', 'badge', '--json']).stdout);
    must(added.installCommand[0], [...added.installCommand.slice(1), '--ignore-workspace'], app);
    write(app, {
      'app/page.tsx': page(
        "import { Badge } from '@/caustic/components/badge';\nimport { Button } from '@/caustic/components/button';",
      ),
    });
    must('pnpm', ['exec', 'next', 'build'], app);
    const { html, css } = built(app);
    assert.match(html, /data-slot="button"/);
    assert.match(css, /\.rounded-/);
    assert.equal(caustic(app, ['check', 'app', 'caustic']).status, 0);
  });
});
