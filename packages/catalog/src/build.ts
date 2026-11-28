// Generates dist/catalog.json and dist/llms.txt from the component sources (packages/react/src/components), their fixtures,
// the tokens, the gateway principles and the authored entries and recipes. Everything the code can say is read from it:
// exports, props with defaults and TSDoc (TypeScript checker), variant axes and defaults (cva), data-slot elements (JSX),
// examples (fixtures), sibling imports and the flags. An entry adds routing data and one note per prop, event or variant;
// a note that the code does not back fails the check.
//   pnpm catalog          write dist (missing entries are listed, not fatal)
//   pnpm catalog:check    write nothing; exit 1 when dist is stale, an entry or recipe is invalid, a component folder has
//                         no entry, an entry has no folder, or a note names a prop, event or variant the code does not have
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';
import { z } from 'zod';
import { placements, roles, type Placement, type Role } from './roles.ts';
import { CatalogEntry, Recipe, type Catalog, type CatalogComponent, type CatalogPart, type CatalogProp, type CatalogSlot } from './schema.ts';

const here = dirname(fileURLToPath(import.meta.url));
const pkgDir = join(here, '..');
const root = join(pkgDir, '..', '..');
const componentsDir = join(root, 'packages/react/src/components');
const tokensDist = join(root, 'packages/tokens/dist');
const principlesFile = join(root, 'packages/gateway/src/principles.json');
const distDir = join(pkgDir, 'dist');
const EXAMPLE_MAX_LINES = 60;

const checkMode = process.argv.includes('--check');
const problems: Record<'invalid' | 'missing' | 'orphan', string[]> = { invalid: [], missing: [], orphan: [] };
const rel = (f: string) => relative(root, f);
const errorMessage = (e: unknown) => (e instanceof Error ? e.message : String(e));

type Literal = string | number | boolean;

// ---- sources ----

const readJsonFile = (f: string): unknown => JSON.parse(readFileSync(f, 'utf8'));
const Version = z.object({ version: z.string() });
const Allowlist = z.object({ spacingSteps: z.array(z.number()), durationNames: z.array(z.string()), fontWeights: z.array(z.string()) });
const PrinciplesFile = z.object({ agent: z.record(z.string(), z.unknown()), floating: z.record(z.string(), z.unknown()), field: z.array(z.string()) });
type PrinciplesFile = z.infer<typeof PrinciplesFile>;

/** Folder names under components/, in name order. */
const folders = readdirSync(componentsDir, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort();
const hasIndex = (id: string) => existsSync(join(componentsDir, id, 'index.ts'));
const tsFiles = (dir: string) => (existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.ts')).sort() : []);

async function loadDefault(file: string): Promise<unknown> {
  const mod: unknown = await import(pathToFileURL(file).href);
  return typeof mod === 'object' && mod !== null && 'default' in mod ? mod.default : undefined;
}

async function loadAuthored<T extends { id: string }>(dir: string, schema: z.ZodType<T>, kind: string): Promise<Map<string, T>> {
  const out = new Map<string, T>();
  for (const file of tsFiles(dir)) {
    const path = join(dir, file);
    const fileId = file.slice(0, -3);
    try {
      const parsed = schema.safeParse(await loadDefault(path));
      if (!parsed.success) {
        problems.invalid.push(`${kind} ${rel(path)}: ${parsed.error.issues.map(i => `${i.path.join('.') || '(root)'}: ${i.message}`).join('; ')}`);
        continue;
      }
      if (parsed.data.id !== fileId) { problems.invalid.push(`${kind} ${rel(path)}: id "${parsed.data.id}" does not match the file name`); continue; }
      out.set(parsed.data.id, parsed.data);
    } catch (e) {
      problems.invalid.push(`${kind} ${rel(path)}: ${errorMessage(e)}`);
    }
  }
  return out;
}

// ---- TypeScript source analysis ----

const sourceFile = (file: string) => ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);

/** The non-fixture .ts and .tsx files of a component folder, in name order. */
const sourceFilesOf = (id: string): string[] =>
  readdirSync(join(componentsDir, id))
    .filter(f => /\.tsx?$/.test(f) && !f.endsWith('.fixture.tsx'))
    .sort()
    .map(f => join(componentsDir, id, f));

/** Value exports (not types) of a component's index.ts, in source order. */
function valueExports(file: string): string[] {
  if (!existsSync(file)) return [];
  const sf = sourceFile(file);
  const out: string[] = [];
  const isExported = (n: ts.Node) => ts.canHaveModifiers(n) && (ts.getModifiers(n) ?? []).some(m => m.kind === ts.SyntaxKind.ExportKeyword);
  for (const st of sf.statements) {
    if (ts.isExportDeclaration(st)) {
      if (st.isTypeOnly || !st.exportClause || !ts.isNamedExports(st.exportClause)) continue;
      for (const el of st.exportClause.elements) if (!el.isTypeOnly) out.push(el.name.text);
    } else if ((ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st)) && st.name && isExported(st)) {
      out.push(st.name.text);
    } else if (ts.isVariableStatement(st) && isExported(st)) {
      for (const d of st.declarationList.declarations) if (ts.isIdentifier(d.name)) out.push(d.name.text);
    }
  }
  return [...new Set(out)];
}

/** Source of a node range with its real column: the text before it on its first line becomes spaces, then the common
 *  indentation is removed. */
