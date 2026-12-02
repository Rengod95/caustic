// caustic init / add / diff / update against a small synthetic registry and against the built one (apps/docs/public/registry).
//   pnpm -s test:check
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { parseArgs } from '../../src/args.ts';
import {
  AUTH_COMMANDS,
  INIT_FLAGS,
  REGISTRY_COMMANDS,
  authCommand,
  initProject,
  registryCommand,
} from '../../src/registry/commands.ts';
import {
  FORMAT_VERSION,
  parseItem,
  RegistryFormatError,
  sha256,
  type RegistryItem,
} from '../../src/registry/item.ts';
import { rewriteImports, unifiedDiff } from '../../src/registry/rewrite.ts';

const here = dirname(fileURLToPath(import.meta.url));
const builtRegistry = join(here, '../../../../apps/docs/public/registry');

const tmp = () => mkdtempSync(join(tmpdir(), 'caustic-registry-'));

function item(
  id: string,
  files: Record<string, string>,
  registryDependencies: string[] = [],
  version = '1.0.0',
  dependencies: Record<string, string> = {},
): RegistryItem {
  return {
    formatVersion: FORMAT_VERSION,
    id,
    kind: 'component',
    title: id,
    version,
    dependencies,
    registryDependencies,
    files: Object.entries(files).map(([path, content]) => ({
      path,
      content,
      sha256: sha256(content),
    })),
  };
}

function writeRegistry(dir: string, items: RegistryItem[]) {
  mkdirSync(dir, { recursive: true });
  const entries = items.map((i) => ({
    id: i.id,
    kind: i.kind,
    title: i.title,
    files: i.files.map((f) => f.path),
    dependencies: i.dependencies,
    registryDependencies: i.registryDependencies,
  }));
  writeFileSync(
    join(dir, 'index.json'),
    JSON.stringify({ formatVersion: FORMAT_VERSION, version: '1.0.0', items: entries }),
  );
  for (const i of items) writeFileSync(join(dir, `${i.id}.json`), JSON.stringify(i));
}

/** Runs one CLI command in-process; returns its exit code and what it printed. */
async function run(argv: string[]): Promise<{ code: number; out: string }> {
  const [name, ...rest] = argv;
  const chunks: string[] = [];
  const write = process.stdout.write.bind(process.stdout);
  const errWrite = console.error;
  process.stdout.write = (chunk: string | Uint8Array) => {
    chunks.push(String(chunk));
    return true;
  };
  console.error = (...a: unknown[]) => {
    chunks.push(a.join(' '));
  };
  try {
    if (name === 'init') {
      const p = parseArgs(rest, ['json', 'force', ...INIT_FLAGS.bools], [...INIT_FLAGS.values]);
      await initProject(p, String(p.flags.cwd));
      return { code: 0, out: '' };
    }
    if (name === 'login' || name === 'logout') {
      const spec = AUTH_COMMANDS[name];
      const p = parseArgs(rest, ['json', ...spec.bools], [...spec.values]);
      const code = authCommand(name, p);
      return { code, out: chunks.join('') };
    }
    if (name !== 'add' && name !== 'diff' && name !== 'update')
      throw new Error(`unknown command ${name}`);
    const spec = REGISTRY_COMMANDS[name];
    const p = parseArgs(rest, ['json', ...spec.bools], [...spec.values]);
    const code = await registryCommand(name, p);
    return { code, out: chunks.join('') };
  } finally {
    process.stdout.write = write;
    console.error = errWrite;
  }
}

const read = (...p: string[]) => readFileSync(join(...p), 'utf8');

void describe('rewriteImports', () => {
  void it('keeps same-folder imports relative and drops .ts endings', () => {
    assert.equal(
      rewriteImports(
        "import { a } from './button.variants.ts';",
        'components/button/button.tsx',
        '@/c',
      ),
      "import { a } from './button.variants';",
    );
  });
  void it('uses the alias for imports into another folder', () => {
    assert.equal(
      rewriteImports(
        'import { cn } from \'../../lib/cn.ts\';\nexport * from "../icon-button/index.ts";',
        'components/button/button.tsx',
        '@/caustic',
      ),
      'import { cn } from \'@/caustic/lib/cn\';\nexport * from "@/caustic/components/icon-button/index";',
    );
  });
  void it('falls back to relative paths without an alias', () => {
    assert.equal(
      rewriteImports("import { cn } from '../../lib/cn.ts';", 'components/button/button.tsx', ''),
      "import { cn } from '../../lib/cn';",
    );
  });
  void it('keeps json and css endings and handles side-effect and dynamic imports', () => {
    assert.equal(
      rewriteImports(
        "import s from '../tokens/tw-merge.json' with { type: 'json' };\nimport './x.ts';\nconst m = import('../hooks/use.ts');",
        'lib/cn.ts',
        '',
      ),
      "import s from '../tokens/tw-merge.json' with { type: 'json' };\nimport './x';\nconst m = import('../hooks/use');",
    );
  });
  void it('leaves package imports alone', () => {
    const src = "import { cva } from 'class-variance-authority';";
    assert.equal(rewriteImports(src, 'components/button/button.tsx', '@/c'), src);
  });
});

