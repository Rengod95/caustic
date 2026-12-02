// Per-file analysis: parses consumer code with the TypeScript compiler API (no type checker, no rendering) and runs the
// rules over className strings, style objects, @caustic-ui/react imports and the JSX that uses them.
import ts from 'typescript';
import type { Catalog, CatalogComponent, CatalogPart, CatalogProp } from '@caustic-ui/catalog';
import {
  arbitraryValue,
  literalsIn,
  LENGTH_PROPS,
  looksLikeUtility,
  NON_COLOR_PROPS,
  splitVariants,
} from './classes.ts';
import { htmlAttributes, isPassThrough } from './html.ts';
import type { RuleId, Severity } from './rules.ts';
import { ruleById } from './rules.ts';
import { closest, defined, oneLine } from './text.ts';
import type { Theme } from './theme.ts';
import { run } from '../run.ts';

export type RawFinding = {
  rule: RuleId;
  severity: Severity;
  line: number;
  column: number;
  snippet: string;
  message: string;
  fix: string;
};

const PACKAGE = '@caustic-ui/react';
// Where a literal length replaces a token (type, line height, tracking, radius, shadow): an error, not a layout warning.
const TOKENISED_ROOT =
  /^-?(text|leading|tracking|rounded(-[a-z]{1,2})?|shadow|inset-shadow|drop-shadow|text-shadow)$/;
const TOKENISED_PROPERTY =
  /^(font-size|line-height|letter-spacing|border(-[a-z]+)*-radius|box-shadow|text-shadow)$/;
const TOKENISED_STYLE =
  /^(fontSize|lineHeight|letterSpacing|border(\w*)Radius|boxShadow|textShadow)$/;
const CLASS_FNS = new Set([
  'cn',
  'clsx',
  'cx',
  'classnames',
  'classNames',
  'twMerge',
  'twJoin',
  'cva',
  'tv',
]);
// Exports of @caustic-ui/react that are not components (utilities and hooks); the catalog lists components only.
const NON_COMPONENT_EXPORTS = new Set(['cn', 'useControllableState', 'useScrub', 'scrubValue']);

// ---- design grammar helpers ----
const RAW_MEASURE_RE = /^max-w-\[\d+(?:\.\d+)?ch\]$/;
const RESTING_EDGE_RE = /^shadow-edge(?:-strong)?$/;
const FLOATING_SHADOW_RE = /^shadow-(?:sm|md|lg)$/;
const SEMANTIC_MARGIN_VALUE =
  /^(?:px|xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|card|card-sm|panel|section|section-lg|page)$/;
const SEMANTIC_SPACE_VALUE = /^(?:px|xs|sm|md|lg|xl|2xl|3xl|4xl|5xl)$/;
const PRIMARY_SCOPE_INTRINSIC = new Set(['section', 'header', 'footer']);
const PRIMARY_SCOPE_CAUSTIC = new Set(['CardFooter', 'DialogFooter']);
const CARD_EXPORTS = new Set(['Card', 'WellCard']);
const MAX_CLASS_BRANCHES = 32;

type ClassToken = { cls: string; at: number; variants: string[]; utility: string };

function isPositiveSpaceValue(value: string, allowSurface: boolean): boolean {
  if (value === '0' || value === 'auto' || value === 'reverse') return false;
  if (/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(value)) return Number(value) > 0;
  if ((allowSurface ? SEMANTIC_MARGIN_VALUE : SEMANTIC_SPACE_VALUE).test(value)) return true;
  if (/^\[.+\]$/.test(value)) {
    const inner = value.slice(1, -1).trim();
    if (inner.startsWith('-') || /^0(?:[a-z%]+)?$/i.test(inner)) return false;
    return true;
  }
  if (/^\(--.+\)$/.test(value)) return true;
  return false;
}

function mergeClassBranches(a: ClassToken[][], b: ClassToken[][]): ClassToken[][] {
  if (b.length === 1 && (b[0]?.length ?? 0) === 0) return a;
  if (a.length === 1 && (a[0]?.length ?? 0) === 0) return b;
  const out: ClassToken[][] = [];
  for (const left of a) {
    for (const right of b) {
      out.push([...left, ...right]);
      if (out.length >= MAX_CLASS_BRANCHES) return out;
    }
  }
  return out;
}

function parseClassTokens(
  s: string,
  base: number,
  wholeStart: boolean,
  wholeEnd: boolean,
): ClassToken[] {
  const out: ClassToken[] = [];
  const re = /\S+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index === 0 && !wholeStart) continue;
    if (m.index + m[0].length === s.length && !wholeEnd) continue;
    const cls = m[0];
    if (!cls || cls.length > 200) continue;
    const { variants, utility } = splitVariants(cls);
    out.push({ cls, at: base + m.index, variants, utility });
  }
  return out;
}

// ---- motion helpers ----
const MOTION_STYLE_TIME = /^(transition|animation)(Duration|Delay)?$/;
const MOTION_STYLE_CURVE = /^(transition|animation)TimingFunction$/;
const MOTION_STYLE_NUMERIC = /^(transition|animation)(Duration|Delay)$/;
const MOTION_TOKEN_FIX =
  'Use a duration token (duration-quick, swift, base, gentle, slow, or the pair ease-spring duration-spring) and an easing token (ease-standard, ease-out, ease-in-out, ease-drawer). In style, reference var(--cs-duration-base) or var(--cs-ease-standard).';
const OVERSHOOT_FIX =
  'Nothing passes its target. Only a directly manipulated input (a slider thumb) may overshoot, through ease-spring-soft. Elsewhere use ease-standard, ease-out or ease-in-out, or the pair ease-spring duration-spring for a spring.';