function sourceOf(sf: ts.SourceFile, start: number, end: number): string {
  const lineStart = sf.text.lastIndexOf('\n', start - 1) + 1;
  const text = ' '.repeat(start - lineStart) + sf.text.slice(start, end);
  const lines = text.split('\n');
  const indents = lines.filter(l => l.trim()).map(l => (l.match(/^ */)?.[0] ?? '').length);
  const min = indents.length ? Math.min(...indents) : 0;
  return lines.map(l => l.slice(min)).join('\n').trim();
}

/** JSX source of each fixture example, keyed by example id, as candidates from most to least complete: the example
 *  with the fixture-local helpers it references (constants, small components), then the example alone. Block bodies
 *  keep their statements unless they only return. An example whose source cannot be read maps to no candidates. */
function fixtureExamples(file: string): Map<string, string[]> {
  const out = new Map<string, string[]>();
  if (!existsSync(file)) return out;
  const sf = sourceFile(file);
  const consts = new Map<string, ts.Expression>();
  const visitConsts = (n: ts.Node): void => {
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer) consts.set(n.name.text, n.initializer);
    ts.forEachChild(n, visitConsts);
  };
  visitConsts(sf);
  // Top-level declarations other than the fixture itself, for helpers an example refers to.
  const topLevel = new Map<string, ts.Statement>();
  for (const st of sf.statements) {
    if (ts.isExportAssignment(st) || ts.isImportDeclaration(st)) continue;
    if (ts.isFunctionDeclaration(st) && st.name) topLevel.set(st.name.text, st);
    if (ts.isVariableStatement(st)) for (const d of st.declarationList.declarations) if (ts.isIdentifier(d.name)) topLevel.set(d.name.text, st);
  }
  const helpersOf = (node: ts.Node): ts.Statement[] => {
    const used = new Set<ts.Statement>();
    const queue: ts.Node[] = [node];
    for (let next = queue.shift(); next; next = queue.shift()) {
      const walk = (n: ts.Node): void => {
        if (ts.isIdentifier(n)) {
          const st = topLevel.get(n.text);
          if (st && !used.has(st) && !(st.pos <= node.pos && node.end <= st.end)) { used.add(st); queue.push(st); }
        }
        ts.forEachChild(n, walk);
      };
      walk(next);
    }
    return sf.statements.filter(st => used.has(st));
  };
  const resolve = (e: ts.Expression | undefined): ts.Expression | undefined => (e && ts.isIdentifier(e) ? consts.get(e.text) : e);
  const keyText = (name: ts.PropertyName) => (ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name) ? name.text : undefined);
  const candidates = (fn: ts.Node | undefined): string[] => {
    if (!fn || !(ts.isArrowFunction(fn) || ts.isFunctionExpression(fn) || ts.isMethodDeclaration(fn)) || !fn.body) return [];
    let body: ts.Node = fn.body;
    let code: string | undefined;
    if (ts.isBlock(body)) {
      const statements = body.statements;
      const only = statements.length === 1 ? statements[0] : undefined;
      const first = statements[0];
      const last = statements[statements.length - 1];
      if (only && ts.isReturnStatement(only) && only.expression) body = only.expression;
      else if (first && last) code = sourceOf(sf, first.getStart(sf), last.getEnd());
      else return [];
    }
    if (code === undefined) {
      while (ts.isParenthesizedExpression(body)) body = body.expression;
      code = sourceOf(sf, body.getStart(sf), body.getEnd());
    }
    const helpers = helpersOf(fn).map(st => sourceOf(sf, st.getStart(sf), st.getEnd()));
    return helpers.length ? [[...helpers, code].join('\n\n'), code] : [code];
  };
  const visit = (n: ts.Node): void => {
    if (ts.isPropertyAssignment(n) && keyText(n.name) === 'examples') {
      const obj = resolve(n.initializer);
      if (obj && ts.isObjectLiteralExpression(obj)) {
        for (const p of obj.properties) {
          const key = p.name && keyText(p.name);
          if (!key) continue;
          const fn = ts.isPropertyAssignment(p) ? resolve(p.initializer) : ts.isMethodDeclaration(p) ? p : ts.isShorthandPropertyAssignment(p) ? consts.get(p.name.text) : undefined;
          out.set(key, candidates(fn));
        }
      }
      return;
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return out;
}

// ---- props, events and defaults (TypeScript checker) ----

/** A prop as the checker reads it from an export's first parameter. */
type RawProp = {
  name: string;
  type: string;
  required: boolean;
  /** String-literal members of the type, when every member is one. */
  values?: string[];
  /** Set when the prop is a function: the text of its first parameter type ('' when it takes none). */
  payload?: string;
  /** TSDoc comment text of the prop. */
  doc: string;
  deprecated: boolean;
  /** Declared only by @types/react: HTML attributes and handlers such as disabled or onClick. */
  html: boolean;
  /** Literal default in the export's destructured first parameter, `({ size = 'md' })`. */
  defaultValue?: Literal;
};

const literalOf = (e: ts.Expression): Literal | undefined => {
  if (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e)) return e.text;
  if (ts.isNumericLiteral(e)) return Number(e.text);
  if (e.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (e.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (ts.isPrefixUnaryExpression(e) && e.operator === ts.SyntaxKind.MinusToken && ts.isNumericLiteral(e.operand)) return -Number(e.operand.text);
  return undefined;
};

/** The function a declaration defines: a function, an arrow, or a call wrapping one (forwardRef). */
function functionOf(node: ts.Node | undefined): ts.FunctionLikeDeclaration | undefined {
  if (!node) return undefined;
  if (ts.isFunctionDeclaration(node) || ts.isArrowFunction(node) || ts.isFunctionExpression(node)) return node;
  if (ts.isVariableDeclaration(node)) return functionOf(node.initializer);
  if (ts.isParenthesizedExpression(node)) return functionOf(node.expression);
  if (ts.isCallExpression(node)) {
    for (const arg of node.arguments) {
      const fn = functionOf(arg);
      if (fn) return fn;
    }
  }
  return undefined;
}

/** Literal defaults of a component's props destructuring: `({ size = 'md', loading = false })` in the first parameter,
 *  or `const { size = 'md' } = props` at the top of the body when the parameter is a plain name. */
function destructuringDefaults(decl: ts.Node): Map<string, Literal> {
  const out = new Map<string, Literal>();
  const fn = functionOf(decl);
  const param = fn?.parameters[0];
  if (!fn || !param) return out;
  const patterns: ts.ObjectBindingPattern[] = [];
  if (ts.isObjectBindingPattern(param.name)) {
    patterns.push(param.name);
  } else if (ts.isIdentifier(param.name) && fn.body && ts.isBlock(fn.body)) {
    for (const st of fn.body.statements) {
      if (!ts.isVariableStatement(st)) continue;
      for (const d of st.declarationList.declarations) {
        if (ts.isObjectBindingPattern(d.name) && d.initializer && ts.isIdentifier(d.initializer) && d.initializer.text === param.name.text) patterns.push(d.name);
      }
    }
  }
  for (const pattern of patterns) {
    for (const el of pattern.elements) {
      const value = el.initializer ? literalOf(el.initializer) : undefined;
      const key = el.propertyName ?? el.name;
      if (value !== undefined && (ts.isIdentifier(key) || ts.isStringLiteral(key))) out.set(key.text, value);
    }
  }
  return out;
}

/** The checker program over the given files: the component index and source files, with what they import. */
function makeProgram(files: string[]): ts.Program {
  return ts.createProgram(files, {
    jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, moduleResolution: ts.ModuleResolutionKind.Bundler,
    allowImportingTsExtensions: true, noEmit: true, skipLibCheck: true, strict: true, types: [],
  });
}

/** The type a prop's declaration writes, without a trailing `| undefined`, when the declaration has a type node. */
function declaredTypeText(p: ts.Symbol): string | undefined {
  const d = p.valueDeclaration;
  if (!d || !(ts.isPropertySignature(d) || ts.isPropertyDeclaration(d)) || !d.type) return undefined;
  return d.type.getText(d.getSourceFile()).replace(/\s*\|\s*undefined$/, '');
}

/** Props of every PascalCase export of each component, read with the TypeScript checker from the first parameter of the
 *  export's call signature. */
function readExportProps(program: ts.Program, ids: string[]): Map<string, Map<string, RawProp[]>> {
  const tc = program.getTypeChecker();
  // Aliases such as ReactNode print by name, as the spec did; the full text is kept (no truncation).
  const text = (t: ts.Type) => tc.typeToString(t, undefined, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope);
  const out = new Map<string, Map<string, RawProp[]>>();
  for (const id of ids) {
    const sf = program.getSourceFile(join(componentsDir, id, 'index.ts'));
    const mod = sf && tc.getSymbolAtLocation(sf);
    if (!mod) continue;
    const byExport = new Map<string, RawProp[]>();
    for (const exp of tc.getExportsOfModule(mod)) {
      if (!/^[A-Z]/.test(exp.name)) continue;
      const sym = exp.flags & ts.SymbolFlags.Alias ? tc.getAliasedSymbol(exp) : exp;
      const decl = sym.valueDeclaration;
      if (!decl) continue;
      const param = tc.getTypeOfSymbolAtLocation(sym, decl).getCallSignatures()[0]?.parameters[0];
      if (!param) continue;
      const defaults = destructuringDefaults(decl);
      const props: RawProp[] = [];
      for (const p of tc.getTypeOfSymbolAtLocation(param, decl).getProperties()) {
        const type = tc.getNonNullableType(tc.getTypeOfSymbolAtLocation(p, decl));
        const members = type.isUnion() ? type.types : [type];
        const strings = members.flatMap(m => (m.isStringLiteral() ? [m.value] : []));
        const signature = type.getCallSignatures()[0];
        const firstParam = signature?.parameters[0];
        const def = defaults.get(p.name);
        const html = (p.declarations ?? []).every(d => d.getSourceFile().fileName.includes('@types/react'));
        props.push({
          name: p.name,
          // A prop the component declares keeps the type as written (ReactNode, not its expansion); HTML props use the checker.
          type: (html ? undefined : declaredTypeText(p)) ?? text(type),
          required: !(p.flags & ts.SymbolFlags.Optional),
          doc: ts.displayPartsToString(p.getDocumentationComment(tc)).trim(),
          deprecated: p.getJsDocTags(tc).some(tag => tag.name === 'deprecated'),
          html,
          ...(strings.length === members.length ? { values: strings } : {}),
          ...(signature ? { payload: firstParam ? text(tc.getTypeOfSymbolAtLocation(firstParam, decl)) : '' } : {}),
          ...(def !== undefined ? { defaultValue: def } : {}),
        });
      }
      props.sort((a, b) => a.name.localeCompare(b.name));
      byExport.set(exp.name, props);
    }
    out.set(id, byExport);
  }
  return out;
}

// ---- variants (cva) ----

type Axis = { values: string[]; default?: Literal };

const keyOf = (name: ts.PropertyName): string | undefined => (ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name) ? name.text : undefined);

/** The expression assigned to `key` in `obj`, if any. */
function propertyOf(obj: ts.ObjectLiteralExpression, key: string): ts.Expression | undefined {
  for (const p of obj.properties) {
    if (ts.isPropertyAssignment(p) && keyOf(p.name) === key) return p.initializer;
  }
  return undefined;
}

/** The object literal an expression stands for: the literal itself, or the initializer of the constant it names, followed
 *  through imports with the checker (`variants: { radius: radius2Class }`). */
function objectLiteralOf(e: ts.Expression | undefined, tc: ts.TypeChecker, depth = 0): ts.ObjectLiteralExpression | undefined {
  if (!e || depth > 8) return undefined;
  if (ts.isObjectLiteralExpression(e)) return e;
  if (ts.isParenthesizedExpression(e) || ts.isAsExpression(e) || ts.isSatisfiesExpression(e)) return objectLiteralOf(e.expression, tc, depth + 1);
  if (ts.isIdentifier(e)) {
    let sym = tc.getSymbolAtLocation(e);
    if (sym && sym.flags & ts.SymbolFlags.Alias) sym = tc.getAliasedSymbol(sym);
    const decl = sym?.valueDeclaration;
    if (decl && ts.isVariableDeclaration(decl)) return objectLiteralOf(decl.initializer, tc, depth + 1);
  }
  return undefined;
}

/** The keys of an object literal, in source order. */
const keysOf = (obj: ts.ObjectLiteralExpression): string[] =>
  obj.properties.flatMap(p => {
    const key = ts.isPropertyAssignment(p) ? keyOf(p.name) : undefined;
    return key === undefined ? [] : [key];
  });

/** The `name: value` pairs of an object literal. */
function assignments(obj: ts.ObjectLiteralExpression): [string, ts.Expression][] {
  const out: [string, ts.Expression][] = [];
  for (const p of obj.properties) {
    if (!ts.isPropertyAssignment(p)) continue;
    const key = keyOf(p.name);
    if (key !== undefined) out.push([key, p.initializer]);
  }
  return out;
}

/** Merges one cva config into the axes: values are the keys of `variants` in first-seen order; the default is the first
 *  `defaultVariants` value declared for the axis. */
function mergeCva(config: ts.ObjectLiteralExpression, axes: Map<string, Axis>, tc: ts.TypeChecker): void {
  const variants = objectLiteralOf(propertyOf(config, 'variants'), tc);
  if (!variants) return;
  const defaults = objectLiteralOf(propertyOf(config, 'defaultVariants'), tc);
  const declared = new Map<string, Literal>();
  for (const [name, e] of defaults ? assignments(defaults) : []) {
    const value = literalOf(e);
    if (value !== undefined) declared.set(name, value);
  }
  for (const [name, expr] of assignments(variants)) {
    // An axis whose options are not a literal or a constant that names one keeps no values (it is left out of the output).
    const options = objectLiteralOf(expr, tc);
    const values = options ? keysOf(options) : [];
    const axis = axes.get(name) ?? { values: [] };
    const def = axis.default ?? declared.get(name);
    axes.set(name, { values: [...axis.values, ...values.filter(v => !axis.values.includes(v))], ...(def !== undefined ? { default: def } : {}) });
  }
}

/** Every cva axis of a component's files, read from the checker program so that shared option maps resolve. */
function cvaAxes(program: ts.Program, files: string[]): Map<string, Axis> {
  const tc = program.getTypeChecker();
  const axes = new Map<string, Axis>();
  for (const file of files) {
    const sf = program.getSourceFile(file);
    if (!sf) continue;
    const visit = (n: ts.Node): void => {
      if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'cva') {
        const config = objectLiteralOf(n.arguments[1], tc);
        if (config) mergeCva(config, axes, tc);
      }
      ts.forEachChild(n, visit);
    };
    visit(sf);
  }
  return axes;
}