void describe('unifiedDiff', () => {
  void it('is empty for equal text and marks changed lines otherwise', () => {
    assert.equal(unifiedDiff('a\nb', 'a\nb', 'x', 'y'), '');
    const d = unifiedDiff('a\nb\nc', 'a\nB\nc', 'x', 'y');
    assert.match(d, /^--- x\n\+\+\+ y\n@@/);
    assert.match(d, /-b\n\+B/);
  });
});

void describe('registry items', () => {
  void it('rejects a file whose sha256 does not match and an unknown format version', () => {
    const good = item('a', { 'lib/a.ts': 'export const a = 1;\n' });
    assert.equal(parseItem(JSON.parse(JSON.stringify(good))).id, 'a');
    assert.throws(
      () => parseItem({ ...good, files: [{ ...good.files[0], content: 'changed' }] }),
      RegistryFormatError,
    );
    assert.throws(() => parseItem({ ...good, formatVersion: 2 }), /not supported/);
  });
});

void describe('init, add, diff, update (synthetic registry)', () => {
  const regDir = tmp();
  const app = tmp();
  const v1 = [
    item('lib-util', { 'lib/util.ts': 'export const util = 1;\n' }),
    item(
      'thing',
      {
        'components/thing/thing.tsx':
          "import { util } from '../../lib/util.ts';\nexport const Thing = () => util;\n",
        'components/thing/index.ts': "export * from './thing.tsx';\n",
      },
      ['lib-util'],
      '1.0.0',
      { cva: '1.0.0', react: '19.0.0' },
    ),
    item('styles', { 'styles.css': '@import "tailwindcss";\n' }),
  ];
  writeRegistry(regDir, v1);
  writeFileSync(join(app, 'package.json'), JSON.stringify({ dependencies: { react: '19.0.0' } }));
  mkdirSync(join(app, 'src'));
  writeFileSync(
    join(app, 'tsconfig.json'),
    '{ "compilerOptions": { "paths": { "@/*": ["./src/*"] } } }',
  );

  void it('init detects the folder, the alias and writes caustic.json', async () => {
    await run(['init', '--cwd', app, '--registry', regDir]);
    const config = JSON.parse(read(app, 'caustic.json'));
    assert.equal(config.dir, 'src/caustic');
    assert.equal(config.alias, '@/caustic');
    assert.equal(config.registry, regDir);
    assert.deepEqual(config.installed, {});
  });

  void it('add copies the item and its registry dependencies, rewrites imports and lists the npm packages', async () => {
    const r = await run(['add', 'thing', '--cwd', app, '--json']);
    assert.equal(r.code, 0);
    const result = JSON.parse(r.out);
    assert.deepEqual(result.items, ['lib-util', 'thing', 'styles']);
    assert.equal(
      read(app, 'src/caustic/components/thing/thing.tsx'),
      "import { util } from '@/caustic/lib/util';\nexport const Thing = () => util;\n",
    );
    assert.equal(read(app, 'src/caustic/components/thing/index.ts'), "export * from './thing';\n");
    assert.deepEqual(result.packages, [{ name: 'cva', version: '1.0.0' }]);
    assert.deepEqual(result.installCommand.slice(0, 2), ['npm', 'install']);
    assert.equal(read(app, 'src/index.css'), '@import "./caustic/styles.css";\n');
    const config = JSON.parse(read(app, 'caustic.json'));
    assert.equal(config.installed.thing.version, '1.0.0');
    assert.equal(
      config.installed.thing.files['components/thing/thing.tsx'],
      sha256(read(app, 'src/caustic/components/thing/thing.tsx')),
    );
  });

  void it('add skips installed items and refuses to overwrite an unknown file that differs', async () => {
    const again = JSON.parse((await run(['add', 'thing', '--cwd', app, '--json'])).out);
    assert.deepEqual(again.skipped, ['thing']);
    await assert.rejects(run(['add', 'nope', '--cwd', app]), /unknown registry item "nope"/);
  });

  void it('exit code 2 when the registry cannot be read', async () => {
    const r = await run(['add', 'thing', '--cwd', app, '--registry', join(app, 'missing')]);
    assert.equal(r.code, 2);
  });

  void it('diff is empty while nothing changed, update keeps local edits and refuses conflicts without --force', async () => {
    assert.match((await run(['diff', '--cwd', app])).out, /matches the registry/);
    const thing = join(app, 'src/caustic/components/thing/thing.tsx');
    writeFileSync(thing, `${read(thing)}// local note\n`);
    const edited = (await run(['diff', 'thing', '--cwd', app])).out;
    assert.match(edited, /edited in the app/);
    assert.match(edited, /-\/\/ local note|\+?\/\/ local note/);
    // Registry 1.1.0 changes thing.tsx and lib/util.ts.
    writeRegistry(regDir, [
      item('lib-util', { 'lib/util.ts': 'export const util = 2;\n' }, [], '1.1.0'),
      item(
        'thing',
        {
          'components/thing/thing.tsx':
            "import { util } from '../../lib/util.ts';\nexport const Thing = () => util + 1;\n",
          'components/thing/index.ts': "export * from './thing.tsx';\n",
        },
        ['lib-util'],
        '1.1.0',
        { cva: '1.0.0' },
      ),
      item('styles', { 'styles.css': '@import "tailwindcss";\n' }),
    ]);
    assert.match((await run(['diff', 'lib-util', '--cwd', app])).out, /newer version/);
    const refused = await run(['update', '--cwd', app]);
    assert.equal(refused.code, 1);
    assert.match(refused.out, /refused src\/caustic\/components\/thing\/thing\.tsx/);
    assert.match(read(app, 'src/caustic/lib/util.ts'), /util = 2/);
    assert.match(read(thing), /local note/);
    const forced = await run(['update', 'thing', '--force', '--cwd', app]);
    assert.equal(forced.code, 0);
    assert.doesNotMatch(read(thing), /local note/);
    assert.equal(JSON.parse(read(app, 'caustic.json')).installed.thing.version, '1.1.0');
  });

  void it('--dry-run writes nothing', async () => {
    writeRegistry(regDir, [
      item('lib-util', { 'lib/util.ts': 'export const util = 3;\n' }, [], '1.2.0'),
      item('thing', { 'components/thing/thing.tsx': 'x\n' }, [], '1.2.0'),
      item('styles', { 'styles.css': '@import "tailwindcss";\n' }),
    ]);
    const r = await run(['update', 'lib-util', '--dry-run', '--cwd', app]);
    assert.match(r.out, /would update/);
    assert.match(read(app, 'src/caustic/lib/util.ts'), /util = 2/);
  });

  void it('cleans up', () => {
    rmSync(regDir, { recursive: true, force: true });
    rmSync(app, { recursive: true, force: true });
  });
});

