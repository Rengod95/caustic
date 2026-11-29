// Gateway self-test: the pure rules, each proven on a passing and a failing synthetic snippet. No browser, and no
// component file is touched: every snippet is written to a temp file in a mkdtempSync directory, read back, and handed
// to the rule with a file name and text.
// Colour language rules CL1–CL7 (checks/color-language.ts) come first; then the G2 rules (checks/g2-static.ts):
// tone, shadow-prop, font-mono, middle-dot, P2 spectrum and literal-color.
// Usage: pnpm check:selftest   (tsx packages/gateway/src/selftest.ts). Exit 1 when a case is wrong.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import {
  checkComponent,
  slotContrast,
  type ColorConfig,
  type RuleId,
  type Source,
} from './checks/color-language.ts';
import {
  fontMonoHits,
  literalColorHits,
  middleDotHits,
  principleHits,
  scanSource,
  shadowPropHits,
  staleIdHits,
  loadPrinciples,
  toneHits,
  type Hit,
} from './checks/g2-static.ts';

// ── Colour language rule cases ──
const cfg: ColorConfig = {
  migrated: [],
  slotOnlyBlocking: [],
  contrastBlocking: false,
  literalColorAllow: { colourMath: ['color-picker'], contentFixtures: ['theme-gallery'] },
  designOverContrast: {},
  designAllow: {},
};
const known = new Set([
  'danger-soft',
  'danger-solid',
  'danger-text',
  'danger-on',
  'ink-solid',
  'ink-hover',
  'ink-on',
  'fill-hover',
  'fill-pressed',
  'fill-selected',
  'accent-soft',
  'accent-fill',
  'surface-base',
  'surface-inverse',
  'surface-muted',
  'danger-wash',
  'danger-edge',
  'text-primary',
  'text-disabled',
  'focus-ring',
  'border-default',
]);
const v = (body: string): Source[] => [
  {
    rel: 'x/x.variants.ts',
    text: `import { cva } from 'class-variance-authority';\n${body}\n`,
    fixture: false,
  },
];
const fx = (body: string): Source[] => [{ rel: 'x/x.fixture.tsx', text: body, fixture: true }];
interface RuleCase {
  rule: RuleId;
  name: string;
  id?: string;
  src?: Source[];
  css?: string;
  hit: boolean;
}
const css = (text: string, on: string, soft: string, graphic: string) =>
  `:root {\n  --cs-color-surface: oklch(1 0 0);\n  --cs-danger-text: ${text};\n  --cs-danger-wash: ${soft};\n  --cs-danger-solid: oklch(0.54 0.13 25);\n  --cs-danger-on: ${on};\n  --cs-danger-graphic: ${graphic};\n}\n`;