/** A default for the catalog: the declared one, else the first value (an axis may declare none). */
const defaultOf = (a: Axis): string => String(a.default ?? a.values[0] ?? '');

// ---- slots and imports (JSX and import declarations) ----

/** The slot name of a data-slot value: 'root' for the component's own id, the value without the `<id>-` prefix, else the
 *  value itself. */
const slotName = (id: string, dataSlot: string) => (dataSlot === id ? 'root' : dataSlot.startsWith(`${id}-`) ? dataSlot.slice(id.length + 1) : dataSlot);

/** The literal data-slot of a JSX element, when it has one. */
function dataSlotOf(n: ts.JsxOpeningLikeElement): string | undefined {
  for (const attr of n.attributes.properties) {
    if (ts.isJsxAttribute(attr) && ts.isIdentifier(attr.name) && attr.name.text === 'data-slot' && attr.initializer && ts.isStringLiteral(attr.initializer)) {
      return attr.initializer.text;
    }
  }
  return undefined;
}

/** The slot of the nearest ancestor JSX element that carries a literal data-slot. */
function parentSlotOf(id: string, node: ts.Node): string | undefined {
  for (let cur: ts.Node | undefined = node.parent; cur; cur = cur.parent) {
    if (ts.isJsxElement(cur)) {
      const dataSlot = dataSlotOf(cur.openingElement);
      if (dataSlot !== undefined) return slotName(id, dataSlot);
    }
  }
  return undefined;
}