void describe('add from the built registry', () => {
  void it(
    'copies composer with its dependencies into an app without an alias',
    { skip: !existsSync(join(builtRegistry, 'index.json')) },
    async () => {
      const app = tmp();
      try {
        writeFileSync(join(app, 'package.json'), '{}');
        await run(['init', '--cwd', app, '--registry', builtRegistry]);
        const r = JSON.parse((await run(['add', 'composer', '--cwd', app, '--json'])).out);
        for (const id of [
          'composer',
          'button',
          'icon-button',
          'icons',
          'lib-cn',
          'styles',
          'tokens',
        ])
          assert.ok(r.items.includes(id), `${id} was added`);
        const composer = read(app, 'caustic/components/composer/composer.tsx');
        assert.doesNotMatch(composer, /from '\.\.?\/[^']*\.tsx?'/);
        assert.match(composer, /from '\.\.\/button\/button'/);
        assert.match(read(app, 'caustic/lib/cn.ts'), /from '\.\.\/tokens\/tw-merge\.json'/);
        assert.ok(r.packages.some((p: { name: string }) => p.name === 'class-variance-authority'));
      } finally {
        rmSync(app, { recursive: true, force: true });
      }
    },
  );
});

void describe('authenticated Pro registry (login / add pro/* / logout)', () => {
  void it('authenticates with Bearer token and resolves Pro + Core dependencies', async () => {
    const coreDir = tmp();
    const proDir = tmp();
    const app = tmp();
    const authDir = tmp();
    const authFile = join(authDir, 'auth.json');
    const prevAuthFile = process.env.CAUSTIC_AUTH_FILE;
    const prevKey = process.env.CAUSTIC_LICENSE_KEY;
    const prevProReg = process.env.CAUSTIC_PRO_REGISTRY;
    delete process.env.CAUSTIC_LICENSE_KEY;
    delete process.env.CAUSTIC_PRO_REGISTRY;
    process.env.CAUSTIC_AUTH_FILE = authFile;

    writeRegistry(coreDir, [
      item('button', { 'components/button/button.tsx': 'export const Button = () => null;\n' }),
      item('styles', { 'styles.css': '@import "tailwindcss";\n' }),
    ]);
    writeRegistry(proDir, [
      item('_internal', { 'blocks/_internal/cn.ts': 'export const cn = () => "";\n' }),
      item(
        'pro-billing',
        {
          'blocks/pro-billing/pro-billing.tsx':
            "import { cn } from '../../_internal/cn.ts';\nexport const ProBilling = () => cn();\n",
        },
        ['_internal', 'button'],
      ),
    ]);

    const expectedToken = 'test_pro_key_1234';
    const server = createServer((req, res) => {
      if (req.headers.authorization !== `Bearer ${expectedToken}`) {
        res.statusCode = 401;
        res.setHeader('content-type', 'application/json');
        res.end(JSON.stringify({ error: 'Unauthorized' }));
        return;
      }
      const name = (req.url ?? '/index.json').replace(/^\//, '');
      const file = join(proDir, name);
      if (!existsSync(file)) {
        res.statusCode = 404;
        res.end('{}');
        return;
      }
      res.statusCode = 200;
      res.setHeader('content-type', 'application/json');
      res.end(readFileSync(file, 'utf8'));
    });

    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
    const address = server.address();
    const port = typeof address === 'object' && address !== null ? address.port : 0;
    const proUrl = `http://127.0.0.1:${port}`;

    try {
      writeFileSync(join(app, 'package.json'), '{}');
      await run(['init', '--cwd', app, '--registry', coreDir]);

      // 1. Unauthenticated Pro add fails cleanly
      process.env.CAUSTIC_PRO_REGISTRY = proUrl;
      const errWrite = process.stderr.write.bind(process.stderr);
      const errs: string[] = [];
      process.stderr.write = (chunk: string | Uint8Array) => {
        errs.push(String(chunk));
        return true;
      };
      let unauthCode = 0;
      try {
        unauthCode = (await run(['add', 'pro/pro-billing', '--cwd', app])).code;
      } finally {
        process.stderr.write = errWrite;
      }
      assert.equal(unauthCode, 2);
      assert.match(errs.join(''), /401/);

      // 2. Login stores masked token + proRegistry
      delete process.env.CAUSTIC_PRO_REGISTRY;
      const loginOut = await run(['login', expectedToken, '--registry', proUrl]);
      assert.equal(loginOut.code, 0);
      assert.ok(existsSync(authFile));
      assert.doesNotMatch(loginOut.out, new RegExp(expectedToken));
      assert.match(loginOut.out, /1234/);

      // 3. Authenticated add pro/pro-billing installs Pro block, Pro _internal, and Core button
      const addRes = await run(['add', 'pro/pro-billing', '--cwd', app, '--json']);
      assert.equal(addRes.code, 0);
      const parsed = JSON.parse(addRes.out);
      assert.ok(parsed.items.includes('pro/pro-billing'));
      assert.ok(parsed.items.includes('pro/_internal'));
      assert.ok(parsed.items.includes('button'));
      assert.ok(existsSync(join(app, 'caustic/blocks/pro-billing/pro-billing.tsx')));
      assert.ok(existsSync(join(app, 'caustic/blocks/_internal/cn.ts')));
      assert.ok(existsSync(join(app, 'caustic/components/button/button.tsx')));

      // 4. diff matches across both Pro and Core items
      const diffRes = await run(['diff', '--cwd', app]);
      assert.equal(diffRes.code, 0);
      assert.match(diffRes.out, /the app matches the registry/);

      // 5. Logout deletes credentials
      const logoutRes = await run(['logout']);
      assert.equal(logoutRes.code, 0);
      assert.ok(!existsSync(authFile));
    } finally {
      server.close();
      if (prevAuthFile === undefined) delete process.env.CAUSTIC_AUTH_FILE;
      else process.env.CAUSTIC_AUTH_FILE = prevAuthFile;
      if (prevKey === undefined) delete process.env.CAUSTIC_LICENSE_KEY;
      else process.env.CAUSTIC_LICENSE_KEY = prevKey;
      if (prevProReg === undefined) delete process.env.CAUSTIC_PRO_REGISTRY;
      else process.env.CAUSTIC_PRO_REGISTRY = prevProReg;
      rmSync(coreDir, { recursive: true, force: true });
      rmSync(proDir, { recursive: true, force: true });
      rmSync(app, { recursive: true, force: true });
      rmSync(authDir, { recursive: true, force: true });
    }
  });
});