const ruleCases: RuleCase[] = [
  {
    rule: 'CL1',
    hit: false,
    name: 'slot tokens only',
    src: v(
      "export const x = cva('bg-danger-wash text-danger-text hover:bg-danger-wash shadow-[inset_0_0_0_1px_var(--cs-danger-border)]');",
    ),
  },
  {
    rule: 'CL1',
    hit: true,
    name: 'legacy alias material-rim',
    src: v("export const x = cva('bg-transparent hover:bg-material-rim');"),
  },
  {
    rule: 'CL1',
    hit: false,
    name: 'interaction fill is a live token',
    src: v("export const x = cva('bg-transparent hover:bg-fill-pressed text-text-disabled');"),
  },
  {
    rule: 'CL1',
    hit: true,
    name: 'ramp step read directly',
    src: v("export const x = cva('shadow-[inset_0_0_0_1px_var(--cs-danger-light-7)]');"),
  },
  {
    rule: 'CL2',
    hit: false,
    name: 'disabled as colour',
    src: v(
      "export const x = cva('disabled:bg-surface-muted disabled:text-text-disabled data-[disabled]:pointer-events-none');",
    ),
  },
  {
    rule: 'CL2',
    hit: true,
    name: 'disabled:opacity-42',
    src: v("export const x = cva('disabled:pointer-events-none disabled:opacity-42');"),
  },
  {
    rule: 'CL2',
    hit: true,
    name: 'cn(disabled && opacity)',
    src: [
      {
        rel: 'x/x.tsx',
        text: "import { cn } from '../../lib/cn.ts';\nexport const X = ({ disabled }: { disabled?: boolean }) => <div className={cn('flex', disabled && 'opacity-42')} />;\n",
        fixture: false,
      },
    ],
  },
  {
    rule: 'CL3',
    hit: false,
    name: 'soft hover stays soft',
    src: v(
      "export const x = cva('', { variants: { tone: { danger: 'bg-danger-wash hover:bg-danger-wash active:bg-danger-wash', ghost: 'bg-transparent hover:bg-fill-hover' } } });",
    ),
  },
  {
    rule: 'CL3',
    hit: true,
    name: 'danger soft -> solid on hover',
    src: v(
      "export const x = cva('', { variants: { tone: { danger: 'bg-danger-wash text-danger-text hover:bg-danger-solid hover:text-danger-on' } } });",
    ),
  },
  {
    rule: 'CL3',
    hit: true,
    name: 'pressed chip turns ink',
    src: v(
      "export const x = cva('aria-pressed:bg-surface-inverse', { variants: { tone: { danger: 'bg-danger-wash text-danger-text' } } });",
    ),
  },
  {
    rule: 'CL4',
    hit: false,
    name: 'selection edge + focus on focus only',
    src: v(
      "export const x = cva('aria-checked:shadow-[inset_0_0_0_1px_var(--cs-selection-edge)] focus-visible:shadow-focus aria-checked:focus-visible:shadow-focus');",
    ),
  },
  {
    rule: 'CL4',
    hit: true,
    name: 'selected drawn with focus-field',
    src: v(
      "export const x = cva('data-[state=checked]:bg-surface-muted data-[state=checked]:shadow-[var(--cs-focus-field)]');",
    ),
  },
  {
    rule: 'CL5',
    hit: false,
    name: 'invalid edge + focus ring together',
    src: v(
      "export const x = cva('focus-within:shadow-[var(--cs-focus-field)] data-[invalid]:shadow-[inset_0_0_0_1px_var(--cs-danger-border-strong)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-danger-border-strong),var(--cs-focus)]');",
    ),
  },
  {
    rule: 'CL5',
    hit: false,
    name: 'danger-edge invalid edge and inset-ring-0 clear',
    src: v(
      "export const x = cva('data-[invalid]:inset-ring-0 focus-within:shadow-[var(--cs-focus-field)] data-[invalid]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus-field)]');",
    ),
  },
  {
    rule: 'CL5',
    hit: true,
    name: 'invalid erases focus',
    src: v(
      "export const x = cva('focus-within:shadow-[var(--cs-focus-field)] data-[invalid]:shadow-[inset_0_0_0_1px_var(--cs-danger-border-strong)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-danger-border-strong)]');",
    ),
  },
  {
    rule: 'CL5',
    hit: true,
    name: 'invalid and focus fight over box-shadow',
    src: v(
      "export const x = cva('focus-visible:shadow-[var(--cs-focus-field)] data-[invalid]:shadow-[inset_0_0_0_1px_var(--cs-danger-border-strong)]');",
    ),
  },
  {
    rule: 'CL5',
    hit: true,
    name: 'invalid edge is not danger border-strong',
    src: v("export const x = cva('data-[invalid]:border-danger-solid');"),
  },
  {
    rule: 'CL6',
    hit: false,
    name: 'colour math on the allowlist',
    id: 'color-picker',
    src: [
      {
        rel: 'x/x.tsx',
        text: 'export const ramp = (h: number) => `hsl(${h} 100% 50%)`;\n',
        fixture: false,
      },
    ],
  },
  {
    rule: 'CL6',
    hit: false,
    name: 'content fixture on the allowlist',
    id: 'theme-gallery',
    src: fx("export const themes = ['#f7f8fa', '#0e7f93'];\n"),
  },
  {
    rule: 'CL6',
    hit: true,
    name: 'template literal colour in code',
    src: [
      {
        rel: 'x/x.tsx',
        text: 'export const tint = (l: number) => `oklch(${l} 0 0)`;\n',
        fixture: false,
      },
    ],
  },
  {
    rule: 'CL6',
    hit: true,
    name: 'literal stage colour in a fixture',
    src: fx('export default <div className="bg-[oklch(0.2_0.01_260/0.1)] p-4" />;\n'),
  },
  {
    rule: 'CL7',
    hit: false,
    name: 'slot pairs meet their floors',
    css: css(
      'oklch(0.45 0.13 25)',
      'oklch(0.995 0 0)',
      'oklch(0.905 0.051 25)',
      'oklch(0.618 0.13 25)',
    ),
  },
  {
    rule: 'CL7',
    hit: true,
    name: 'text on soft-hover below 4.5',
    css: css(
      'oklch(0.62 0.13 25)',
      'oklch(0.995 0 0)',
      'oklch(0.905 0.051 25)',
      'oklch(0.618 0.13 25)',
    ),
  },
];
let ruleFailed = 0;
for (const k of ruleCases) {
  const hits =
    k.css !== undefined
      ? slotContrast(k.css).hits.filter((h) => h.expected !== undefined)
      : checkComponent(k.id ?? 'x', k.src ?? [], cfg, known);
  const mine = hits.filter((h) => h.rule === k.rule);
  const ok = k.hit ? mine.length > 0 : mine.length === 0;
  if (!ok) ruleFailed++;
  console.log(
    `${ok ? (k.hit ? 'CATCH' : 'PASS ') : 'MISS '} ${k.rule} ${k.name}${ok ? '' : `: expected ${k.hit ? 'a hit' : 'no hit'}, got ${mine.map((h) => `${h.where} ${h.message}`).join(' | ') || 'nothing'}`}`,
  );
}
console.log(`\n${ruleCases.length - ruleFailed}/${ruleCases.length} colour rule cases correct\n`);