const isMapCallback = (fn: ts.ArrowFunction | ts.FunctionExpression): boolean => {
  const call = fn.parent;
  return ts.isCallExpression(call) && ts.isPropertyAccessExpression(call.expression) && call.expression.name.text === 'map' && call.arguments.includes(fn);
};

/** True when the node sits inside a `&&`, a `?:` conditional or a `.map` callback of its file. */
function isOptional(node: ts.Node): boolean {
  for (let cur: ts.Node | undefined = node.parent; cur; cur = cur.parent) {
    if (ts.isConditionalExpression(cur)) return true;
    if (ts.isBinaryExpression(cur) && cur.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken) return true;
    if ((ts.isArrowFunction(cur) || ts.isFunctionExpression(cur)) && isMapCallback(cur)) return true;
  }
  return false;
}

/** The first lowercase string literal in an expression (the tag a `const Comp = asChild ? Slot : 'button'` renders). */
function firstTagLiteral(e: ts.Node): string | undefined {
  if (ts.isStringLiteral(e) && /^[a-z][a-z0-9-]*$/.test(e.text)) return e.text;
  let found: string | undefined;
  ts.forEachChild(e, child => {
    found ??= firstTagLiteral(child);
    return found !== undefined;
  });
  return found;
}

/** The element a JSX tag renders: a lowercase intrinsic tag, a local constant's tag literal, or 'any'. */
function tagOf(tag: ts.JsxTagNameExpression, sf: ts.SourceFile): string {
  if (!ts.isIdentifier(tag)) return 'any';
  if (/^[a-z]/.test(tag.text)) return tag.text;
  let found: string | undefined;
  const visit = (n: ts.Node): void => {
    if (found !== undefined) return;
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.name.text === tag.text && n.initializer) found = firstTagLiteral(n.initializer);
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return found ?? 'any';
}