/** Literal times and easing curves in a CSS value, ignoring var() references. */
function motionOf(value: string): { times: string[]; curves: string[]; overshoot: string[] } {
  const v = value.replace(/var\([^)]*\)/g, ' ').replace(/_/g, ' ');
  const times = [...v.matchAll(/(^|[^\w.#-])(\d*\.?\d+)(ms|s)\b/g)]
    .filter((m) => Number(m[2]) !== 0)
    .map((m) => `${m[2]}${m[3]}`);
  const curves: string[] = [];
  const overshoot: string[] = [];
  for (const m of v.matchAll(/cubic-bezier\(([^)]*)\)/g)) {
    const nums = (m[1] ?? '')
      .split(/[\s,]+/)
      .filter(Boolean)
      .map(Number);
    const y = [nums[1], nums[3]].filter((n): n is number => n !== undefined && !Number.isNaN(n));
    (y.some((n) => n > 1 || n < 0) ? overshoot : curves).push(m[0].replace(/\s+/g, ' '));
  }
  for (const m of v.matchAll(/linear\(([^)]*)\)/g)) {
    const stops = (m[1] ?? '').split(',').map((x) => Number(x.trim().split(/\s+/)[0]));
    if (stops.some((n) => !Number.isNaN(n) && (n > 1 || n < 0))) overshoot.push('linear(…)');
  }
  return { times, curves, overshoot };
}

// ---- accessibility helpers ----
// Elements with no interactive role of their own: an onClick here needs a role and a tabIndex (or a real control).
const STATIC_TAGS = new Set([
  'div',
  'span',
  'p',
  'li',
  'ul',
  'ol',
  'section',
  'article',
  'header',
  'footer',
  'main',
  'aside',
  'td',
  'th',
  'tr',
  'dd',
  'dt',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
]);
// Items of composite widgets (listbox, menu, tablist, tree, grid): the container owns focus and keys (roving tabIndex or aria-activedescendant).
const COMPOSITE_ITEM_ROLES = new Set([
  'option',
  'menuitem',
  'menuitemcheckbox',
  'menuitemradio',
  'tab',
  'treeitem',
  'gridcell',
  'row',
]);
// Icon libraries: a child imported from one of these carries no text of its own.
const ICON_MODULE =
  /(^|[/@-])(icons?|lucide-react|heroicons|phosphor-react|react-icons)(\/|$)|@phosphor-icons|@tabler\/icons|@radix-ui\/react-icons/;
const NAME_ATTR = /^(aria-label|aria-labelledby|title|label)$/;

const isTrue = (a: ts.JsxAttribute | undefined): boolean => {
  if (!a) return false;
  const i = a.initializer;
  if (!i) return true;
  if (ts.isStringLiteral(i)) return i.text === 'true';
  return ts.isJsxExpression(i) && i.expression?.kind === ts.SyntaxKind.TrueKeyword;
};
const numberOf = (a: ts.JsxAttribute | undefined): number | undefined => {
  const i = a?.initializer;
  if (!i) return undefined;
  if (ts.isStringLiteral(i))
    return i.text.trim() !== '' && !Number.isNaN(Number(i.text)) ? Number(i.text) : undefined;
  if (!ts.isJsxExpression(i) || !i.expression) return undefined;
  const e = i.expression;
  if (ts.isNumericLiteral(e)) return Number(e.text);
  if (
    ts.isPrefixUnaryExpression(e) &&
    e.operator === ts.SyntaxKind.MinusToken &&
    ts.isNumericLiteral(e.operand)
  )
    return -Number(e.operand.text);
  return undefined;
};
/** An inline handler that only stops propagation or the default action: a wrapper, not a control. */
const isGuardHandler = (a: ts.JsxAttribute): boolean => {
  const init = a.initializer;
  const e = init && ts.isJsxExpression(init) ? init.expression : undefined;
  if (!e || !(ts.isArrowFunction(e) || ts.isFunctionExpression(e))) return false;
  let body: ts.Node = e.body;
  if (ts.isBlock(body)) {
    const only = body.statements.length === 1 ? body.statements[0] : undefined;
    if (!only || !ts.isExpressionStatement(only)) return false;
    body = only.expression;
  }
  return (
    ts.isCallExpression(body) &&
    ts.isPropertyAccessExpression(body.expression) &&
    /^(stopPropagation|preventDefault)$/.test(body.expression.name.text)
  );
};

// ---- catalog index ----

export type CatalogIndex = {
  byExport: Map<string, CatalogComponent>;
  partByExport: Map<string, CatalogPart>;
  byName: Map<string, CatalogComponent>;
  allExports: Set<string>;
};

export function indexCatalog(catalog: Catalog): CatalogIndex {
  const byExport = new Map<string, CatalogComponent>();
  const partByExport = new Map<string, CatalogPart>();
  const byName = new Map<string, CatalogComponent>();
  for (const comp of Object.values(catalog.components)) {
    byName.set(comp.name, comp);
    for (const e of [comp.name, ...(comp.exports ?? [])])
      if (!byExport.has(e)) byExport.set(e, comp);
    for (const p of comp.parts ?? []) partByExport.set(p.name, p);
  }
  return { byExport, partByExport, byName, allExports: new Set(byExport.keys()) };
}

// Raw elements a Caustic component covers, by component name (looked up in the catalog before suggesting).
const INPUT_TYPES: Record<string, string[]> = {
  checkbox: ['Checkbox'],
  radio: ['RadioGroup'],
  range: ['Slider'],
  number: ['NumberField', 'Input'],
  text: ['Input'],
  email: ['Input'],
  search: ['Input'],
  password: ['Input'],
  url: ['Input'],
  tel: ['Input'],
};
const RAW_TAGS: Record<string, string[]> = {
  button: ['Button', 'IconButton'],
  select: ['Select'],
  textarea: ['Textarea'],
  dialog: ['Dialog'],
  progress: ['Progress'],
  meter: ['Progress'],
};
const RAW_ROLES: Record<string, string[]> = {
  tab: ['Tabs'],
  switch: ['Switch'],
  dialog: ['Dialog'],
  menu: ['Menu'],
  tooltip: ['Tooltip'],
};

// Deprecation marks on a catalog prop: `deprecated: true` for the prop, and deprecated values either as
// `deprecatedValues: string[]` or as `deprecated: string[]`; `replacement` / `replacements[value]` name the current form.
type Deprecatable = CatalogProp & {
  deprecated?: boolean | string[];
  deprecatedValues?: string[];
  replacement?: string;
  replacements?: Record<string, string>;
};
const deprecatedValues = (def: Deprecatable | undefined) =>
  new Set([
    ...(def?.deprecatedValues ?? []),
    ...(Array.isArray(def?.deprecated) ? def.deprecated : []),
  ]);
/** The current form: an explicit `replacement`, else the "Deprecated: use …" sentence of the description. */
const replacementOf = (def: Deprecatable) =>
  def.replacement ?? def.description?.match(/^deprecated[:.]?\s*use\s+([^.]+)/i)?.[1]?.trim();

type Opening = ts.JsxOpeningElement | ts.JsxSelfClosingElement;
const isIntrinsic = (tag: ts.JsxTagNameExpression) =>
  ts.isIdentifier(tag) && /^[a-z]/.test(tag.text);
const elementOf = (o: Opening): ts.Node => (ts.isJsxOpeningElement(o) ? o.parent : o);
const attrsOf = (o: Opening) => o.attributes.properties;
/** The first line of a source text. */
const firstLine = (s: string): string => s.split('\n')[0] ?? s;
/** Name of the component a function defines (function X, const X = () =>, const X = memo(() =>)), else undefined. */
const definedName = (fn: ts.Node): string | undefined => {
  if (ts.isFunctionDeclaration(fn)) return fn.name?.text;
  if (!ts.isArrowFunction(fn) && !ts.isFunctionExpression(fn)) return undefined;
  let p: ts.Node = fn.parent;
  while (ts.isCallExpression(p) || ts.isParenthesizedExpression(p)) p = p.parent;
  if (p !== fn.parent && !ts.isVariableDeclaration(p)) return undefined; // a callback (map, render prop): keep walking
  return ts.isVariableDeclaration(p) && ts.isIdentifier(p.name) ? p.name.text : undefined;
};
const stringValues = (a: ts.JsxAttribute): { value: string; node: ts.Node }[] => {
  const init = a.initializer;
  if (!init) return [];
  if (ts.isStringLiteral(init)) return [{ value: init.text, node: init }];
  if (!ts.isJsxExpression(init) || !init.expression) return [];
  const out: { value: string; node: ts.Node }[] = [];
  const v = (e: ts.Expression) => {
    if (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e))
      out.push({ value: e.text, node: e });
    else if (ts.isConditionalExpression(e)) {
      v(e.whenTrue);
      v(e.whenFalse);
    } else if (ts.isParenthesizedExpression(e)) v(e.expression);
  };
  v(init.expression);
  return out;
};
type Step = 'yes' | 'unknown' | 'nested' | 'skip';
type Ctx = 'yes' | 'no' | 'unknown';

