// `caustic check` rules against the fixtures: one bad file per rule plus a clean file that must stay silent.
//   pnpm -s test:check     (tsx --test packages/cli/tests/check/check.test.ts)
// Uses the generated packages/catalog/dist/catalog.json (run `pnpm catalog` first).
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { check, globToRegExp, rules, run, type Finding } from '../../src/check/index.ts';
import { testCatalog } from './cli.ts';

const here = dirname(fileURLToPath(import.meta.url));
const fixtures = join(here, 'fixtures');
const catalog = testCatalog();

async function findings(
  file: string,
  extra: { rules?: string[]; advisory?: boolean } = {},
): Promise<Finding[]> {
  const r = await run([join(fixtures, file)], { cwd: fixtures, advisory: true, ...extra }, catalog);
  return r.findings;
}
const pick = (fs: Finding[], rule: string) =>
  fs.filter((f) => f.rule === rule).map((f) => `${f.line}:${f.snippet}`);

void describe('caustic check', () => {
  void it('reports nothing on a clean file', async () => {
    const fs = await findings('clean.tsx');
    assert.deepEqual(
      fs.map((f) => `${f.rule} ${f.line} ${f.snippet}`),
      [],
    );
  });

  void it('token-unknown-class: utilities the theme does not produce, not plain class names', async () => {
    const fs = await findings('token-unknown-class.tsx');
    assert.deepEqual(pick(fs, 'token-unknown-class'), [
      '5:bg-red-500',
      '5:text-inverse',
      '6:text-sm',
      '6:leading-tight',
      '7:md:p-16',
      '8:bg-surfase-muted',
    ]);
    const tp = fs.find((f) => f.snippet === 'text-inverse');
    const surfase = fs.find((f) => f.snippet === 'bg-surfase-muted');
    const padding = fs.find((f) => f.snippet === 'md:p-16');
    assert.ok(tp && surfase && padding);
    assert.match(tp.fix, /text-text-inverse/);
    assert.match(surfase.fix, /bg-surface-muted/);
    assert.match(padding.message, /"md:" variant/);
    assert.equal(tp.docs, 'skills/caustic/reference/check.md#token-unknown-class');
  });

  void it('token-literal: colours are errors; lengths are warnings except on type, radius and shadow', async () => {
    const fs = await findings('token-literal.tsx');
    assert.deepEqual(
      fs
        .filter((f) => f.rule === 'token-literal')
        .map((f) => `${f.line}:${f.severity}:${f.snippet}`),
      [
        '5:error:bg-[#ff0000]',
        '5:warning:w-[37px]',
        '5:error:shadow-[0_1px_2px_rgba(0,0,0,0.2)]',
        "6:error:color: 'red'",
        '6:warning:width: 12',
        "6:warning:padding: '1rem 0'",
        '8:error:bg-[linear-gradient(to_right,white,var(--cs-color-surface-inverse))]',
        '9:error:text-[16px]',
        '9:error:rounded-[28px]',
        '9:warning:max-w-[42rem]',
        '9:error:fontSize: 13',
      ],
    );
  });

  void it('token-literal: exempts CSS grid track templates while still flagging padding, gaps and non-grid widths', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'caustic-check-grid-'));
    try {
      const file = join(dir, 'grid.tsx');
      writeFileSync(
        file,
        [
          'export function Layout() {',
          '  return (',
          '    <div className="grid grid-cols-[15rem_1fr] grid-rows-[48px_1fr] min-[900px]:grid-cols-[15.5rem_1fr] @min-[48rem]:grid-rows-[14rem_1fr] [grid-template-columns:14rem_1fr] max-w-page-narrow max-w-page-md max-w-page-lg max-w-page-xl h-shell-header-h top-shell-header-h w-shell-rail w-shell-sidebar-sm w-shell-sidebar-md w-shell-list w-shell-list-lg w-shell-inspector w-shell-toc">',
          '      <div className="p-[13px] gap-[18px] max-w-[54rem] text-[15px] rounded-[12px] bg-[#ff0000]" />',
          '    </div>',
          '  );',
          '}',
        ].join('\n'),
      );
      const r = await run([file], { cwd: dir, rules: ['token-literal', 'token-unknown-class'] }, catalog);
      assert.deepEqual(
        r.findings.map((f) => `${f.rule}:${f.line}:${f.severity}:${f.snippet}`),
        [
          'token-literal:4:warning:p-[13px]',
          'token-literal:4:warning:gap-[18px]',
          'token-literal:4:warning:max-w-[54rem]',
          'token-literal:4:error:text-[15px]',
          'token-literal:4:error:rounded-[12px]',
          'token-literal:4:error:bg-[#ff0000]',
        ],
      );
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  void it('token-literal: numeric durations and delays are warnings that name the tokens', async () => {
    const fs = await findings('token-duration.tsx', { rules: ['token-literal'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.severity}:${f.snippet}`),
      ['4:warning:duration-200', '4:warning:hover:delay-150'],
    );
    assert.equal(fs[0].message, '"duration-200" hard-codes 200ms.');
    assert.match(
      fs[0].fix,
      /duration-quick \(120\), swift \(180\), base \(220\), gentle \(280\), slow \(400\)/,
    );
  });

  void it('token-dark-variant', async () => {
    const fs = await findings('token-dark-variant.tsx');
    assert.deepEqual(pick(fs, 'token-dark-variant'), [
      '4:dark:bg-surface-raised',
      '4:hover:dark:text-text',
    ]);
    assert.equal(fs.length, 2);
  });

  void it('component-unknown: named imports the catalog does not export', async () => {
    const fs = await findings('component-unknown.tsx');
    assert.deepEqual(pick(fs, 'component-unknown'), ['1:Buton', '1:FancyCard']);
    assert.match(fs[0].fix, /Button/);
  });

  void it('prop-unknown: through aliases and Compound.Part, HTML and pass-through attributes allowed', async () => {
    const fs = await findings('prop-unknown.tsx');
    assert.deepEqual(pick(fs, 'prop-unknown'), [
      '5:colour="red"',
      '6:bogus="1"',
      '8:tonne="accent"',
    ]);
    const tonne = fs.find((f) => f.snippet.startsWith('tonne'));
    assert.ok(tonne);
    assert.match(tonne.fix, /Did you mean tone/);
  });

  void it('prop-invalid-value: string literals (and both branches of a conditional) outside the values', async () => {
    const fs = await findings('prop-invalid-value.tsx');
    assert.deepEqual(
      fs.filter((f) => f.rule === 'prop-invalid-value').map((f) => f.message.split(' is ')[0]),
      ['size="huge"', 'variant="solidd"', 'variant="loud"'],
    );
    const solidd = fs.find((f) => f.message.startsWith('variant="solidd"'));
    assert.ok(solidd);
    assert.match(solidd.fix, /variant="solid"/);
  });

  // Phase 5 (2026-11-26) removed every deprecated prop, so the catalog has none and prop-deprecated cannot fire.
  // A removed 1.0 prop (Input appearance) is now an unknown prop. Restore the advisory test when a prop is deprecated again.
  void it('prop-deprecated: a removed 1.0 prop is reported as unknown', async () => {
    const fs = await findings('prop-deprecated.tsx');
    assert.deepEqual(
      fs.map((f) => `${f.rule}:${f.severity}:${f.line}`),
      ['prop-unknown:error:4'],
    );
  });

  void it('prop-missing-label: warning, labelled through props, text, <Field> and <label>', async () => {
    const fs = await findings('prop-missing-label.tsx');
    assert.deepEqual(pick(fs, 'prop-missing-label'), ['11:<IconButton>', '12:<Switch />']);
    assert.ok(fs.every((f) => f.severity === 'warning'));
  });

  void it('prop-missing-label: a raw button with only an icon, named through aria-label, title or text otherwise', async () => {
    const fs = await findings('prop-missing-label-icon.tsx', { rules: ['prop-missing-label'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.snippet}`),
      ['7:<button type="button" onClick={go}>', '8:<button type="button">', '9:<Button>'],
    );
    assert.match(fs[0].message, /only an icon/);
  });

  void it('motion-literal: arbitrary durations, delays and curves and inline styles; tokens and var() pass', async () => {
    const fs = await findings('motion-literal.tsx', { rules: ['motion-literal'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.severity}:${f.snippet}`),
      [
        '5:warning:duration-[300ms]',
        '5:warning:delay-[0.2s]',
        '5:warning:ease-[cubic-bezier(0.4,0,0.2,1)]',
        '5:warning:animate-[spin_1s_linear_infinite]',
        '5:warning:[transition:opacity_200ms]',
        "6:warning:transition: 'opacity 200ms ease-out'",
        '6:warning:animationDuration: 400',
      ],
    );
    assert.equal(fs[0].message, '"duration-[300ms]" hard-codes 300ms.');
    assert.match(fs[0].fix, /var\(--cs-duration-base\)/);
  });

  void it('motion-overshoot: curves above 1 or below 0 outside ease-spring-soft', async () => {
    const fs = await findings('motion-overshoot.tsx', { rules: ['motion-overshoot'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.snippet}`),
      [
        '5:ease-[cubic-bezier(0.34,1.56,0.64,1)]',
        "6:transitionTimingFunction: 'cubic-bezier(0.5, -0.4, 0.5, 1.4)'",
        '7:ease-[linear(0,0.6,1.08,1)]',
      ],
    );
    assert.match(fs[0].fix, /ease-spring-soft/);
  });

  void it('a11y-click-on-static: onClick on a plain element without role, tabIndex or a key handler', async () => {
    const fs = await findings('a11y-click-on-static.tsx', { rules: ['a11y-click-on-static'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.snippet}`),
      [
        '4:<div onClick={go}>',
        '5:<span role="button" onClick={go}>',
        '6:<li tabIndex={0} onClick={go}>',
        '14:<div role="button" tabIndex={0} onClick={go}>',
        '15:<a onClick={go}>',
      ],
    );
    assert.match(fs[0].message, /no role and tabIndex/);
    assert.match(fs[1].message, /no tabIndex/);
    assert.match(fs[3]?.message ?? '', /cannot activate it/);
  });

  void it('a11y-tabindex-positive: numbers above 0, on elements and components', async () => {
    const fs = await findings('a11y-tabindex-positive.tsx', { rules: ['a11y-tabindex-positive'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.snippet}`),
      ['6:tabIndex={3}', '7:tabIndex={1}', '8:tabIndex="2"'],
    );
  });

  void it('a11y-img-alt: error for a missing alt; alt="", role=presentation and spread pass', async () => {
    const fs = await findings('a11y-img-alt.tsx', { rules: ['a11y-img-alt'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.severity}`),
      ['4:error'],
    );
  });

  void it('a11y-aria-hidden-focusable: error on controls and focusable elements, not on tabIndex -1 or disabled', async () => {
    const fs = await findings('a11y-aria-hidden-focusable.tsx', {
      rules: ['a11y-aria-hidden-focusable'],
    });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.severity}`),
      ['6:error', '7:error', '8:error', '9:error'],
    );
  });

  void it('compose-outside-parent: error in a complete tree, advisory when the parent may be elsewhere', async () => {
    const fs = await findings('compose-outside-parent.tsx');
    assert.deepEqual(
      fs.filter((f) => f.rule === 'compose-outside-parent').map((f) => `${f.line}:${f.severity}`),
      ['10:error', '15:error', '22:advisory'],
    );
    const hidden = await findings('compose-outside-parent.tsx', { advisory: false });
    assert.equal(hidden.length, 2);
  });

  void it('compose-reinvented: raw controls in a file that uses Caustic, with real components to use', async () => {
    const fs = await findings('compose-reinvented.tsx');
    assert.deepEqual(
      fs.map((f) => f.line),
      [6, 7, 8, 10, 11],
    );
    assert.ok(fs.every((f) => f.rule === 'compose-reinvented' && f.severity === 'warning'));
    assert.match(fs[0].fix, /Button .*npx @caustic-ui\/cli show button/);
    assert.match(fs[4].fix, /Tabs/);
    assert.deepEqual(await findings('no-caustic.tsx'), []);
  });

  void it('layout-sibling-margin: flags sibling margins and space-x/y; allows 0, auto, negative bleeds, symmetric divider bands', async () => {
    const fs = await findings('layout-sibling-margin.tsx', { rules: ['layout-sibling-margin'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.severity}:${f.snippet}`),
      [
        '7:warning:mt-16',
        '7:warning:mb-8',
        '7:warning:ml-4',
        '7:warning:mr-12',
        '7:warning:ms-8',
        '7:warning:me-8',
        '8:warning:space-x-8',
        '8:warning:space-y-16',
        '9:warning:mt-24',
        '10:warning:mt-24',
      ],
    );
  });

  void it('layout-card-in-card: error when Card or WellCard nests inside Card or WellCard', async () => {
    const fs = await findings('layout-card-in-card.tsx', { rules: ['layout-card-in-card'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.severity}:${f.snippet}`),
      [
        '4:error:<Card>',
        '12:error:<Card>',
        '13:error:<WellCard>',
        '18:error:<Card>',
        '19:error:<WellCard>',
      ],
    );
    assert.match(fs[0]?.message ?? '', /<Card> is nested inside <Card>/);
    assert.match(fs[2]?.message ?? '', /<WellCard> is nested inside <Card>/);
    assert.match(fs[3]?.message ?? '', /<Card> is nested inside <WellCard>/);
  });

  void it('typo-semibold-banned: flags font-semibold in class strings', async () => {
    const fs = await findings('typo-semibold-banned.tsx', { rules: ['typo-semibold-banned'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.severity}:${f.snippet}`),
      ['6:warning:font-semibold', '7:warning:hover:font-semibold'],
    );
  });

  void it('typo-raw-measure: flags raw max-w-[Nch] arbitrary measures', async () => {
    const fs = await findings('typo-raw-measure.tsx', { rules: ['typo-raw-measure'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.severity}:${f.snippet}`),
      ['6:warning:max-w-[45ch]', '7:warning:max-w-[65ch]', '8:warning:max-w-[72.5ch]'],
    );
    assert.match(fs[0]?.fix ?? '', /max-w-measure-narrow/);
  });

  void it('geometry-depth-double: error when shadow-edge coexists with shadow-sm/md/lg in the same unprefixed state', async () => {
    const fs = await findings('geometry-depth-double.tsx', { rules: ['geometry-depth-double'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.severity}:${f.snippet}`),
      [
        '6:error:shadow-edge shadow-md',
        '7:error:shadow-edge-strong shadow-lg',
        '8:error:shadow-edge shadow-sm',
      ],
    );
  });

  void it('compose-multi-primary: warns on 2+ non-danger solid Buttons in the same band; handles conditionals and nested scopes', async () => {
    const fs = await findings('compose-multi-primary.tsx', { rules: ['compose-multi-primary'] });
    assert.deepEqual(
      fs.map((f) => `${f.line}:${f.severity}:${f.snippet}`),
      [
        '9:warning:<Button>',
        '15:warning:<Button variant="solid" tone="info">',
        '20:warning:<Button variant="solid">',
        '24:warning:<Button>',
        '30:warning:<Button>',
      ],
    );
  });

  void it('suppression needs a reason and the matching rule', async () => {
    const r = await run([join(fixtures, 'suppression.tsx')], { cwd: fixtures }, catalog);
    assert.deepEqual(
      r.findings.map((f) => `${f.line}:${f.snippet}`),
      ['9:w-[391px]', '11:w-[392px]'],
    );
    assert.match(r.findings[0].message, /no reason/);
    assert.equal(r.summary.suppressed, 1);
  });

  void it('--rules runs a subset; an unknown rule is an input error', async () => {
    const fs = await findings('token-literal.tsx', { rules: ['token-dark-variant'] });
    assert.equal(fs.length, 0);
    await assert.rejects(
      run([join(fixtures, 'clean.tsx')], { cwd: fixtures, rules: ['nope'] }, catalog),
      /unknown rule nope/,
    );
  });

  void it('.caustic/config.json ignoreRules and ignoreFiles', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'caustic-check-'));
    try {
      mkdirSync(join(dir, '.caustic'));
      mkdirSync(join(dir, 'src/legacy'), { recursive: true });
      writeFileSync(
        join(dir, 'src/a.tsx'),
        `export const A = () => <div className="dark:bg-surface-muted w-[37px]" />;\n`,
      );
      writeFileSync(
        join(dir, 'src/legacy/b.tsx'),
        `export const B = () => <div className="w-[37px]" />;\n`,
      );
      writeFileSync(
        join(dir, '.caustic/config.json'),
        JSON.stringify({ ignoreRules: ['token-dark-variant'], ignoreFiles: ['src/legacy/**'] }),
      );
      const r = await run(['src'], { cwd: dir }, catalog);
      assert.deepEqual(
        r.findings.map((f) => `${f.file}:${f.rule}`),
        ['src/a.tsx:token-literal'],
      );
      writeFileSync(join(dir, '.caustic/config.json'), '{ nope');
      await assert.rejects(run(['src'], { cwd: dir }, catalog), /not valid JSON/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  void it('every rule has its section in skills/caustic/reference/check.md', () => {
    const doc = readFileSync(join(here, '../../../../skills/caustic/reference/check.md'), 'utf8');
    const marked: string[] = [...doc.matchAll(/<!-- rule:([a-z0-9-]+) -->/g)].map(
      (m) => m[1] ?? '',
    );
    assert.deepEqual(marked.toSorted(), rules.map((r) => r.id).toSorted());
    for (const r of rules) assert.ok(doc.includes(`<a id="${r.id}"></a>`), r.id);
  });

  void it('globs', () => {
    assert.ok(globToRegExp('src/legacy/**').test('src/legacy/x/y.tsx'));
    assert.ok(globToRegExp('*.stories.tsx').test('src/a/b.stories.tsx'));
    assert.ok(!globToRegExp('src/*.tsx').test('src/a/b.tsx'));
  });

  void it('exit codes and output streams', async () => {
    const cli = join(here, 'cli.ts');
    const exec = (...args: string[]) =>
      spawnSync(process.execPath, ['--import', 'tsx', cli, ...args], {
        cwd: fixtures,
        encoding: 'utf8',
      });
    const bad = exec('token-literal.tsx');
    assert.equal(bad.status, 1);
    assert.equal(bad.stdout, '');
    assert.match(bad.stderr, /^token-literal\.tsx\n {2}line 5: \[token-literal\] bg-\[#ff0000\]\n/);
    assert.match(bad.stderr, /→ /);
    assert.match(bad.stderr, /\d+ errors, \d+ warnings in 1 file\n$/);
    const warnOnly = exec('compose-reinvented.tsx');
    assert.equal(warnOnly.status, 0);
    const json = exec('--json', 'token-dark-variant.tsx');
    const parsed = JSON.parse(json.stdout);
    assert.deepEqual(Object.keys(parsed.findings[0]).toSorted(), [
      'column',
      'docs',
      'file',
      'fix',
      'line',
      'message',
      'rule',
      'severity',
      'snippet',
    ]);
    assert.equal(parsed.summary.errors, 2);
    const gh = exec('--github', 'token-dark-variant.tsx');
    assert.match(
      gh.stdout,
      /^::error file=token-dark-variant\.tsx,line=4,col=\d+::\[token-dark-variant\] /m,
    );
    assert.equal(exec('missing.tsx').status, 2);
    const list = exec('--list-rules', '--json');
    assert.equal(list.status, 0);
    assert.equal(JSON.parse(list.stdout).rules.length, 22);
  });

  void it('check() returns the exit code', async (t) => {
    // Silence the findings; the mock is restored when the test ends.
    t.mock.method(process.stderr, 'write', () => true);
    assert.equal(await check([join(fixtures, 'clean.tsx')], { cwd: fixtures }, catalog), 0);
    assert.equal(await check([join(fixtures, 'token-literal.tsx')], { cwd: fixtures }, catalog), 1);
    assert.equal(await check([], { cwd: fixtures }, catalog), 2);
  });
});