/** Every data-slot element of the component's files, in source order; the first element of each data-slot value wins. */
function slotsOf(id: string, files: string[]): CatalogSlot[] {
  const out: CatalogSlot[] = [];
  const seen = new Set<string>();
  for (const file of files) {
    const sf = sourceFile(file);
    const visit = (n: ts.Node): void => {
      if (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) {
        const dataSlot = dataSlotOf(n);
        if (dataSlot !== undefined && !seen.has(dataSlot)) {
          seen.add(dataSlot);
          const element: ts.Node = ts.isJsxOpeningElement(n) ? n.parent : n;
          const parent = parentSlotOf(id, element);
          out.push({
            slot: slotName(id, dataSlot),
            dataSlot,
            el: tagOf(n.tagName, sf),
            ...(parent !== undefined ? { parent } : {}),
            optional: isOptional(element),
          });
        }
      }
      ts.forEachChild(n, visit);
    };
    visit(sf);
  }
  return out;
}

const siblingOf = (specifier: string): string | undefined =>
  (/^\.\.\/([a-z0-9-]+)(?:\/|$)/.exec(specifier) ?? /^(?:\.\.\/)+components\/([a-z0-9-]+)(?:\/|$)/.exec(specifier))?.[1];

/** Sibling component folders that a component's files import or re-export from, in name order. */
function usesOf(id: string, files: string[], known: Set<string>): string[] {
  const out = new Set<string>();
  for (const file of files) {
    for (const st of sourceFile(file).statements) {
      const spec = ts.isImportDeclaration(st) || ts.isExportDeclaration(st) ? st.moduleSpecifier : undefined;
      if (!spec || !ts.isStringLiteral(spec)) continue;
      const dep = siblingOf(spec.text);
      if (dep && dep !== id && known.has(dep)) out.add(dep);
    }
  }
  return [...out].sort();
}

// ---- derivation ----

const pascal = (s: string) => s.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
const recordOf = <T>(entries: [string, T][]): Record<string, T> => Object.fromEntries(entries);
const noteOf = (notes: Record<string, string>, key: string) => (Object.hasOwn(notes, key) ? notes[key] : undefined);

/** Compound part exports matched to slots by name (Name + PascalCase(slot)). A part's parent is the export of the nearest
 *  ancestor slot that has one, or the main export. Exports that match no slot are listed without a slot or parent. */
/** For each part export, the export it is most often nested directly inside (nearest enclosing JSX element that is an
 *  export of the same component), counted over every .tsx file of the folder, fixtures included. */