// ── G2 rule cases: synthetic snippets, a passing and a failing case for each rule ──
// `check` is the finding name the case looks for. Snippets use the ids and files named here; 'x' is in no allowlist,
// 'button' is in tone.allow, 'dialog' in shadow.floating, 'avatar' has a kind=agent scope, 'code-diff' is in fontMono.allow.
interface SnippetCase {
  check: string;
  name: string;
  id: string;
  file: string;
  text: string;
  hit: boolean;
  run: (id: string, rel: string, text: string) => Hit[];
}
const snippetCases: SnippetCase[] = [
  {
    check: 'tone',
    name: 'plain props, no tone',
    id: 'x',
    file: 'x/x.tsx',
    hit: false,
    text: 'interface XProps { label: string }\nexport const X = ({ label }: XProps) => <span data-slot="x">{label}</span>;\n',
    run: toneHits,
  },
  {
    check: 'tone',
    name: 'tone in a props type',
    id: 'x',
    file: 'x/x.tsx',
    hit: true,
    text: "export interface XProps { tone?: 'a' | 'b' }\n",
    run: toneHits,
  },
  {
    check: 'tone',
    name: 'tone axis in cva',
    id: 'x',
    file: 'x/x.variants.ts',
    hit: true,
    text: "import { cva } from 'class-variance-authority';\nexport const xVariants = cva('x', { variants: { tone: { a: 'bg-a', b: 'bg-b' } } });\n",
    run: toneHits,
  },
  {
    check: 'tone',
    name: 'tone key in a compound variant',
    id: 'x',
    file: 'x/x.variants.ts',
    hit: true,
    text: "import { cva } from 'class-variance-authority';\nexport const xVariants = cva('x', { compoundVariants: [{ tone: 'a', className: 'bg-a' }] });\n",
    run: toneHits,
  },
  {
    check: 'tone',
    name: 'tone destructured from the props',
    id: 'x',
    file: 'x/x.tsx',
    hit: true,
    text: 'interface XProps { label: string }\nexport const X = ({ tone, label }: XProps) => <span data-slot="x">{label}{tone}</span>;\n',
    run: toneHits,
  },
  {
    check: 'tone',
    name: 'tone on the component part in a fixture',
    id: 'x',
    file: 'x/x.fixture.tsx',
    hit: true,
    text: 'export default <XItem tone="a" />;\n',
    run: toneHits,
  },
  {
    check: 'tone',
    name: 'tone on another component',
    id: 'x',
    file: 'x/x.fixture.tsx',
    hit: false,
    text: 'export default <Button tone="a" />;\n',
    run: toneHits,
  },
  {
    check: 'tone',
    name: 'tone on an allowed component',
    id: 'button',
    file: 'button/button.tsx',
    hit: false,
    text: "export interface ButtonProps { tone?: 'a' | 'b' }\n",
    run: toneHits,
  },
  {
    check: 'shadow-prop',
    name: 'plain props, no shadow',
    id: 'x',
    file: 'x/x.tsx',
    hit: false,
    text: 'export interface XProps { label: string }\n',
    run: shadowPropHits,
  },
  {
    check: 'shadow-prop',
    name: 'shadow prop in a props type',
    id: 'x',
    file: 'x/x.tsx',
    hit: true,
    text: 'export interface XProps { shadow?: boolean }\n',
    run: shadowPropHits,
  },
  {
    check: 'shadow-prop',
    name: 'shadow axis in cva',
    id: 'x',
    file: 'x/x.variants.ts',
    hit: true,
    text: "import { cva } from 'class-variance-authority';\nexport const xVariants = cva('x', { variants: { shadow: { on: 'bg-a' } } });\n",
    run: shadowPropHits,
  },
  {
    check: 'shadow-prop',
    name: 'shadow on the component part',
    id: 'x',
    file: 'x/x.tsx',
    hit: true,
    text: 'export const X = () => <XItem shadow />;\n',
    run: shadowPropHits,
  },
  {
    check: 'shadow-prop',
    name: 'shadow prop on a floating component',
    id: 'dialog',
    file: 'dialog/dialog.tsx',
    hit: false,
    text: 'export interface DialogProps { shadow?: boolean }\n',
    run: shadowPropHits,
  },
  {
    check: 'font-mono',
    name: 'no monospace class',
    id: 'x',
    file: 'x/x.variants.ts',
    hit: false,
    text: "import { cva } from 'class-variance-authority';\nexport const xVariants = cva('text-ui text-text-primary');\n",
    run: fontMonoHits,
  },
  {
    check: 'font-mono',
    name: 'font-mono in cn()',
    id: 'x',
    file: 'x/x.tsx',
    hit: true,
    text: "import { cn } from '../../lib/cn.ts';\nexport const X = () => <span className={cn('font-mono text-ui')} />;\n",
    run: fontMonoHits,
  },
  {
    check: 'font-mono',
    name: 'font-mono behind a variant',
    id: 'x',
    file: 'x/x.variants.ts',
    hit: true,
    text: "import { cva } from 'class-variance-authority';\nexport const xVariants = cva('text-ui hover:font-mono');\n",
    run: fontMonoHits,
  },
  {
    check: 'font-mono',
    name: 'font-mono on a code component',
    id: 'code-diff',
    file: 'code-diff/code-diff.tsx',
    hit: false,
    text: "import { cn } from '../../lib/cn.ts';\nexport const X = () => <span className={cn('font-mono')} />;\n",
    run: fontMonoHits,
  },
  {
    check: 'font-mono',
    name: 'text-mono without font-mono',
    id: 'x',
    file: 'x/x.tsx',
    hit: false,
    text: "import { cn } from '../../lib/cn.ts';\nexport const X = () => <span className={cn('text-mono')} />;\n",
    run: fontMonoHits,
  },
  {
    check: 'middle-dot',
    name: 'comma between parts',
    id: 'x',
    file: 'x/x.fixture.tsx',
    hit: false,
    text: 'export default <span>2 min, ready</span>;\n',
    run: (_id, rel, text) => middleDotHits(rel, text),
  },
  {
    check: 'middle-dot',
    name: 'middle dot in JSX text',
    id: 'x',
    file: 'x/x.fixture.tsx',
    hit: true,
    text: 'export default <span>Ready · 2 min</span>;\n',
    run: (_id, rel, text) => middleDotHits(rel, text),
  },
  {
    check: 'middle-dot',
    name: 'middle dot in a string literal',
    id: 'x',
    file: 'x/x.tsx',
    hit: true,
    text: "export const label = 'Ready · 2 min';\n",
    run: (_id, rel, text) => middleDotHits(rel, text),
  },
  {
    check: 'middle-dot',
    name: 'middle dot in a template chunk',
    id: 'x',
    file: 'x/x.tsx',
    hit: true,
    text: 'export const label = (n: number) => `${n} · min`;\n',
    run: (_id, rel, text) => middleDotHits(rel, text),
  },
  {
    check: 'P2 spectrum',
    name: 'agent utility in the agent variant',
    id: 'avatar',
    file: 'avatar/avatar.tsx',
    hit: false,
    text: "import { cva } from 'class-variance-authority';\nexport const avatarVariants = cva('size-8', { variants: { kind: { agent: 'agent-rim bg-surface-inverse', user: 'bg-surface-raised' } } });\n",
    run: principleHits,
  },
  {
    check: 'P2 spectrum',
    name: 'agent utility in a component not listed',
    id: 'x',
    file: 'x/x.variants.ts',
    hit: true,
    text: "import { cva } from 'class-variance-authority';\nexport const xVariants = cva('agent-rim bg-surface-inverse');\n",
    run: principleHits,
  },
  {
    check: 'P2 spectrum',
    name: 'agent utility in another variant',
    id: 'avatar',
    file: 'avatar/avatar.variants.ts',
    hit: true,
    text: "import { cva } from 'class-variance-authority';\nexport const avatarVariants = cva('', { variants: { kind: { user: 'agent-rim' } } });\n",
    run: principleHits,
  },
  {
    check: 'principles-id',
    name: 'every listed id has a folder',
    id: 'x',
    file: 'principles.json',
    hit: false,
    text: '',
    run: () => staleIdHits(loadPrinciples(), () => true),
  },
  {
    check: 'principles-id',
    name: 'a listed id without a folder',
    id: 'x',
    file: 'principles.json',
    hit: true,
    text: '',
    run: () => staleIdHits(loadPrinciples(), (id) => id !== 'nav-list'),
  },
  {
    check: 'P3 flat',
    name: 'inset-ring is an edge, not a highlight',
    id: 'x',
    file: 'x/x.variants.ts',
    hit: false,
    text: "import { cva } from 'class-variance-authority';\nexport const xVariants = cva('inset-ring inset-ring-border');\n",
    run: principleHits,
  },
  {
    check: 'P3 flat',
    name: 'inset-shadow highlight on a control',
    id: 'x',
    file: 'x/x.variants.ts',
    hit: true,
    text: "import { cva } from 'class-variance-authority';\nexport const xVariants = cva('inset-shadow-sm');\n",
    run: principleHits,
  },
  {
    check: 'P3 flat',
    name: 'gradient fill on a control',
    id: 'x',
    file: 'x/x.variants.ts',
    hit: true,
    text: "import { cva } from 'class-variance-authority';\nexport const xVariants = cva('bg-linear-to-b from-surface to-surface-muted');\n",
    run: principleHits,
  },
  {
    check: 'dynamic-class',
    name: 'template of module constants',
    id: 'x',
    file: 'x/x.variants.ts',
    hit: false,
    text: "import { cva } from 'class-variance-authority';\nconst A = 'bg-surface';\nconst B = [A, 'p-8'].join(' ');\nexport const xVariants = cva('x', { variants: { v: { a: `${B} text-text` } } });\n",
    run: (_id, rel, text) => scanSource(rel, text).hits,
  },
  {
    check: 'dynamic-class',
    name: 'template of a runtime value',
    id: 'x',
    file: 'x/x.variants.ts',
    hit: true,
    text: "import { cva } from 'class-variance-authority';\nexport const xVariants = (c: string) => cva(`bg-${c}`);\n",
    run: (_id, rel, text) => scanSource(rel, text).hits,
  },
  {
    check: 'inline-style',
    name: 'cssVars spread and the caller style',
    id: 'x',
    file: 'x/x.tsx',
    hit: false,
    text: "export const X = ({ style }: { style?: object }) => <div style={{ ...style, ...cssVars({ '--a': '1' }) }} />;\n",
    run: (_id, rel, text) => scanSource(rel, text).hits,
  },
  {
    check: 'inline-style',
    name: 'a real style property',
    id: 'x',
    file: 'x/x.tsx',
    hit: true,
    text: 'export const X = () => <div style={{ width: 4 }} />;\n',
    run: (_id, rel, text) => scanSource(rel, text).hits,
  },
  {
    check: 'literal-color',
    name: 'classes only',
    id: 'x',
    file: 'x/x.tsx',
    hit: false,
    text: 'export const X = () => <span className="bg-surface-raised text-text-primary" />;\n',
    run: (_id, rel, text) => literalColorHits(rel, text),
  },
  {
    check: 'literal-color',
    name: 'literal colour in a string',
    id: 'x',
    file: 'x/x.tsx',
    hit: true,
    text: "export const tint = 'oklch(0.5 0.1 250)';\n",
    run: (_id, rel, text) => literalColorHits(rel, text),
  },
];

const dir = mkdtempSync(join(tmpdir(), 'caustic-selftest-'));
let snippetFailed = 0;
try {
  for (const k of snippetCases) {
    const path = join(dir, k.file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, k.text);
    const mine = k.run(k.id, k.file, readFileSync(path, 'utf8')).filter((h) => h.check === k.check);
    const ok = k.hit ? mine.length > 0 : mine.length === 0;
    if (!ok) snippetFailed++;
    console.log(
      `${ok ? (k.hit ? 'CATCH' : 'PASS ') : 'MISS '} ${k.check} ${k.name}${ok ? '' : `: expected ${k.hit ? 'a hit' : 'no hit'}, got ${mine.map((h) => `${h.where} ${h.message}`).join(' | ') || 'nothing'}`}`,
    );
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(
  `\n${snippetCases.length - snippetFailed}/${snippetCases.length} G2 rule cases correct`,
);
process.exit(ruleFailed || snippetFailed ? 1 : 0);