/** `copied` matches the module specifiers of components copied into the app by `caustic add` (see check/index.ts). */
export function analyzeFile(
  fileName: string,
  text: string,
  idx: CatalogIndex,
  theme: Theme | undefined,
  enabled: Set<RuleId>,
  copied?: RegExp,
): RawFinding[] {
  const kind = /\.[jt]sx$/.test(fileName)
    ? ts.ScriptKind.TSX
    : /\.jsx?$|\.[mc]js$/.test(fileName)
      ? ts.ScriptKind.JSX
      : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(
    fileName,
    text,
    ts.ScriptTarget.Latest,
    true,
    kind === ts.ScriptKind.JSX ? ts.ScriptKind.TSX : kind,
  );
  const findings: RawFinding[] = [];
  const pos = (p: number) => {
    const lc = sf.getLineAndCharacterOfPosition(p);
    return { line: lc.line + 1, column: lc.character + 1 };
  };
  const report = (
    rule: RuleId,
    at: number,
    snippet: string,
    message: string,
    fix: string,
    severity?: Severity,
  ) => {
    if (!enabled.has(rule)) return;
    findings.push({
      rule,
      severity: severity ?? defined(ruleById.get(rule), 'a known rule id').severity,
      ...pos(at),
      snippet: oneLine(snippet),
      message,
      fix,
    });
  };

  // ---- imports from @caustic-ui/react ----
  const locals = new Map<string, string>(); // local name → export name
  const namespaces = new Set<string>();
  let usesCaustic = false;
  const iconLocals = new Set<string>(); // local names imported from an icon library
  for (const st of sf.statements) {
    if (
      ts.isImportDeclaration(st) &&
      ts.isStringLiteral(st.moduleSpecifier) &&
      ICON_MODULE.test(st.moduleSpecifier.text) &&
      st.importClause &&
      !st.importClause.isTypeOnly
    ) {
      const ic = st.importClause;
      if (ic.name) iconLocals.add(ic.name.text);
      if (ic.namedBindings && ts.isNamedImports(ic.namedBindings))
        for (const el of ic.namedBindings.elements)
          if (!el.isTypeOnly) iconLocals.add(el.name.text);
    }
    if (
      !ts.isImportDeclaration(st) ||
      !ts.isStringLiteral(st.moduleSpecifier) ||
      (st.moduleSpecifier.text !== PACKAGE && !copied?.test(st.moduleSpecifier.text))
    )
      continue;
    const clause = st.importClause;
    if (!clause || clause.isTypeOnly) continue;
    if (clause.namedBindings && ts.isNamespaceImport(clause.namedBindings)) {
      namespaces.add(clause.namedBindings.name.text);
      usesCaustic = true;
    }
    if (clause.namedBindings && ts.isNamedImports(clause.namedBindings)) {
      for (const el of clause.namedBindings.elements) {
        if (el.isTypeOnly) continue;
        usesCaustic = true;
        const imported = (el.propertyName ?? el.name).text;
        locals.set(el.name.text, imported);
        if (idx.allExports.has(imported) || NON_COMPONENT_EXPORTS.has(imported)) continue;
        const near = closest(imported, idx.allExports, 3);
        const fix = near.length
          ? `Did you mean ${near.join(', ')}? Run \`${run('find "<need>"')}\` to pick a component.`
          : `Run \`${run('list')}\` or \`${run('find "<need>"')}\` to pick a component that exists.`;
        // Lower-case names may be utilities (cardVariants …) the catalog does not list: advisory only.
        report(
          'component-unknown',
          el.getStart(),
          el.getText(),
          `"${imported}" is not exported by @caustic-ui/react.`,
          fix,
          /^[A-Z]/.test(imported) ? undefined : 'advisory',
        );
      }
    }
  }

  const resolveTag = (tag: ts.JsxTagNameExpression): string | undefined => {
    if (ts.isIdentifier(tag)) return locals.get(tag.text);
    if (ts.isPropertyAccessExpression(tag) && ts.isIdentifier(tag.expression)) {
      const left = tag.expression.text,
        right = tag.name.text;
      if (namespaces.has(left)) return right;
      const base = locals.get(left);
      if (base && idx.allExports.has(base + right)) return base + right; // Card.Header → CardHeader
    }
    return undefined;
  };
  const tagText = (tag: ts.JsxTagNameExpression) => tag.getText(sf);

  // ---- local components (for walking up through them) ----
  const localFns = new Map<string, ts.Node>();
  const usagesOf = new Map<string, ts.Node[]>();
  const scan = (n: ts.Node) => {
    if (ts.isFunctionDeclaration(n) && n.name) localFns.set(n.name.text, n);
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer) {
      let init: ts.Node = n.initializer;
      while (ts.isCallExpression(init) && init.arguments[0]) init = init.arguments[0]; // memo(forwardRef(fn))
      if (ts.isArrowFunction(init) || ts.isFunctionExpression(init))
        localFns.set(n.name.text, init);
    }
    if (
      (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) &&
      ts.isIdentifier(n.tagName)
    ) {
      const list = usagesOf.get(n.tagName.text) ?? [];
      list.push(elementOf(n));
      usagesOf.set(n.tagName.text, list);
    }
    ts.forEachChild(n, scan);
  };
  scan(sf);

  const rendersMatching = (fn: ts.Node, match: (exp: string | undefined) => boolean): boolean => {
    let found = false;
    const v = (n: ts.Node) => {
      if (found) return;
      if (
        (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) &&
        match(resolveTag(n.tagName))
      ) {
        found = true;
        return;
      }
      ts.forEachChild(n, v);
    };
    v(fn);
    return found;
  };

  /**
   * Walks from a JSX element up its tree (through children, prop slots, callbacks such as map, and the in-file usages
   * of the local component that returns it) and asks `test` about each enclosing element.
   * 'yes' when a matching ancestor exists; 'no' when the tree is complete and has none; 'unknown' when the tree leaves
   * the file (an exported component returning it at its root, a variable, an imported wrapper component).
   */
  const contextOf = (
    start: ts.Node,
    test: (o: Opening) => Step,
    entryNested: Ctx,
    depth = 0,
    nestedIn = false,
    seen = new Set<string>(),
  ): Ctx => {
    let unknown = false,
      nested = nestedIn;
    let prev: ts.Node = start;
    for (let n: ts.Node | undefined = start.parent; n; prev = n, n = n.parent) {
      let o: Opening | undefined;
      if (ts.isJsxElement(n) && prev !== n.openingElement) o = n.openingElement;
      else if (ts.isJsxSelfClosingElement(n) || ts.isJsxOpeningElement(n)) o = n; // reached through a prop slot
      if (o) {
        const r = test(o);
        if (r === 'yes') return 'yes';
        if (r === 'unknown') unknown = true;
        if (r === 'nested') nested = true;
        continue;
      }
      if (ts.isFunctionDeclaration(n) || ts.isArrowFunction(n) || ts.isFunctionExpression(n)) {
        const name = definedName(n);
        if (name === undefined) continue;
        if (!/^[A-Z]/.test(name) || unknown) return 'unknown';
        const uses: ts.Node[] = seen.has(name) ? [] : (usagesOf.get(name) ?? []);
        if (!uses.length || depth >= 3) return nested ? entryNested : 'unknown';
        const next = new Set(seen).add(name);
        const results = uses.map((u) => contextOf(u, test, entryNested, depth + 1, nested, next));
        if (results.includes('yes')) return 'yes';
        return results.every((r) => r === 'no') ? 'no' : 'unknown';
      }
      if (ts.isVariableDeclaration(n) || ts.isSourceFile(n) || ts.isClassDeclaration(n))
        return 'unknown';
    }
    return 'unknown';
  };

  /**
   * Test for compose-outside-parent: inside any export of the part's own component ('yes'). Another Caustic component
   * in between may compose the part on purpose (MessageCode in AgentRequestProse), so it makes the answer 'unknown';
   * plain elements and fragments are transparent.
   */
  const parentTest =
    (comp: CatalogComponent, allowed: Set<string>) =>
    (o: Opening): Step => {
      const tag = o.tagName;
      if (isIntrinsic(tag)) return 'nested';
      const exp = resolveTag(tag);
      if (exp) return allowed.has(exp) ? 'yes' : 'unknown';
      const name = tagText(tag);
      if (name === 'Fragment' || name === 'React.Fragment') return 'skip';
      const local = ts.isIdentifier(tag) ? localFns.get(tag.text) : undefined;
      if (local) return rendersMatching(local, (e) => !!e && allowed.has(e)) ? 'yes' : 'nested';
      return 'unknown'; // a component from another file may render the parent
    };

  // ---- class strings ----
  const seenStrings = new Set<ts.Node>();
  /**
   * token-literal: a literal colour is an error. A literal length is a warning (page layout widths and grid tracks are
   * legitimate in a consumer's screen), except where tokens cover it: type, radius and shadow stay errors.
   */
  const reportLiterals = (
    lits: string[],
    tokenised: boolean,
    at: number,
    snippet: string,
    lead: string,
    fix: string,
  ) => {
    const lengths = lits.filter((l) => /\d(px|rem)$/.test(l));
    const colours = lits.filter((l) => !lengths.includes(l));
    if (colours.length)
      report('token-literal', at, snippet, `${lead} the colour ${colours.join(', ')}.`, fix);
    if (lengths.length)
      report(
        'token-literal',
        at,
        snippet,
        `${lead} ${lengths.join(', ')}${tokenised ? ' where a token exists' : ''}.`,
        fix,
        tokenised ? 'error' : 'warning',
      );
  };
  const reportMotion = (at: number, snippet: string, subject: string, value: string) => {
    const m = motionOf(value);
    const lits = [...m.times, ...m.curves];
    if (lits.length)
      report(
        'motion-literal',
        at,
        snippet,
        `${subject} hard-codes ${lits.join(', ')}.`,
        MOTION_TOKEN_FIX,
      );
    if (m.overshoot.length)
      report(
        'motion-overshoot',
        at,
        snippet,
        `${subject} uses an easing that overshoots its target (${m.overshoot.join(', ')}).`,
        OVERSHOOT_FIX,
      );
  };
  const checkMotionClass = (
    cls: string,
    utility: string,
    arb: { value: string; property?: string } | undefined,
    at: number,
  ) => {
    if (!arb) return;
    const root = arb.property ? undefined : utility.slice(0, utility.indexOf('-['));
    if (
      arb.property
        ? /^(transition|animation)(-duration|-delay|-timing-function)?$/.test(arb.property)
        : ['duration', 'delay', 'ease', 'animate'].includes(root ?? '')
    ) {
      reportMotion(at, cls, `"${cls}"`, arb.value);
    }
  };
  const checkClassToken = (cls: string, at: number) => {
    if (!cls || cls.length > 200) return;
    const { variants, utility } = splitVariants(cls);
    if (variants.includes('dark')) {
      report(
        'token-dark-variant',
        at,
        cls,
        `"${cls}" uses the dark: variant.`,
        `Drop the dark: variant${variants.length > 1 || utility ? ` and keep "${[...variants.filter((v) => v !== 'dark'), utility].join(':')}"` : ''}; the semantic tokens switch with the theme.`,
      );
    }
    const arb = arbitraryValue(utility);
    if (arb && !arb.property?.startsWith('--')) {
      const root = arb.property ? '' : utility.slice(0, utility.indexOf('-['));
      const isGridTrack = arb.property
        ? /^grid-template-(columns|rows)$/.test(arb.property)
        : root === 'grid-cols' || root === 'grid-rows';
      if (!isGridTrack) {
        const textual =
          ['content', 'font', 'grid-areas', 'animate', 'transition'].includes(root) ||
          (arb.property &&
            /^(content|font-family|grid-template-areas|grid-area|transition-property|will-change)$/.test(
              arb.property,
            ));
        const lits = literalsIn(arb.value, { namedColors: !textual });
        const tokenised = arb.property
          ? TOKENISED_PROPERTY.test(arb.property)
          : TOKENISED_ROOT.test(root);
        reportLiterals(
          lits,
          tokenised,
          at,
          cls,
          `"${cls}" hard-codes`,
          'Use a token utility (bg-surface, text-small font-medium, rounded-md, shadow-2 …) or var(--cs-*) inside the brackets. Only the hairlines 0.5px, 1px, 1.5px and 2px may be literal.',
        );
      }
    }
    checkMotionClass(cls, utility, arb, at);
    if (utility === 'font-semibold') {
      report(
        'typo-semibold-banned',
        at,
        cls,
        `"${cls}" uses font-semibold, which is disallowed in Caustic typography.`,
        'Use font-medium (500) for labels and emphasis, or font-normal (400) for headings, body copy, and stats.',
      );
    }
    if (RAW_MEASURE_RE.test(utility)) {
      report(
        'typo-raw-measure',
        at,
        cls,
        `"${cls}" uses a raw character-width measure.`,
        'Use a semantic measure token: max-w-measure-narrow (45ch), max-w-measure-body (60ch), or max-w-measure-prose (68ch).',
      );
    }
    const timing = utility.match(/^(duration|delay)-(\d+)$/);
    if (timing)
      report(
        'token-literal',
        at,
        cls,
        `"${cls}" hard-codes ${timing[2]}ms.`,
        'use duration-quick (120), swift (180), base (220), gentle (280), slow (400) or a spring pair (ease-spring duration-spring)',
        'warning',
      );
    if (theme && enabled.has('token-unknown-class') && looksLikeUtility(cls, theme.vocabulary)) {
      const v = theme.verdict(cls);
      if (v) {
        const near = theme.suggest(cls);
        if (v.kind === 'variant') {
          report(
            'token-unknown-class',
            at,
            cls,
            `"${cls}": the Caustic theme has no ${v.variant ? `"${v.variant}:"` : 'such'} variant.`,
            (near.length ? `Nearest variants: ${near.join(', ')}. ` : '') +
              (/^(sm|md|lg|xl|\d?xl|min|max)(-|$)/.test(v.variant ?? '')
                ? 'The theme has no viewport breakpoints; size with container queries (@container on a parent, then @min-[30rem]:) or the component props.'
                : 'Use a variant the theme defines (hover:, focus-visible:, data-[state=open]:, aria-selected:, group-hover: …).'),
          );
        } else {
          report(
            'token-unknown-class',
            at,
            cls,
            `"${cls}" is not a utility of the Caustic theme.`,
            near.length
              ? `Nearest token utilities: ${near.join(', ')}.`
              : `Run \`${run('tokens')}\` for the token utilities.`,
          );
        }
      }
    }
  };
  const tokensOf = (s: string, base: number, wholeStart: boolean, wholeEnd: boolean) => {
    const re = /\S+/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(s))) {
      if (m.index === 0 && !wholeStart) continue; // glued to a ${…} before it
      if (m.index + m[0].length === s.length && !wholeEnd) continue; // glued to a ${…} after it
      checkClassToken(m[0], base + m.index);
    }
  };
  const visitClassExpr = (e: ts.Node | undefined, inFn: boolean): void => {
    if (!e) return;
    if (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e)) {
      if (seenStrings.has(e)) return;
      seenStrings.add(e);
      tokensOf(e.text, e.getStart() + 1, true, true);
    } else if (ts.isTemplateExpression(e)) {
      if (seenStrings.has(e)) return;
      seenStrings.add(e);
      tokensOf(e.head.text, e.head.getStart() + 1, true, false);
      e.templateSpans.forEach((span, i) => {
        visitClassExpr(span.expression, inFn);
        const last = i === e.templateSpans.length - 1;
        tokensOf(span.literal.text, span.literal.getStart() + 1, false, last);
      });
    } else if (
      ts.isJsxExpression(e) ||
      ts.isParenthesizedExpression(e) ||
      ts.isAsExpression(e) ||
      ts.isSatisfiesExpression(e) ||
      ts.isNonNullExpression(e)
    ) {
      visitClassExpr(e.expression, inFn);
    } else if (ts.isConditionalExpression(e)) {
      visitClassExpr(e.whenTrue, inFn);
      visitClassExpr(e.whenFalse, inFn);
    } else if (ts.isBinaryExpression(e)) {
      const op = e.operatorToken.kind;
      if (op === ts.SyntaxKind.AmpersandAmpersandToken) visitClassExpr(e.right, inFn);
      else if (
        op === ts.SyntaxKind.BarBarToken ||
        op === ts.SyntaxKind.QuestionQuestionToken ||
        op === ts.SyntaxKind.PlusToken
      ) {
        visitClassExpr(e.left, inFn);
        visitClassExpr(e.right, inFn);
      }
    } else if (ts.isArrayLiteralExpression(e)) {
      e.elements.forEach((x) => visitClassExpr(x, inFn));
    } else if (
      ts.isCallExpression(e) &&
      ts.isIdentifier(e.expression) &&
      CLASS_FNS.has(e.expression.text)
    ) {
      visitClassCall(e, e.expression.text);
    } else if (ts.isObjectLiteralExpression(e) && inFn) {
      // cn({ 'bg-x': cond }): the keys are classes.
      for (const p of e.properties)
        if (
          ts.isPropertyAssignment(p) &&
          (ts.isStringLiteral(p.name) || ts.isNoSubstitutionTemplateLiteral(p.name))
        )
          visitClassExpr(p.name, inFn);
    }
  };
  const visitClassCall = (call: ts.CallExpression, fn: string) => {
    if (fn === 'cva' || fn === 'tv') {
      visitClassExpr(call.arguments[0], true);
      const cfg = call.arguments[1];
      if (cfg && ts.isObjectLiteralExpression(cfg))
        for (const p of cfg.properties) {
          if (!ts.isPropertyAssignment(p)) continue;
          const key = p.name.getText(sf);
          if (key === 'variants' && ts.isObjectLiteralExpression(p.initializer)) {
            for (const ax of p.initializer.properties)
              if (ts.isPropertyAssignment(ax) && ts.isObjectLiteralExpression(ax.initializer))
                for (const v of ax.initializer.properties)
                  if (ts.isPropertyAssignment(v)) visitClassExpr(v.initializer, true);
          }
          if (key === 'compoundVariants' && ts.isArrayLiteralExpression(p.initializer)) {
            for (const el of p.initializer.elements)
              if (ts.isObjectLiteralExpression(el))
                for (const q of el.properties)
                  if (
                    ts.isPropertyAssignment(q) &&
                    ['className', 'class'].includes(q.name.getText(sf))
                  )
                    visitClassExpr(q.initializer, true);
          }
        }
      return;
    }
    for (const a of call.arguments) visitClassExpr(a, true);
  };

  // ---- per-element class branches (layout-sibling-margin, geometry-depth-double) ----
  const collectClassBranches = (e: ts.Node | undefined, inFn: boolean): ClassToken[][] => {
    if (!e) return [[]];
    if (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e))
      return [parseClassTokens(e.text, e.getStart() + 1, true, true)];
    if (ts.isTemplateExpression(e)) {
      let acc: ClassToken[][] = [parseClassTokens(e.head.text, e.head.getStart() + 1, true, false)];
      e.templateSpans.forEach((span, i) => {
        acc = mergeClassBranches(acc, collectClassBranches(span.expression, inFn));
        const last = i === e.templateSpans.length - 1;
        acc = mergeClassBranches(acc, [
          parseClassTokens(span.literal.text, span.literal.getStart() + 1, false, last),
        ]);
      });
      return acc;
    }
    if (
      ts.isJsxExpression(e) ||
      ts.isParenthesizedExpression(e) ||
      ts.isAsExpression(e) ||
      ts.isSatisfiesExpression(e) ||
      ts.isNonNullExpression(e)
    ) {
      return collectClassBranches(e.expression, inFn);
    }
    if (ts.isConditionalExpression(e)) {
      return [
        ...collectClassBranches(e.whenTrue, inFn),
        ...collectClassBranches(e.whenFalse, inFn),
      ].slice(0, MAX_CLASS_BRANCHES);
    }
    if (ts.isBinaryExpression(e)) {
      const op = e.operatorToken.kind;
      if (op === ts.SyntaxKind.AmpersandAmpersandToken) return collectClassBranches(e.right, inFn);
      if (op === ts.SyntaxKind.BarBarToken || op === ts.SyntaxKind.QuestionQuestionToken) {
        return [
          ...collectClassBranches(e.left, inFn),
          ...collectClassBranches(e.right, inFn),
        ].slice(0, MAX_CLASS_BRANCHES);
      }
      if (op === ts.SyntaxKind.PlusToken) {
        return mergeClassBranches(
          collectClassBranches(e.left, inFn),
          collectClassBranches(e.right, inFn),
        );
      }
      return [[]];
    }
    if (ts.isArrayLiteralExpression(e)) {
      let acc: ClassToken[][] = [[]];
      for (const el of e.elements) acc = mergeClassBranches(acc, collectClassBranches(el, inFn));
      return acc;
    }
    if (
      ts.isCallExpression(e) &&
      ts.isIdentifier(e.expression) &&
      CLASS_FNS.has(e.expression.text) &&
      e.expression.text !== 'cva' &&
      e.expression.text !== 'tv'
    ) {
      let acc: ClassToken[][] = [[]];
      for (const arg of e.arguments) acc = mergeClassBranches(acc, collectClassBranches(arg, true));
      return acc;
    }
    if (ts.isObjectLiteralExpression(e) && inFn) {
      const alts: ClassToken[][] = [];
      for (const p of e.properties) {
        if (
          ts.isPropertyAssignment(p) &&
          (ts.isStringLiteral(p.name) || ts.isNoSubstitutionTemplateLiteral(p.name))
        ) {
          alts.push(parseClassTokens(p.name.text, p.name.getStart() + 1, true, true));
        }
      }
      return alts.length ? alts.slice(0, MAX_CLASS_BRANCHES) : [[]];
    }
    return [[]];
  };

  const checkElementClasses = (init: ts.JsxAttributeValue) => {
    const needMargin = usesCaustic && enabled.has('layout-sibling-margin');
    const needDepth = enabled.has('geometry-depth-double');
    if (!needMargin && !needDepth) return;
    const branches = collectClassBranches(init, false);

    if (needMargin) {
      const reported = new Set<string>();
      for (const branch of branches) {
        const hasTopBorder = branch.some(
          (t) => t.utility === 'border-t' || t.utility.startsWith('border-t-'),
        );
        for (const t of branch) {
          const key = `${t.at}:${t.cls}`;
          if (reported.has(key)) continue;
          if (t.variants.some((v) => v === 'before' || v === 'after')) continue;
          if (t.utility.startsWith('-')) continue;
          const spaceMatch = t.utility.match(/^space-[xy]-(.+)$/);
          if (spaceMatch) {
            const val = spaceMatch[1] ?? '';
            if (isPositiveSpaceValue(val, false)) {
              reported.add(key);
              report(
                'layout-sibling-margin',
                t.at,
                t.cls,
                `"${t.cls}" spaces siblings with space-x/y instead of parent gap.`,
                'Move sibling spacing to parent flex/grid gap-* (m-0 resets, *-auto alignment, negative optical bleeds, and symmetric border-t + pt-X + mt-X divider bands are allowed).',
              );
            }
            continue;
          }
          const marginMatch = t.utility.match(/^m([trblxyse])?-(.+)$/);
          if (!marginMatch) continue;
          const axis = marginMatch[1];
          const val = marginMatch[2] ?? '';
          if (!isPositiveSpaceValue(val, true)) continue;
          if (
            axis === 't' &&
            hasTopBorder &&
            branch.some((u) => u.utility === `pt-${val}` || u.utility === `py-${val}`)
          ) {
            continue;
          }
          reported.add(key);
          report(
            'layout-sibling-margin',
            t.at,
            t.cls,
            `"${t.cls}" uses a positive sibling margin instead of parent gap.`,
            'Move sibling spacing to parent flex/grid gap-* (m-0 resets, *-auto alignment, negative optical bleeds, and symmetric border-t + pt-X + mt-X divider bands are allowed).',
          );
        }
      }
    }

    if (needDepth) {
      for (const branch of branches) {
        const unprefixed = branch.filter((t) => t.variants.length === 0);
        const edge = unprefixed.find((t) => RESTING_EDGE_RE.test(t.utility));
        const elevation = unprefixed.find((t) => FLOATING_SHADOW_RE.test(t.utility));
        if (edge && elevation) {
          report(
            'geometry-depth-double',
            elevation.at,
            `${edge.cls} ${elevation.cls}`,
            `Resting edge ("${edge.cls}") and floating shadow ("${elevation.cls}") coexist in the same unprefixed state.`,
            'Use at most one depth cue per state: shadow-edge (or shadow-edge-strong) for resting surfaces, or shadow-sm / shadow-md / shadow-lg for floating surfaces.',
          );
          break;
        }
      }
    }
  };

  // ---- style objects ----
  const checkStyle = (obj: ts.ObjectLiteralExpression) => {
    for (const p of obj.properties) {
      if (!ts.isPropertyAssignment(p)) continue;
      const key = ts.isIdentifier(p.name) || ts.isStringLiteral(p.name) ? p.name.text : undefined;
      if (!key || key.startsWith('--')) continue; // custom properties carry runtime data: allowed
      const v = p.initializer;
      if (MOTION_STYLE_TIME.test(key) || MOTION_STYLE_CURVE.test(key)) {
        if (ts.isStringLiteral(v) || ts.isNoSubstitutionTemplateLiteral(v))
          reportMotion(p.getStart(), p.getText(sf), `Inline style ${key}`, v.text);
        else if (MOTION_STYLE_NUMERIC.test(key) && ts.isNumericLiteral(v) && Number(v.text) !== 0)
          report(
            'motion-literal',
            p.getStart(),
            p.getText(sf),
            `Inline style ${key} hard-codes ${v.text}ms.`,
            MOTION_TOKEN_FIX,
          );
        continue;
      }
      let lits: string[] = [];
      if (ts.isStringLiteral(v) || ts.isNoSubstitutionTemplateLiteral(v))
        lits = literalsIn(v.text, { namedColors: !NON_COLOR_PROPS.has(key) });
      else if (ts.isTemplateExpression(v))
        lits = [v.head.text, ...v.templateSpans.map((s) => s.literal.text)].flatMap((t) =>
          literalsIn(t, { namedColors: false }),
        );
      else if (LENGTH_PROPS.has(key)) {
        const num = ts.isNumericLiteral(v)
          ? Number(v.text)
          : ts.isPrefixUnaryExpression(v) &&
              v.operator === ts.SyntaxKind.MinusToken &&
              ts.isNumericLiteral(v.operand)
            ? -Number(v.operand.text)
            : undefined;
        if (num !== undefined && num !== 0 && ![0.5, 1, 1.5, 2].includes(Math.abs(num)))
          lits = [`${num}px`];
      }
      reportLiterals(
        lits,
        TOKENISED_STYLE.test(key),
        p.getStart(),
        p.getText(sf),
        `Inline style ${key} hard-codes`,
        'Use a token utility in className. Inline style may only set CSS custom properties (style={{ "--x": value }}) read back by a utility such as bg-(--x).',
      );
    }
  };

  // ---- JSX elements ----
  const attrNamed = (o: Opening, name: string) =>
    attrsOf(o).find(
      (a): a is ts.JsxAttribute => ts.isJsxAttribute(a) && a.name.getText(sf) === name,
    );
  const hasText = (n: ts.Node): boolean => {
    if (ts.isJsxText(n)) return n.text.trim().length > 0;
    if (ts.isJsxExpression(n)) {
      const e = n.expression;
      if (!e) return false;
      if (ts.isJsxElement(e) || ts.isJsxSelfClosingElement(e) || ts.isJsxFragment(e))
        return hasText(e);
      return true; // {label}, {t('save')}, {cond ? a : b}: assume text
    }
    if (ts.isJsxElement(n) || ts.isJsxFragment(n)) return n.children.some(hasText);
    return false;
  };
  const fieldComp = idx.byName.get('Field');
  const labelTest = (o: Opening): Step => {
    const tag = o.tagName;
    if (isIntrinsic(tag)) return ts.isIdentifier(tag) && tag.text === 'label' ? 'yes' : 'nested';
    const exp = resolveTag(tag);
    if (exp) return fieldComp && idx.byExport.get(exp) === fieldComp ? 'yes' : 'nested';
    const local = ts.isIdentifier(tag) ? localFns.get(tag.text) : undefined;
    if (local)
      return rendersMatching(local, (e) => !!e && !!fieldComp && idx.byExport.get(e) === fieldComp)
        ? 'yes'
        : 'nested';
    return tagText(tag).endsWith('Fragment') ? 'skip' : 'unknown';
  };

  const checkComponent = (o: Opening, exp: string, comp: CatalogComponent) => {
    // Per-export props read from the implementation when the catalog has them; else the component-wide catalog props.
    const perExport = comp.exportProps?.[exp];
    const props: Record<string, CatalogProp> = perExport ?? comp.props ?? {};
    const part = idx.partByExport.get(exp);
    const hasSpread = attrsOf(o).some((a) => ts.isJsxSpreadAttribute(a));

    // prop-unknown / prop-invalid-value
    if (Object.keys(props).length) {
      const el = part?.el ?? comp.el;
      const html = htmlAttributes(el);
      const known = new Set([
        ...Object.keys(props),
        ...Object.keys(comp.events ?? {}),
        ...(perExport
          ? []
          : [
              ...Object.entries(comp.variants ?? {})
                .filter(([, v]) => v.owner === 'root')
                .map(([k]) => k),
              ...(comp.sizes ? ['size'] : []),
            ]),
      ]);
      for (const a of attrsOf(o)) {
        if (!ts.isJsxAttribute(a) || ts.isJsxNamespacedName(a.name)) continue;
        const name = a.name.text;
        if (!known.has(name) && !isPassThrough(name) && !html.has(name)) {
          const near = closest(name, known, 1);
          report(
            'prop-unknown',
            a.getStart(),
            a.getText(sf),
            `<${tagText(o.tagName)}> has no prop "${name}".`,
            (near.length ? `Did you mean ${near[0]}? ` : '') +
              `See \`${run(`show ${comp.id} --depth api`)}\` for its props.`,
          );
          continue;
        }
        const def: Deprecatable | undefined = props[name];
        if (def?.deprecated === true) {
          report(
            'prop-deprecated',
            a.getStart(),
            a.getText(sf),
            `<${tagText(o.tagName)}> ${name} is deprecated.`,
            `${replacementOf(def) ? `Use ${replacementOf(def)}. ` : ''}See \`${run(`show ${comp.id} --depth api`)}\` for the current name.`,
          );
        }
        const oldValues = deprecatedValues(def);
        const values = def?.values;
        for (const { value, node } of stringValues(a)) {
          if (oldValues.has(value)) {
            const use = def?.replacements?.[value];
            report(
              'prop-deprecated',
              node.getStart(),
              a.getText(sf),
              `${name}="${value}" is a deprecated value of <${tagText(o.tagName)}> ${name}.`,
              `${use ? `Use ${use}. ` : ''}Current values: ${(values ?? [])
                .filter((v) => !oldValues.has(v))
                .map((x) => `"${x}"`)
                .join(', ')}.`,
            );
            continue;
          }
          if (!values?.length || values.includes(value)) continue;
          const near = closest(value, values, 1);
          report(
            'prop-invalid-value',
            node.getStart(),
            a.getText(sf),
            `${name}="${value}" is not a value of <${tagText(o.tagName)}> ${name}.`,
            `${near.length ? `Use ${name}="${near[0]}". ` : ''}Values: ${values
              .filter((v) => !oldValues.has(v))
              .map((x) => `"${x}"`)
              .join(', ')}.`,
          );
        }
      }
    }

    // prop-missing-label (the component itself, not its parts)
    if (exp === comp.name && comp.a11y?.labelRequired && !hasSpread) {
      // A labelling prop of any spelling counts (label, title, inputLabel, uploadLabel, labels={…}, question, legend …),
      // and an id may be the target of <label htmlFor>.
      const labelled = attrsOf(o).some(
        (a) =>
          ts.isJsxAttribute(a) &&
          /label|title|legend|question|heading|^id$/i.test(a.name.getText(sf)),
      );
      const hasTextChild = ts.isJsxOpeningElement(o) && o.parent.children.some(hasText);
      if (!labelled && !hasTextChild && contextOf(elementOf(o), labelTest, 'no') === 'no') {
        report(
          'prop-missing-label',
          o.getStart(),
          o.getText(sf),
          `<${tagText(o.tagName)}> has no accessible name.`,
          'Add aria-label (or label / aria-labelledby), visible text, or wrap it in <Field label="…">.',
        );
      }
    }

    // compose-outside-parent
    if (part?.parent) {
      const allowed = new Set([comp.name, ...(comp.exports ?? []).filter((e) => /^[A-Z]/.test(e))]);
      allowed.delete(exp);
      const importsParent = [...locals.values()].some((e) => allowed.has(e)) || namespaces.size > 0;
      const ctx = contextOf(
        elementOf(o),
        parentTest(comp, allowed),
        importsParent ? 'no' : 'unknown',
      );
      if (ctx !== 'yes') {
        report(
          'compose-outside-parent',
          o.getStart(),
          firstLine(o.getText(sf)),
          ctx === 'no'
            ? `<${exp}> is rendered outside <${comp.name}>.`
            : `<${exp}> has no <${comp.name}> around it in this file; it may be composed in another file or by another component.`,
          `Render it inside <${comp.name}>${part.parent !== comp.name ? ` (in <${part.parent}>)` : ''}. See \`${run(`show ${comp.id}`)}\` for the parts.`,
          ctx === 'no' ? undefined : 'advisory',
        );
      }
    }

    // layout-card-in-card
    if (CARD_EXPORTS.has(exp) && enabled.has('layout-card-in-card')) {
      let enclosingCard: string | undefined;
      const cardAncestorTest = (ancestor: Opening): Step => {
        const aExp = resolveTag(ancestor.tagName);
        if (aExp && CARD_EXPORTS.has(aExp)) {
          enclosingCard ??= aExp;
          return 'yes';
        }
        return 'nested';
      };
      if (contextOf(elementOf(o), cardAncestorTest, 'no') === 'yes') {
        report(
          'layout-card-in-card',
          o.getStart(),
          firstLine(o.getText(sf)),
          `<${exp}> is nested inside <${enclosingCard ?? 'Card'}>.`,
          'Do not nest cards inside cards. Separate inner groups with spacing (gap-16 / gap-24), a 1px hairline divider (border-t border-border-subtle pt-24), or a recessed tray (bg-bg-sunken p-4 gap-4) wrapping sibling cards.',
        );
      }
    }
  };

  const suggestNames = (names: string[]) =>
    names.map((n) => idx.byName.get(n)).filter((c): c is CatalogComponent => !!c);
  const checkRaw = (o: Opening) => {
    if (!usesCaustic || !ts.isIdentifier(o.tagName)) return;
    const tag = o.tagName.text;
    let names: string[] | undefined;
    let what = `<${tag}>`;
    if (tag === 'input') {
      const type = attrNamed(o, 'type');
      const t = type ? stringValues(type)[0]?.value : 'text';
      names = t !== undefined ? INPUT_TYPES[t] : undefined;
      if (type) what = `<input type="${t}">`;
    } else names = RAW_TAGS[tag];
    const role = attrNamed(o, 'role');
    const roleValue = role ? stringValues(role)[0]?.value : undefined;
    if (!names && roleValue && RAW_ROLES[roleValue]) {
      names = RAW_ROLES[roleValue];
      what = `<${tag} role="${roleValue}">`;
    }
    if (!names) return;
    const comps = suggestNames(names);
    if (!comps.length) return;
    const list = comps.map((c) => `${c.name} (\`${run(`show ${c.id}`)}\`)`).join(' or ');
    report(
      'compose-reinvented',
      o.getStart(),
      firstLine(o.getText(sf)),
      `Raw ${what} in a file that uses Caustic.`,
      `Use ${list}; it carries the tokens, states and accessibility.`,
    );
  };

  // ---- accessibility ----
  const isIconChild = (c: ts.Node): boolean => {
    if (ts.isJsxText(c)) return c.text.trim() === '';
    const o = ts.isJsxElement(c) ? c.openingElement : ts.isJsxSelfClosingElement(c) ? c : undefined;
    if (!o) return false;
    if (
      attrsOf(o).some(
        (a) =>
          ts.isJsxSpreadAttribute(a) ||
          (ts.isJsxAttribute(a) && NAME_ATTR.test(a.name.getText(sf))),
      )
    )
      return false;
    if (ts.isJsxElement(c) && c.children.some(hasText)) return false;
    return ts.isIdentifier(o.tagName)
      ? iconLocals.has(o.tagName.text) || o.tagName.text === 'svg'
      : false;
  };
  const checkA11y = (o: Opening) => {
    const tag = ts.isIdentifier(o.tagName) ? o.tagName.text : undefined;
    const intrinsic = isIntrinsic(o.tagName);
    const spread = attrsOf(o).some((a) => ts.isJsxSpreadAttribute(a));
    const tabIndex = attrNamed(o, 'tabIndex');
    const tabValue = numberOf(tabIndex);

    if (tabIndex && tabValue !== undefined && tabValue > 0) {
      report(
        'a11y-tabindex-positive',
        tabIndex.getStart(),
        tabIndex.getText(sf),
        `tabIndex=${tabValue} overrides the natural focus order.`,
        'Use tabIndex={0} to make an element focusable in document order, or tabIndex={-1} for focus set from code; reorder the markup to change the order.',
      );
    }

    const roleAttr = attrNamed(o, 'role');
    const role = roleAttr ? stringValues(roleAttr)[0]?.value : undefined;
    if (
      intrinsic &&
      tag === 'img' &&
      !attrNamed(o, 'alt') &&
      !spread &&
      role !== 'presentation' &&
      role !== 'none'
    ) {
      report(
        'a11y-img-alt',
        o.getStart(),
        firstLine(o.getText(sf)),
        '<img> has no alt attribute.',
        'Add alt="…" describing the image, or alt="" when it is decorative.',
      );
    }

    const onClick = attrNamed(o, 'onClick');
    // An <a> without href takes no focus, so it counts as a plain element too.
    const isStatic =
      tag !== undefined && (STATIC_TAGS.has(tag) || (tag === 'a' && !attrNamed(o, 'href')));
    if (
      intrinsic &&
      tag &&
      isStatic &&
      onClick &&
      !spread &&
      role !== 'presentation' &&
      role !== 'none' &&
      !(role !== undefined && COMPOSITE_ITEM_ROLES.has(role)) &&
      !isTrue(attrNamed(o, 'aria-hidden')) &&
      !isGuardHandler(onClick) &&
      !attrNamed(o, 'onKeyDown') &&
      !attrNamed(o, 'onKeyUp')
    ) {
      const missing = [!roleAttr ? 'role' : '', !tabIndex ? 'tabIndex' : ''].filter(Boolean);
      const message = missing.length
        ? `<${tag}> handles clicks but has no ${missing.join(' and ')}, so keyboard users cannot reach it.`
        : `<${tag}> handles clicks but has no onKeyDown handler, so keyboard users cannot activate it.`;
      report(
        'a11y-click-on-static',
        onClick.getStart(),
        firstLine(o.getText(sf)),
        message,
        'Use a Button (or a link with href) for the action. If it must stay a plain element, add role="button", tabIndex={0} and an onKeyDown handler for Enter and Space.',
      );
    }

    const hidden = attrNamed(o, 'aria-hidden');
    if (isTrue(hidden) && !spread && tabValue !== -1 && !attrNamed(o, 'disabled')) {
      const exp = intrinsic ? undefined : resolveTag(o.tagName);
      const comp = exp ? idx.byExport.get(exp) : undefined;
      const el = intrinsic ? tag : comp && exp === comp.name ? comp.el : undefined;
      const type = attrNamed(o, 'type');
      const focusable =
        (tabValue !== undefined && tabValue >= 0) ||
        el === 'button' ||
        el === 'select' ||
        el === 'textarea' ||
        el === 'summary' ||
        (el === 'a' && !!attrNamed(o, 'href')) ||
        (el === 'input' && !(type && stringValues(type)[0]?.value === 'hidden'));
      if (focusable && hidden) {
        report(
          'a11y-aria-hidden-focusable',
          hidden.getStart(),
          firstLine(o.getText(sf)),
          `<${tagText(o.tagName)}> is focusable but has aria-hidden.`,
          'Remove aria-hidden, or take the element out of the tab order as well (tabIndex={-1} and disabled, or render it only when visible).',
        );
      }
    }

    // prop-missing-label for a raw button whose only content is an icon (Button and IconButton are covered through the catalog).
    if (
      intrinsic &&
      tag === 'button' &&
      ts.isJsxOpeningElement(o) &&
      !spread &&
      !attrsOf(o).some((a) => ts.isJsxAttribute(a) && NAME_ATTR.test(a.name.getText(sf)))
    ) {
      const kids = o.parent.children.filter((c) => !(ts.isJsxText(c) && c.text.trim() === ''));
      if (kids.length && kids.every(isIconChild)) {
        report(
          'prop-missing-label',
          o.getStart(),
          firstLine(o.getText(sf)),
          `<${tagText(o.tagName)}> contains only an icon and has no accessible name.`,
          'Add aria-label="…" (or title), or use <IconButton label="…">.',
        );
      }
    }
  };

  // ---- multi-primary emphasis budget (compose-multi-primary) ----
  const primaryScopeName = (o: Opening): string | undefined => {
    if (
      isIntrinsic(o.tagName) &&
      ts.isIdentifier(o.tagName) &&
      PRIMARY_SCOPE_INTRINSIC.has(o.tagName.text)
    )
      return o.tagName.text;
    const exp = resolveTag(o.tagName);
    if (exp && PRIMARY_SCOPE_CAUSTIC.has(exp)) return exp;
    return undefined;
  };
  const isPrimarySolidButton = (o: Opening): boolean => {
    if (resolveTag(o.tagName) !== 'Button') return false;
    const hasSpread = attrsOf(o).some((a) => ts.isJsxSpreadAttribute(a));
    const variantAttr = attrNamed(o, 'variant');
    if (variantAttr) {
      const vals = stringValues(variantAttr);
      if (!vals.length || !vals.every((v) => v.value === 'solid')) return false;
    } else if (hasSpread) {
      return false;
    }
    const toneAttr = attrNamed(o, 'tone');
    if (toneAttr) {
      const vals = stringValues(toneAttr);
      if (vals.length > 0 && vals.every((v) => v.value === 'danger')) return false;
    }
    return true;
  };
  type PrimaryCount = { maxCount: number; buttons: Opening[] };
  const EMPTY_PRIMARY: PrimaryCount = { maxCount: 0, buttons: [] };
  const combinePrimary = (items: PrimaryCount[]): PrimaryCount => {
    let maxCount = 0;
    const buttons: Opening[] = [];
    for (const item of items) {
      maxCount += item.maxCount;
      buttons.push(...item.buttons);
    }
    return { maxCount, buttons };
  };
  const countPrimaryButtons = (node: ts.Node, scopeRoot: ts.Node): PrimaryCount => {
    if (ts.isJsxElement(node)) {
      if (node !== scopeRoot && primaryScopeName(node.openingElement)) return EMPTY_PRIMARY;
      const parts: PrimaryCount[] = [];
      if (node !== scopeRoot && isPrimarySolidButton(node.openingElement))
        parts.push({ maxCount: 1, buttons: [node.openingElement] });
      if (node !== scopeRoot)
        parts.push(countPrimaryButtons(node.openingElement.attributes, scopeRoot));
      for (const child of node.children) parts.push(countPrimaryButtons(child, scopeRoot));
      return combinePrimary(parts);
    }
    if (ts.isJsxSelfClosingElement(node)) {
      if (node !== scopeRoot && primaryScopeName(node)) return EMPTY_PRIMARY;
      const parts: PrimaryCount[] = [];
      if (isPrimarySolidButton(node)) parts.push({ maxCount: 1, buttons: [node] });
      parts.push(countPrimaryButtons(node.attributes, scopeRoot));
      return combinePrimary(parts);
    }
    if (ts.isJsxFragment(node))
      return combinePrimary(node.children.map((c) => countPrimaryButtons(c, scopeRoot)));
    if (ts.isJsxExpression(node))
      return node.expression ? countPrimaryButtons(node.expression, scopeRoot) : EMPTY_PRIMARY;
    if (ts.isJsxAttributes(node))
      return combinePrimary(node.properties.map((p) => countPrimaryButtons(p, scopeRoot)));
    if (ts.isJsxAttribute(node))
      return node.initializer && ts.isJsxExpression(node.initializer)
        ? countPrimaryButtons(node.initializer, scopeRoot)
        : EMPTY_PRIMARY;
    if (
      ts.isParenthesizedExpression(node) ||
      ts.isAsExpression(node) ||
      ts.isSatisfiesExpression(node) ||
      ts.isNonNullExpression(node)
    )
      return countPrimaryButtons(node.expression, scopeRoot);
    if (ts.isConditionalExpression(node)) {
      const t = countPrimaryButtons(node.whenTrue, scopeRoot);
      const f = countPrimaryButtons(node.whenFalse, scopeRoot);
      return t.maxCount >= f.maxCount ? t : f;
    }
    if (ts.isBinaryExpression(node)) {
      const op = node.operatorToken.kind;
      if (op === ts.SyntaxKind.AmpersandAmpersandToken)
        return countPrimaryButtons(node.right, scopeRoot);
      if (op === ts.SyntaxKind.BarBarToken || op === ts.SyntaxKind.QuestionQuestionToken) {
        const l = countPrimaryButtons(node.left, scopeRoot);
        const r = countPrimaryButtons(node.right, scopeRoot);
        return l.maxCount >= r.maxCount ? l : r;
      }
      return EMPTY_PRIMARY;
    }
    if (ts.isArrayLiteralExpression(node))
      return combinePrimary(node.elements.map((el) => countPrimaryButtons(el, scopeRoot)));
    return EMPTY_PRIMARY;
  };
  const checkMultiPrimary = (el: ts.JsxElement) => {
    if (!usesCaustic || !enabled.has('compose-multi-primary')) return;
    const scopeName = primaryScopeName(el.openingElement);
    if (!scopeName) return;
    const { maxCount, buttons } = countPrimaryButtons(el, el);
    if (maxCount < 2) return;
    for (const extra of buttons.slice(1)) {
      report(
        'compose-multi-primary',
        extra.getStart(),
        firstLine(extra.getText(sf)),
        `Multiple primary solid <Button> actions (${maxCount}) inside the same <${scopeName}> scope.`,
        'Keep at most one non-danger solid <Button> per band (<section>, <header>, <footer>, <CardFooter>, <DialogFooter>); step secondary actions down to variant="soft" or variant="ghost".',
      );
    }
  };

  // ---- walk ----
  const visit = (n: ts.Node) => {
    if (ts.isJsxAttribute(n) && ts.isIdentifier(n.name)) {
      const name = n.name.text;
      if (/^(className|class)$|ClassName$/.test(name) && n.initializer) {
        visitClassExpr(n.initializer, false);
        checkElementClasses(n.initializer);
      }
      if (
        name === 'style' &&
        n.initializer &&
        ts.isJsxExpression(n.initializer) &&
        n.initializer.expression &&
        ts.isObjectLiteralExpression(n.initializer.expression)
      )
        checkStyle(n.initializer.expression);
    }
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && CLASS_FNS.has(n.expression.text))
      visitClassCall(n, n.expression.text);
    if (ts.isJsxElement(n)) checkMultiPrimary(n);
    if (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) {
      checkA11y(n);
      if (isIntrinsic(n.tagName)) checkRaw(n);
      else {
        const exp = resolveTag(n.tagName);
        const comp = exp ? idx.byExport.get(exp) : undefined;
        if (exp && comp) checkComponent(n, exp, comp);
      }
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return findings;
}