function nestingParents(id: string, exports: string[]): Map<string, string> {
  const dir = join(componentsDir, id);
  const counts = new Map<string, Map<string, number>>();
  const known = new Set(exports);
  for (const f of readdirSync(dir).filter(n => n.endsWith('.tsx'))) {
    const sf = sourceFile(join(dir, f));
    const tagOf = (n: ts.Node): string | undefined => {
      const el = ts.isJsxElement(n) ? n.openingElement : ts.isJsxSelfClosingElement(n) ? n : undefined;
      return el !== undefined && ts.isIdentifier(el.tagName) ? el.tagName.text : undefined;
    };
    const visit = (n: ts.Node, ancestor: string | undefined) => {
      const tag = tagOf(n);
      let next = ancestor;
      if (tag !== undefined && known.has(tag)) {
        if (ancestor !== undefined && ancestor !== tag) {
          const m = counts.get(tag) ?? new Map<string, number>();
          m.set(ancestor, (m.get(ancestor) ?? 0) + 1);
          counts.set(tag, m);
        }
        next = tag;
      }
      ts.forEachChild(n, c => visit(c, next));
    };
    visit(sf, undefined);
  }
  const out = new Map<string, string>();
  for (const [tag, m] of counts) {
    const best = [...m].sort((a, b) => b[1] - a[1])[0];
    if (best !== undefined) out.set(tag, best[0]);
  }
  return out;
}

function deriveParts(name: string, slots: CatalogSlot[], exports: string[], nesting: Map<string, string>): CatalogPart[] {
  const bySlot = new Map<string, CatalogSlot>();
  for (const s of slots) if (!bySlot.has(s.slot)) bySlot.set(s.slot, s);
  const slotByExport = new Map<string, CatalogSlot>();
  for (const [slot, s] of bySlot) if (slot !== 'root') slotByExport.set(name + pascal(slot), s);
  const exportBySlot = new Map<string, string>([['root', name]]);
  for (const [exp, s] of slotByExport) if (exports.includes(exp)) exportBySlot.set(s.slot, exp);
  const parentOf = (slot: string): string | undefined => {
    let cur = bySlot.get(slot)?.parent;
    for (let guard = 0; cur !== undefined && guard < 20; guard++) {
      const exp = exportBySlot.get(cur);
      if (exp !== undefined) return exp;
      cur = bySlot.get(cur)?.parent;
    }
    return undefined;
  };
  const parts: CatalogPart[] = [];
  for (const exp of exports) {
    if (exp === name || !/^[A-Z]/.test(exp)) continue;
    const s = slotByExport.get(exp);
    if (s) {
      const parent = parentOf(s.slot) ?? nesting.get(exp);
      parts.push({ name: exp, slot: s.slot, el: s.el, ...(parent !== undefined ? { parent } : {}), required: !s.optional, description: '' });
    } else {
      const parent = nesting.get(exp);
      parts.push({ name: exp, slot: '', el: '', ...(parent !== undefined ? { parent } : {}), required: false, description: '' });
    }
  }
  return parts;
}

/** A catalog prop from a checker prop: the entry note is the description when there is one, else the TSDoc. */
function propEntry(p: RawProp, note: string | undefined, axes: Map<string, Axis>): [string, CatalogProp] {
  const def = p.defaultValue ?? axes.get(p.name)?.default;
  const deprecated = p.deprecated || /^deprecated/i.test(note ?? '');
  return [p.name, {
    type: p.values ? p.values.map(v => `'${v}'`).join(' | ') : p.type,
    ...(def !== undefined ? { default: def } : {}),
    required: p.required,
    description: note ?? p.doc,
    ...(p.values ? { values: p.values } : {}),
    ...(deprecated ? { deprecated: true } : {}),
  }];
}


/** Drift: every note must name a prop, event or variant axis the code has. */
function checkNotes(id: string, entry: CatalogEntry, api: Map<string, RawProp[]>, axes: Map<string, Axis>): void {
  const all = [...api.values()].flat();
  for (const name of Object.keys(entry.props)) {
    const known = all.some(p => p.name === name) || (name === 'size' && axes.has('size'));
    if (!known) problems.invalid.push(`entry ${id}: note for prop "${name}" has no such prop in the code`);
  }
  for (const name of Object.keys(entry.events)) {
    if (!all.some(p => p.name === name && p.payload !== undefined)) problems.invalid.push(`entry ${id}: note for event "${name}" has no such event in the code`);
  }
  for (const name of Object.keys(entry.variants)) {
    if (!axes.has(name)) problems.invalid.push(`entry ${id}: note for variant "${name}" has no such variant in the code`);
  }
}

function deriveComponent(id: string, entry: CatalogEntry, api: Map<string, RawProp[]>, known: Set<string>, principles: PrinciplesFile, program: ts.Program): CatalogComponent {
  const name = pascal(id);
  const exports = valueExports(join(componentsDir, id, 'index.ts'));
  if (!exports.includes(name)) problems.invalid.push(`entry ${id}: index.ts does not export ${name}`);
  const files = sourceFilesOf(id);
  const axes = cvaAxes(program, files);
  checkNotes(id, entry, api, axes);
  const slots = slotsOf(id, files);
  const parts = deriveParts(name, slots, exports, nestingParents(id, exports));

  // Events: the on* functions that are custom props, and the HTML handlers the entry documents. Parts first, the main
  // export last so that it wins.
  const isEvent = (p: RawProp) => p.payload !== undefined && /^on[A-Z]/.test(p.name);
  const eventNote = (p: RawProp) => noteOf(entry.events, p.name);
  const events: Record<string, { payload: string; when: string }> = {};
  for (const [, raw] of [...api.entries()].sort(([a], [b]) => Number(a === name) - Number(b === name))) {
    for (const p of raw) {
      if (!isEvent(p) || (p.html && eventNote(p) === undefined)) continue;
      events[p.name] = { payload: p.payload ?? '', when: eventNote(p) ?? '' };
    }
  }

  // Props of the main export: the custom props, plus the HTML props the entry documents; events are not props.
  const main = api.get(name) ?? [];
  const props = recordOf(
    main.filter(p => !isEvent(p) && (!p.html || noteOf(entry.props, p.name) !== undefined)).map(p => propEntry(p, noteOf(entry.props, p.name), axes)),
  );
  // Every export's custom props (events included), as the code declares them.
  const exportProps = recordOf(
    [...api].map(([exp, raw]): [string, Record<string, CatalogProp>] => [exp, recordOf(raw.filter(p => !p.html).map(p => propEntry(p, noteOf(entry.props, p.name), axes)))]),
  );

  const variants = recordOf(
    [...axes].filter(([axis, a]) => axis !== 'size' && a.values.length > 0).map(([axis, a]): [string, CatalogComponent['variants'][string]] => {
      const note = noteOf(entry.variants, axis);
      return [axis, { values: a.values, default: defaultOf(a), ...(note !== undefined ? { description: note } : {}) }];
    }),
  );
  const size = axes.get('size')?.values.length ? axes.get('size') : undefined;
  const el = slots.find(s => s.slot === 'root')?.el ?? slots[0]?.el ?? 'any';
  const importNames = [name, ...parts.map(p => p.name)];
  const code = fixtureExamples(join(componentsDir, id, `${id}.fixture.tsx`));
  const examples = [...code].map(([key, candidates]) => {
    const src = candidates.find(c => c.split('\n').length < EXAMPLE_MAX_LINES);
    const title = key.replace(/[-_]+/g, ' ');
    return { id: key, title: title.charAt(0).toUpperCase() + title.slice(1), ...(src ? { code: src } : {}) };
  });
  return {
    id,
    name,
    category: entry.category,
    intent: entry.intent,
    roles: entry.roles,
    alsoFits: entry.alsoFits,
    placement: entry.placement,
    keywords: entry.keywords,
    pairs: entry.pairs,
    consider: entry.consider,
    guidance: entry.guidance,
    ...(entry.detail ? { detail: entry.detail } : {}),
    import: `import { ${importNames.join(', ')} } from '@caustic/react';`,
    exports,
    el,
    props,
    exportProps,
    variants,
    ...(size ? { sizes: { values: size.values, default: defaultOf(size) } } : {}),
    parts,
    slots,
    events,
    keyboard: entry.keyboard,
    pointer: entry.pointer,
    a11y: { labelRequired: entry.a11y.labelRequired, notes: entry.a11y.notes },
    flags: {
      agent: Object.hasOwn(principles.agent, id),
      floating: Object.hasOwn(principles.floating, id),
      field: principles.field.includes(id),
    },
    uses: usesOf(id, files, known),
    usedBy: [],
    examples,
  };
}

/** Token names an author writes after a utility prefix, grouped. Read from the built Tailwind theme and allowlist. */
function deriveTokens(): Record<string, string[]> {
  const css = readFileSync(join(tokensDist, 'theme.css'), 'utf8');
  const allow = Allowlist.parse(readJsonFile(join(tokensDist, 'allowlist.json')));
  const theme = css.slice(css.indexOf('@theme'), css.indexOf('\n}', css.indexOf('@theme')));
  const ns = (prefix: string) => [...theme.matchAll(new RegExp(`^\\s*--${prefix}-([a-z0-9][a-z0-9-]*?)(?:--[a-z-]+)?:`, 'gm'))].map(m => m[1] ?? '');
  const uniq = (xs: string[]) => [...new Set(xs)];
  const utilities = [...css.matchAll(/^@utility ([a-z][a-z0-9-]*(?:-\*)?) \{/gm)].map(m => m[1] ?? '');
  const byNumber = (a: number, b: number) => a - b;
  return {
    color: uniq(ns('color')),
    size: uniq(ns('spacing')),
    spacing: [...allow.spacingSteps].sort(byNumber).map(String),
    radius: uniq(ns('radius')),
    shadow: uniq(ns('shadow')),
    text: uniq(ns('text')),
    font: uniq([...ns('font'), ...allow.fontWeights]),
    motion: uniq([...allow.durationNames.map(n => `duration-${n}`), ...ns('ease').map(n => `ease-${n}`), ...ns('animate').map(n => `animate-${n}`)]),
    material: uniq(utilities),
  };
}

// ---- assembly ----

async function build() {
  const entries = await loadAuthored<CatalogEntry>(join(here, 'entries'), CatalogEntry, 'entry');
  const recipes = await loadAuthored<Recipe>(join(here, 'recipes'), Recipe, 'recipe');
  // A component folder is known when it has an index.ts or an entry.
  const known = new Set(folders.filter(id => hasIndex(id) || entries.has(id)));

  for (const id of folders) if (hasIndex(id) && !entries.has(id)) problems.missing.push(id);
  for (const id of entries.keys()) {
    if (!folders.includes(id)) problems.orphan.push(id);
    else if (!hasIndex(id)) problems.invalid.push(`entry ${id}: component folder has no index.ts`);
  }
  for (const [id, e] of entries) {
    const bad = [...e.pairs, ...e.consider.map(c => c.id)].filter(ref => !known.has(ref));
    if (bad.length) problems.invalid.push(`entry ${id}: unknown component ids ${bad.join(', ')}`);
    if (e.consider.some(c => c.id === id) || e.pairs.includes(id)) problems.invalid.push(`entry ${id}: refers to itself`);
  }
  for (const [id, r] of recipes) {
    const bad = r.regions.flatMap(g => g.suggested).filter(ref => !known.has(ref));
    if (bad.length) problems.invalid.push(`recipe ${id}: unknown component ids ${bad.join(', ')}`);
    if (r.reference && !existsSync(join(root, r.reference))) problems.invalid.push(`recipe ${id}: reference ${r.reference} does not exist`);
  }

  const principles = PrinciplesFile.parse(readJsonFile(principlesFile));
  const ids = [...entries.keys()].filter(id => folders.includes(id) && hasIndex(id)).sort();
  const program = makeProgram(ids.flatMap(id => [join(componentsDir, id, 'index.ts'), ...sourceFilesOf(id)]).filter(existsSync));
  const apis = readExportProps(program, ids);
  const components: Record<string, CatalogComponent> = {};
  for (const id of ids) {
    const entry = entries.get(id);
    if (entry) components[id] = deriveComponent(id, entry, apis.get(id) ?? new Map<string, RawProp[]>(), known, principles, program);
  }
  for (const c of Object.values(components)) for (const dep of c.uses) components[dep]?.usedBy.push(c.id);
  for (const c of Object.values(components)) c.usedBy.sort();

  const roleIndex: Catalog['roles'] = {};
  for (const [role, description] of Object.entries(roles)) {
    roleIndex[role] = { description, components: Object.values(components).filter(c => c.roles.includes(role as Role)).map(c => c.id) };
  }
  const placementIndex: Catalog['placements'] = {};
  for (const [p, description] of Object.entries(placements)) {
    placementIndex[p] = { description, components: Object.values(components).filter(c => c.placement.includes(p as Placement)).map(c => c.id) };
  }

  const pkg = Version.parse(readJsonFile(join(pkgDir, 'package.json')));
  const reactPkg = Version.parse(readJsonFile(join(root, 'packages/react/package.json')));
  const tokensPkg = Version.parse(readJsonFile(join(root, 'packages/tokens/package.json')));
  const catalog: Catalog = {
    version: pkg.version,
    generatedFrom: `@caustic/react ${reactPkg.version}, @caustic/tokens ${tokensPkg.version}`,
    roles: roleIndex,
    placements: placementIndex,
    components,
    // `reference` is a repo-internal path: validated above, never shipped.
    recipes: Object.fromEntries([...recipes].sort(([a], [b]) => a.localeCompare(b)).map(([id, { reference: _reference, ...r }]): [string, Omit<Recipe, 'reference'>] => [id, r])),
    tokens: deriveTokens(),
  };
  return { catalog, llms: llmsText(catalog) };
}

function llmsText(catalog: Catalog): string {
  const lines = [
    '# Caustic components',
    '',
    `> ${Object.keys(catalog.components).length} React components for agent-native design tools, imported from '@caustic/react'.`,
    '',
    'Use the `caustic` CLI (package @caustic/cli) for detail instead of guessing:',
    '- `caustic find "<need>"` routes a need to fitting components; `caustic list --tree` shows the whole set.',
    '- `caustic show <id> --depth api` gives props, variants and events; `--depth full` adds example code.',
    '- `caustic tokens [group]` lists the token utilities; `caustic recipes` lists screen layouts.',
    '- `caustic check <files>` checks code against the tokens and the component API.',
    'Every command takes `--json`. Full data: @caustic/catalog/catalog.json.',
    '',
  ];
  for (const [role, { description }] of Object.entries(catalog.roles)) {
    const members = Object.values(catalog.components).filter(c => c.roles[0] === role);
    if (!members.length) continue;
    lines.push(`## ${role}: ${description}`, '');
    for (const c of members) lines.push(`- ${c.name} (${c.id}): ${c.intent}`);
    lines.push('');
  }
  return lines.join('\n');
}

// ---- main ----

const { catalog, llms } = await build();
const json = `${JSON.stringify(catalog, null, 2)}\n`;
const outputs: [string, string][] = [[join(distDir, 'catalog.json'), json], [join(distDir, 'llms.txt'), llms]];
const stale = outputs.filter(([f, text]) => !existsSync(f) || readFileSync(f, 'utf8') !== text).map(([f]) => rel(f));

const report = (label: string, items: string[]) => {
  if (items.length) console.error(`${label} (${items.length}):\n${items.map(i => `  - ${i}`).join('\n')}`);
};
report('invalid', problems.invalid);
report('component folders without an entry (add packages/catalog/src/entries/<id>.ts)', problems.missing);
report('entries without a component folder', problems.orphan);

const count = Object.keys(catalog.components).length;
if (checkMode) {
  report('stale (run pnpm catalog)', stale);
  const failed = problems.invalid.length + problems.missing.length + problems.orphan.length + stale.length > 0;
  console.error(failed ? 'catalog:check failed' : `catalog:check ok (${count} components)`);
  process.exit(failed ? 1 : 0);
}
mkdirSync(distDir, { recursive: true });
for (const [f, text] of outputs) if (stale.includes(rel(f))) writeFileSync(f, text);
console.error(`catalog: ${count} components, ${Object.keys(catalog.recipes).length} recipes${stale.length ? `; wrote ${stale.join(', ')}` : '; up to date'}`);
process.exit(problems.invalid.length + problems.orphan.length ? 1 : 0);
