// Generates dist/catalog.json, the markdown for agents (llms.txt, llms-full.txt, guide.md, tokens.md, DESIGN.md, components/, roles/,
// recipes/) from the component sources (packages/react/src/components), their fixtures,
// the tokens, the gateway principles and the authored entries and recipes. Everything the code can say is read from it:
// exports, props with defaults and TSDoc (TypeScript checker), variant axes and defaults (cva), data-slot elements (JSX),
// examples (fixtures), sibling imports and the flags. An entry adds routing data and one note per prop, event or variant;
// a note that the code does not back fails the check.
//   pnpm catalog          write dist (missing entries are listed, not fatal)
//   pnpm catalog:check    write nothing; exit 1 when dist is stale, an entry or recipe is invalid, a component folder has
//                         no entry, an entry has no folder, or a note names a prop, event or variant the code does not have
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';
import { z } from 'zod';
import { wordingProblems, wordingSelfCheck } from './wording.ts';
import { designMd } from './design-md.ts';
import { DesignGrammar, designGrammar } from './grammar.ts';
import { renderGrammarMarkdown } from './grammar-md.ts';
import { extractGuide } from './guide.ts';
import { markdownFiles } from './markdown.ts';
import { placements, roles } from './roles.ts';
import {
  CatalogEntry,
  Recipe,
  type Catalog,
  type CatalogSemantic,
  type CatalogComponent,
  type CatalogPart,
  type CatalogProp,
  type CatalogSlot,
} from './schema.ts';

const here = dirname(fileURLToPath(import.meta.url));
const pkgDir = join(here, '..');
const root = join(pkgDir, '..', '..');
const componentsDir = join(root, 'packages/react/src/components');
const tokensDist = join(root, 'packages/tokens/dist');
const principlesFile = join(root, 'packages/gateway/src/principles.json');
const principlesDoc = join(root, 'docs/PRINCIPLES.md');
const distDir = join(pkgDir, 'dist');
const EXAMPLE_MAX_LINES = 60;

const checkMode = process.argv.includes('--check');
const problems: Record<'invalid' | 'missing' | 'orphan', string[]> = {
  invalid: [],
  missing: [],
  orphan: [],
};
const rel = (f: string) => relative(root, f);
const errorMessage = (e: unknown) => (e instanceof Error ? e.message : String(e));

type Literal = string | number | boolean | null | Literal[] | { [key: string]: Literal };

// ---- sources ----

const readJsonFile = (f: string): unknown => JSON.parse(readFileSync(f, 'utf8'));
const Version = z.object({ version: z.string() });
const Allowlist = z.object({
  spacingSteps: z.array(z.number()),
  durationNames: z.array(z.string()),
  fontWeights: z.array(z.string()),
});
const PrinciplesFile = z.object({
  agent: z.record(z.string(), z.unknown()),
  floating: z.record(z.string(), z.unknown()),
  field: z.array(z.string()),
});
type PrinciplesFile = z.infer<typeof PrinciplesFile>;

/** Folder names under components/, in name order. */
const folders = readdirSync(componentsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .toSorted();
const hasIndex = (id: string) => existsSync(join(componentsDir, id, 'index.ts'));
const tsFiles = (dir: string) =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith('.ts'))
        .toSorted()
    : [];

// Helpers hoisted to module scope.
const isExported = (n: ts.Node) =>
  ts.canHaveModifiers(n) &&
  (ts.getModifiers(n) ?? []).some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
const keyText = (name: ts.PropertyName) =>
  ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name)
    ? name.text
    : undefined;
const isNullish = (n: ts.Node): n is ts.BinaryExpression =>
  ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken;
const isEvent = (p: RawProp) => p.payload !== undefined && /^on[A-Z]/.test(p.name);
const uniq = (xs: string[]) => [...new Set(xs)];
const byNumber = (a: number, b: number) => a - b;
const rank = (order: string[] | undefined, v: string) => {
  const i = order?.indexOf(v) ?? -1;
  return i < 0 ? Number.MAX_SAFE_INTEGER : i;
};
const jsxTagName = (n: ts.Node): string | undefined => {
  const el = ts.isJsxElement(n) ? n.openingElement : ts.isJsxSelfClosingElement(n) ? n : undefined;
  return el !== undefined && ts.isIdentifier(el.tagName) ? el.tagName.text : undefined;
};

async function loadNamed(file: string, name: string): Promise<unknown> {
  const mod: unknown = await import(pathToFileURL(file).href);
  return typeof mod === 'object' && mod !== null && name in mod
    ? Reflect.get(mod, name)
    : undefined;
}

async function loadAuthored<T extends { id: string }>(
  dir: string,
  schema: z.ZodType<T>,
  kind: string,
): Promise<Map<string, T>> {
  const out = new Map<string, T>();
  const files = tsFiles(dir);
  const loaded = await Promise.all(
    files.map(async (file) => {
      try {
        return { value: await loadNamed(join(dir, file), kind) };
      } catch (e) {
        return { error: e };
      }
    }),
  );
  for (const [i, file] of files.entries()) {
    const path = join(dir, file);
    const fileId = file.slice(0, -3);
    const result = loaded[i];
    try {
      if (result === undefined) continue;
      if ('error' in result) throw result.error;
      const parsed = schema.safeParse(result.value);
      if (!parsed.success) {
        problems.invalid.push(
          `${kind} ${rel(path)}: ${parsed.error.issues.map((issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`).join('; ')}`,
        );
        continue;
      }
      problems.invalid.push(...wordingProblems(`${kind} ${parsed.data.id}`, parsed.data));
      if (parsed.data.id !== fileId) {
        problems.invalid.push(
          `${kind} ${rel(path)}: id "${parsed.data.id}" does not match the file name`,
        );
        continue;
      }
      out.set(parsed.data.id, parsed.data);
    } catch (e) {
      problems.invalid.push(`${kind} ${rel(path)}: ${errorMessage(e)}`);
    }
  }
  return out;
}

// ---- TypeScript source analysis ----

const sourceFile = (file: string) =>
  ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );

/** The non-fixture .ts and .tsx files of a component folder, in name order. */
const sourceFilesOf = (id: string): string[] =>
  readdirSync(join(componentsDir, id))
    .filter((f) => /\.tsx?$/.test(f) && !f.endsWith('.fixture.tsx'))
    .toSorted()
    .map((f) => join(componentsDir, id, f));

/** Value exports (not types) of a component's index.ts, in source order. */
function valueExports(file: string): string[] {
  if (!existsSync(file)) return [];
  const sf = sourceFile(file);
  const out: string[] = [];
  for (const st of sf.statements) {
    if (ts.isExportDeclaration(st)) {
      if (st.isTypeOnly || !st.exportClause || !ts.isNamedExports(st.exportClause)) continue;
      for (const el of st.exportClause.elements) if (!el.isTypeOnly) out.push(el.name.text);
    } else if (
      (ts.isFunctionDeclaration(st) || ts.isClassDeclaration(st)) &&
      st.name &&
      isExported(st)
    ) {
      out.push(st.name.text);
    } else if (ts.isVariableStatement(st) && isExported(st)) {
      for (const d of st.declarationList.declarations)
        if (ts.isIdentifier(d.name)) out.push(d.name.text);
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
  const indents = lines.filter((l) => l.trim()).map((l) => (l.match(/^ */)?.[0] ?? '').length);
  const min = indents.length ? Math.min(...indents) : 0;
  return lines
    .map((l) => l.slice(min))
    .join('\n')
    .trim();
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
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer)
      consts.set(n.name.text, n.initializer);
    ts.forEachChild(n, visitConsts);
  };
  visitConsts(sf);
  // Top-level declarations other than the fixture itself, for helpers an example refers to.
  const topLevel = new Map<string, ts.Statement>();
  for (const st of sf.statements) {
    if (ts.isExportAssignment(st) || ts.isImportDeclaration(st)) continue;
    if (ts.isFunctionDeclaration(st) && st.name) topLevel.set(st.name.text, st);
    if (ts.isVariableStatement(st))
      for (const d of st.declarationList.declarations)
        if (ts.isIdentifier(d.name)) topLevel.set(d.name.text, st);
  }
  const helpersOf = (node: ts.Node): ts.Statement[] => {
    const used = new Set<ts.Statement>();
    const queue: ts.Node[] = [node];
    for (let next = queue.shift(); next; next = queue.shift()) {
      const walk = (n: ts.Node): void => {
        if (ts.isIdentifier(n)) {
          const st = topLevel.get(n.text);
          if (st && !used.has(st) && !(st.pos <= node.pos && node.end <= st.end)) {
            used.add(st);
            queue.push(st);
          }
        }
        ts.forEachChild(n, walk);
      };
      walk(next);
    }
    return sf.statements.filter((st) => used.has(st));
  };
  const resolve = (e: ts.Expression | undefined): ts.Expression | undefined =>
    e && ts.isIdentifier(e) ? consts.get(e.text) : e;
  const candidates = (fn: ts.Node | undefined): string[] => {
    if (
      !fn ||
      !(ts.isArrowFunction(fn) || ts.isFunctionExpression(fn) || ts.isMethodDeclaration(fn)) ||
      !fn.body
    )
      return [];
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
    const helpers = helpersOf(fn).map((st) => sourceOf(sf, st.getStart(sf), st.getEnd()));
    return helpers.length ? [[...helpers, code].join('\n\n'), code] : [code];
  };
  const visit = (n: ts.Node): void => {
    if (ts.isPropertyAssignment(n) && keyText(n.name) === 'examples') {
      const obj = resolve(n.initializer);
      if (obj && ts.isObjectLiteralExpression(obj)) {
        for (const p of obj.properties) {
          const key = p.name && keyText(p.name);
          if (!key) continue;
          const fn = ts.isPropertyAssignment(p)
            ? resolve(p.initializer)
            : ts.isMethodDeclaration(p)
              ? p
              : ts.isShorthandPropertyAssignment(p)
                ? consts.get(p.name.text)
                : undefined;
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

/** The constant a value expression stands for: a string, number, boolean, null, or an array or object of those, written as
 *  a literal or named by a constant (followed through imports with the checker). Anything computed gives undefined. */
function literalOf(e: ts.Expression, tc: ts.TypeChecker, depth = 0): Literal | undefined {
  if (depth > 8) return undefined;
  if (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e)) return e.text;
  if (ts.isNumericLiteral(e)) return Number(e.text);
  if (e.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (e.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (e.kind === ts.SyntaxKind.NullKeyword) return null;
  if (
    ts.isPrefixUnaryExpression(e) &&
    e.operator === ts.SyntaxKind.MinusToken &&
    ts.isNumericLiteral(e.operand)
  )
    return -Number(e.operand.text);
  if (ts.isParenthesizedExpression(e) || ts.isAsExpression(e) || ts.isSatisfiesExpression(e))
    return literalOf(e.expression, tc, depth + 1);
  if (ts.isArrayLiteralExpression(e)) {
    const items = e.elements.map((el) => literalOf(el, tc, depth + 1));
    return items.every((i) => i !== undefined) ? items : undefined;
  }
  if (ts.isObjectLiteralExpression(e)) {
    const out: { [key: string]: Literal } = {};
    for (const p of e.properties) {
      const key = ts.isPropertyAssignment(p) ? keyOf(p.name) : undefined;
      const value = ts.isPropertyAssignment(p)
        ? literalOf(p.initializer, tc, depth + 1)
        : undefined;
      if (key === undefined || value === undefined) return undefined;
      out[key] = value;
    }
    return out;
  }
  if (ts.isIdentifier(e)) {
    let sym = tc.getSymbolAtLocation(e);
    if (sym && sym.flags & ts.SymbolFlags.Alias) sym = tc.getAliasedSymbol(sym);
    const decl = sym?.valueDeclaration;
    // Only a `const` is a constant; a `let` or a parameter may hold anything.
    if (
      decl &&
      ts.isVariableDeclaration(decl) &&
      decl.initializer &&
      ts.isVariableDeclarationList(decl.parent) &&
      decl.parent.flags & ts.NodeFlags.Const
    ) {
      return literalOf(decl.initializer, tc, depth + 1);
    }
  }
  return undefined;
}

/** The function a declaration defines: a function, an arrow, or a call wrapping one (forwardRef). */
function functionOf(node: ts.Node | undefined): ts.FunctionLikeDeclaration | undefined {
  if (!node) return undefined;
  if (ts.isFunctionDeclaration(node) || ts.isArrowFunction(node) || ts.isFunctionExpression(node))
    return node;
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

/** Literal defaults of a component's props, in the order the code applies them:
 *  1. the destructuring default, `({ size = 'md', loading = false })` in the first parameter, or `const { size = 'md' } = props`
 *     at the top of the body when the parameter is a plain name;
 *  2. a fallback the body applies to a destructured name with no default, when every use agrees: `label ?? 'Loading'`;
 *  3. for a wrapper that spreads its rest props into another component of the same folder, that component's defaults for
 *     the names the wrapper does not destructure itself.
 *  A default computed from other values (`sideOffset = arrow ? 10 : 6`) is left out. */
function destructuringDefaults(decl: ts.Node, tc: ts.TypeChecker, depth = 0): Map<string, Literal> {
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
        if (
          ts.isObjectBindingPattern(d.name) &&
          d.initializer &&
          ts.isIdentifier(d.initializer) &&
          d.initializer.text === param.name.text
        )
          patterns.push(d.name);
      }
    }
  }
  const bound = new Set<string>();
  const bare = new Map<string, string>(); // local name -> prop name, for bindings without a default
  let rest: string | undefined = ts.isIdentifier(param.name) ? param.name.text : undefined;
  for (const pattern of patterns) {
    for (const el of pattern.elements) {
      if (el.dotDotDotToken) {
        if (ts.isIdentifier(el.name)) rest = el.name.text;
        continue;
      }
      const key = el.propertyName ?? el.name;
      if (!(ts.isIdentifier(key) || ts.isStringLiteral(key))) continue;
      bound.add(key.text);
      const value = el.initializer ? literalOf(el.initializer, tc) : undefined;
      if (value !== undefined) out.set(key.text, value);
      else if (!el.initializer && ts.isIdentifier(el.name)) bare.set(el.name.text, key.text);
    }
  }
  if (!fn.body) return out;
  // 2. `name ?? literal` in the body.
  const fallbacks = new Map<string, Literal[] | null>(); // local name -> values seen (null: one was not a literal)
  const spreads: ts.JsxOpeningLikeElement[] = [];
  const visit = (n: ts.Node): void => {
    // `name ?? literal`, or a chain `name ?? context?.name ?? literal`: the literal is what applies when nothing else is set.
    if (isNullish(n) && !(isNullish(n.parent) && n.parent.left === n)) {
      let head: ts.Expression = n;
      while (isNullish(head)) head = head.left;
      if (ts.isIdentifier(head) && bare.has(head.text)) {
        const value = literalOf(n.right, tc);
        const seen = fallbacks.get(head.text);
        // `?? null` hands an unset prop on as "nothing" (a cva axis takes null for none); it is not a default.
        if (seen !== null && value !== null)
          fallbacks.set(head.text, value === undefined ? null : [...(seen ?? []), value]);
      }
    }
    // `useControllableState({ value: name, defaultValue: literal })`: the state starts at the literal while `name` is unset.
    if (
      ts.isCallExpression(n) &&
      ts.isIdentifier(n.expression) &&
      n.expression.text === 'useControllableState'
    ) {
      const arg = n.arguments[0];
      const head = arg && ts.isObjectLiteralExpression(arg) ? propertyOf(arg, 'value') : undefined;
      const init =
        arg && ts.isObjectLiteralExpression(arg) ? propertyOf(arg, 'defaultValue') : undefined;
      const value = init ? literalOf(init, tc) : undefined;
      if (head && ts.isIdentifier(head) && bare.has(head.text) && value !== undefined) {
        const seen = fallbacks.get(head.text);
        if (seen !== null) fallbacks.set(head.text, [...(seen ?? []), value]);
      }
    }
    if ((ts.isJsxSelfClosingElement(n) || ts.isJsxOpeningElement(n)) && rest !== undefined) {
      if (
        n.attributes.properties.some(
          (a) =>
            ts.isJsxSpreadAttribute(a) &&
            ts.isIdentifier(a.expression) &&
            a.expression.text === rest,
        )
      )
        spreads.push(n);
    }
    ts.forEachChild(n, visit);
  };
  visit(fn.body);
  for (const [local, values] of fallbacks) {
    const prop = bare.get(local);
    const first = values?.[0];
    if (
      prop !== undefined &&
      first !== undefined &&
      values?.every((v) => JSON.stringify(v) === JSON.stringify(first))
    )
      out.set(prop, first);
  }
  // 3. A wrapper hands the rest props to another component of the folder.
  if (depth < 3) {
    for (const el of spreads) {
      if (!ts.isIdentifier(el.tagName)) continue;
      let sym = tc.getSymbolAtLocation(el.tagName);
      if (sym && sym.flags & ts.SymbolFlags.Alias) sym = tc.getAliasedSymbol(sym);
      const inner = sym?.valueDeclaration;
      if (!inner || inner === decl) continue;
      for (const [k, v] of destructuringDefaults(inner, tc, depth + 1))
        if (!bound.has(k) && !out.has(k)) out.set(k, v);
    }
  }
  return out;
}

/** The checker program over the given files: the component index and source files, with what they import. */
function makeProgram(files: string[]): ts.Program {
  return ts.createProgram(files, {
    jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    allowImportingTsExtensions: true,
    noEmit: true,
    skipLibCheck: true,
    strict: true,
    types: [],
  });
}

/** The type node a prop's declaration writes, if it has one. */
function typeNodeOf(p: ts.Symbol): ts.TypeNode | undefined {
  const d = p.valueDeclaration;
  return d && (ts.isPropertySignature(d) || ts.isPropertyDeclaration(d)) ? d.type : undefined;
}

/** The type a prop's declaration writes, without a trailing `| undefined`, when the declaration has a type node. */
function declaredTypeText(p: ts.Symbol): string | undefined {
  const d = p.valueDeclaration;
  if (!d || !(ts.isPropertySignature(d) || ts.isPropertyDeclaration(d)) || !d.type)
    return undefined;
  return d.type.getText(d.getSourceFile()).replace(/\s*\|\s*undefined$/, '');
}

/** The string literals a type node accepts, in the order the source writes them: a union lists its members in order, an alias
 *  or `(typeof ARRAY)[number]` is followed to its declaration, and `Exclude` / `Extract` filter the first argument. Returns
 *  undefined when a part cannot be read, so the caller keeps another order. The checker has no source order of its own: it
 *  prints a union in the order it first met each member. */
function literalOrder(
  node: ts.TypeNode | undefined,
  tc: ts.TypeChecker,
  depth = 0,
): string[] | undefined {
  if (!node || depth > 8) return undefined;
  if (ts.isParenthesizedTypeNode(node)) return literalOrder(node.type, tc, depth + 1);
  if (ts.isLiteralTypeNode(node))
    return ts.isStringLiteral(node.literal) ? [node.literal.text] : undefined;
  if (ts.isUnionTypeNode(node)) {
    const parts = node.types.filter(
      (t) =>
        !(ts.isLiteralTypeNode(t) && t.literal.kind === ts.SyntaxKind.NullKeyword) &&
        t.kind !== ts.SyntaxKind.UndefinedKeyword,
    );
    const lists = parts.map((t) => literalOrder(t, tc, depth + 1));
    return lists.every((l): l is string[] => l !== undefined) ? lists.flat() : undefined;
  }
  if (ts.isTypeReferenceNode(node)) {
    const name = node.typeName.getText();
    const args = node.typeArguments ?? [];
    if ((name === 'Exclude' || name === 'Extract') && args.length === 2) {
      const base = literalOrder(args[0], tc, depth + 1);
      const rest = literalOrder(args[1], tc, depth + 1);
      return base && rest
        ? base.filter((v) => rest.includes(v) === (name === 'Extract'))
        : undefined;
    }
    let sym = tc.getSymbolAtLocation(node.typeName);
    if (sym && sym.flags & ts.SymbolFlags.Alias) sym = tc.getAliasedSymbol(sym);
    const decl = sym?.declarations?.find(ts.isTypeAliasDeclaration);
    return decl ? literalOrder(decl.type, tc, depth + 1) : undefined;
  }
  if (ts.isIndexedAccessTypeNode(node) && ts.isTypeQueryNode(node.objectType)) {
    let sym = tc.getSymbolAtLocation(node.objectType.exprName);
    if (sym && sym.flags & ts.SymbolFlags.Alias) sym = tc.getAliasedSymbol(sym);
    const decl = sym?.valueDeclaration;
    let init = decl && ts.isVariableDeclaration(decl) ? decl.initializer : undefined;
    while (
      init &&
      (ts.isAsExpression(init) ||
        ts.isSatisfiesExpression(init) ||
        ts.isParenthesizedExpression(init))
    )
      init = init.expression;
    if (!init || !ts.isArrayLiteralExpression(init)) return undefined;
    const items = init.elements.flatMap((e) => (ts.isStringLiteral(e) ? [e.text] : []));
    return items.length === init.elements.length ? items : undefined;
  }
  return undefined;
}

/** `values` in source order: by the declared union when it can be read, else by the cva axis the prop carries, else as the
 *  checker gave them. A value the order does not list keeps its place after the listed ones. */
function inSourceOrder(
  values: string[],
  declared: string[] | undefined,
  axis: string[] | undefined,
): string[] {
  const order = declared && values.every((v) => declared.includes(v)) ? declared : axis;
  return order ? [...values].toSorted((a, b) => rank(order, a) - rank(order, b)) : values;
}

/** What the checker reads from one component export: its props, the cva axes it applies itself, and its TSDoc. */
type ExportApi = { props: RawProp[]; axes: Map<string, Axis>; doc: string };

/** Props of every PascalCase export of each component, read with the TypeScript checker from the first parameter of the
 *  export's call signature. */
function readExportProps(program: ts.Program, ids: string[]): Map<string, Map<string, ExportApi>> {
  const tc = program.getTypeChecker();
  // Aliases such as ReactNode print by name; the full text is kept (no truncation).
  const text = (t: ts.Type) =>
    tc.typeToString(
      t,
      undefined,
      ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
    );
  const out = new Map<string, Map<string, ExportApi>>();
  for (const id of ids) {
    const sf = program.getSourceFile(join(componentsDir, id, 'index.ts'));
    const mod = sf && tc.getSymbolAtLocation(sf);
    if (!mod) continue;
    const byExport = new Map<string, ExportApi>();
    for (const exp of tc.getExportsOfModule(mod)) {
      if (!/^[A-Z]/.test(exp.name)) continue;
      const sym = exp.flags & ts.SymbolFlags.Alias ? tc.getAliasedSymbol(exp) : exp;
      const decl = sym.valueDeclaration;
      if (!decl) continue;
      const param = tc.getTypeOfSymbolAtLocation(sym, decl).getCallSignatures()[0]?.parameters[0];
      if (!param) continue;
      const defaults = destructuringDefaults(decl, tc);
      const declAxes = axesOfExport(decl, tc);
      const props: RawProp[] = [];
      for (const p of tc.getTypeOfSymbolAtLocation(param, decl).getProperties()) {
        const declared = tc.getTypeOfSymbolAtLocation(p, decl);
        const type = tc.getNonNullableType(declared);
        const members = type.isUnion() ? type.types : [type];
        const strings = members.flatMap((m) => (m.isStringLiteral() ? [m.value] : []));
        const signature = type.getCallSignatures()[0];
        const firstParam = signature?.parameters[0];
        const def = defaults.get(p.name);
        const html = (p.declarations ?? []).every((d) =>
          d.getSourceFile().fileName.includes('@types/react'),
        );
        props.push({
          name: p.name,
          // A prop the component declares keeps the type as written (ReactNode, not its expansion); HTML props use the checker.
          // An alias keeps its name here: removing null and undefined from the alias would expand it into its members.
          type:
            (html ? undefined : declaredTypeText(p)) ??
            (declared.aliasSymbol ? text(declared).replace(/\s*\|\s*undefined$/, '') : text(type)),
          required: !(p.flags & ts.SymbolFlags.Optional),
          doc: ts.displayPartsToString(p.getDocumentationComment(tc)).trim(),
          deprecated: p.getJsDocTags(tc).some((tag) => tag.name === 'deprecated'),
          html,
          ...(strings.length === members.length
            ? {
                values: inSourceOrder(
                  strings,
                  literalOrder(typeNodeOf(p), tc),
                  declAxes.get(p.name)?.values,
                ),
              }
            : {}),
          ...(signature
            ? { payload: firstParam ? text(tc.getTypeOfSymbolAtLocation(firstParam, decl)) : '' }
            : {}),
          ...(def !== undefined ? { defaultValue: def } : {}),
        });
      }
      byExport.set(exp.name, {
        props: props.toSorted((a, b) => a.name.localeCompare(b.name)),
        axes: declAxes,
        doc: ts.displayPartsToString(sym.getDocumentationComment(tc)).trim(),
      });
    }
    out.set(id, byExport);
  }
  return out;
}

// ---- variants (cva) ----

type Axis = { values: string[]; default?: Literal };

const keyOf = (name: ts.PropertyName): string | undefined =>
  ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNumericLiteral(name)
    ? name.text
    : undefined;

/** The expression assigned to `key` in `obj`, if any. */
function propertyOf(obj: ts.ObjectLiteralExpression, key: string): ts.Expression | undefined {
  for (const p of obj.properties) {
    if (ts.isPropertyAssignment(p) && keyOf(p.name) === key) return p.initializer;
  }
  return undefined;
}

/** The object literal an expression stands for: the literal itself, or the initializer of the constant it names, followed
 *  through imports with the checker (`variants: { radius: radius2Class }`). */
function objectLiteralOf(
  e: ts.Expression | undefined,
  tc: ts.TypeChecker,
  depth = 0,
): ts.ObjectLiteralExpression | undefined {
  if (!e || depth > 8) return undefined;
  if (ts.isObjectLiteralExpression(e)) return e;
  if (ts.isParenthesizedExpression(e) || ts.isAsExpression(e) || ts.isSatisfiesExpression(e))
    return objectLiteralOf(e.expression, tc, depth + 1);
  if (ts.isIdentifier(e)) {
    let sym = tc.getSymbolAtLocation(e);
    if (sym && sym.flags & ts.SymbolFlags.Alias) sym = tc.getAliasedSymbol(sym);
    const decl = sym?.valueDeclaration;
    if (decl && ts.isVariableDeclaration(decl))
      return objectLiteralOf(decl.initializer, tc, depth + 1);
  }
  return undefined;
}

/** The keys of an object literal, in source order. */
const keysOf = (obj: ts.ObjectLiteralExpression): string[] =>
  obj.properties.flatMap((p) => {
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
 *  `defaultVariants` value declared for the axis, and stays unset when no config declares one. */
function mergeCva(
  config: ts.ObjectLiteralExpression,
  axes: Map<string, Axis>,
  tc: ts.TypeChecker,
): void {
  const variants = objectLiteralOf(propertyOf(config, 'variants'), tc);
  if (!variants) return;
  const defaults = objectLiteralOf(propertyOf(config, 'defaultVariants'), tc);
  const declared = new Map<string, Literal>();
  for (const [name, e] of defaults ? assignments(defaults) : []) {
    const value = literalOf(e, tc);
    if (value !== undefined) declared.set(name, value);
  }
  for (const [name, expr] of assignments(variants)) {
    // An axis whose options are not a literal or a constant that names one keeps no values (it is left out of the output).
    const options = objectLiteralOf(expr, tc);
    const values = options ? keysOf(options) : [];
    // The default is the one of the first config that has the axis: a later config that declares one does not give it.
    const declaredDefault = declared.get(name);
    const axis: Axis = axes.get(name) ?? {
      values: [],
      ...(declaredDefault === undefined ? {} : { default: declaredDefault }),
    };
    axes.set(name, {
      ...axis,
      values: [...axis.values, ...values.filter((v) => !axis.values.includes(v))],
    });
  }
}

/** The name the function binds its rest props to, `({ a, ...props })`. */
function restNameOf(fn: ts.FunctionLikeDeclaration): string | undefined {
  const param = fn.parameters[0];
  if (!param) return undefined;
  if (ts.isIdentifier(param.name)) return param.name.text;
  if (!ts.isObjectBindingPattern(param.name)) return undefined;
  const el = param.name.elements.find((e) => e.dotDotDotToken);
  return el && ts.isIdentifier(el.name) ? el.name.text : undefined;
}

/** The cva configs a component export applies itself: the cva functions its body calls (`buttonVariants({ size })`) that are
 *  declared in the folder of the calling function, plus those of a component it hands its rest props to (a wrapper such as
 *  Sheet over DialogSurface). The cva of a nested part or icon it merely renders belongs to that export, and a cva imported
 *  from another component belongs to that component. Per folder, the `<folder>Variants` config comes first. */
function ownCvaConfigs(decl: ts.Node, tc: ts.TypeChecker, depth = 0): ts.ObjectLiteralExpression[] {
  const fn = functionOf(decl);
  if (!fn?.body) return [];
  const folder = dirname(fn.getSourceFile().fileName);
  const primary = `${pascal(basename(folder)).replace(/^./, (c) => c.toLowerCase())}Variants`;
  const rest = restNameOf(fn);
  const found: { name: string; config: ts.ObjectLiteralExpression }[] = [];
  const inherited: ts.ObjectLiteralExpression[] = [];
  const resolve = (id: ts.Identifier): ts.Declaration | undefined => {
    let sym = tc.getSymbolAtLocation(id);
    if (sym && sym.flags & ts.SymbolFlags.Alias) sym = tc.getAliasedSymbol(sym);
    return sym?.valueDeclaration;
  };
  const visit = (n: ts.Node): void => {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression)) {
      const d = resolve(n.expression);
      const init = d && ts.isVariableDeclaration(d) ? d.initializer : undefined;
      if (
        d &&
        ts.isVariableDeclaration(d) &&
        ts.isIdentifier(d.name) &&
        init &&
        ts.isCallExpression(init) &&
        ts.isIdentifier(init.expression) &&
        init.expression.text === 'cva' &&
        dirname(d.getSourceFile().fileName) === folder
      ) {
        const config = objectLiteralOf(init.arguments[1], tc);
        if (config && !found.some((f) => f.config === config))
          found.push({ name: d.name.text, config });
      }
    }
    if (
      depth < 3 &&
      rest !== undefined &&
      (ts.isJsxSelfClosingElement(n) || ts.isJsxOpeningElement(n)) &&
      ts.isIdentifier(n.tagName) &&
      n.attributes.properties.some(
        (a) =>
          ts.isJsxSpreadAttribute(a) && ts.isIdentifier(a.expression) && a.expression.text === rest,
      )
    ) {
      const inner = resolve(n.tagName);
      if (inner && inner !== decl) inherited.push(...ownCvaConfigs(inner, tc, depth + 1));
    }
    ts.forEachChild(n, visit);
  };
  visit(fn.body);
  const own = found
    .toSorted((a, b) => Number(b.name === primary) - Number(a.name === primary))
    .map((f) => f.config);
  return [...own, ...inherited.filter((c) => !own.includes(c))];
}

/** The cva axes of one export's own configs. */
function axesOfExport(decl: ts.Node, tc: ts.TypeChecker): Map<string, Axis> {
  const axes = new Map<string, Axis>();
  for (const config of ownCvaConfigs(decl, tc)) mergeCva(config, axes, tc);
  return axes;
}

/** Every cva axis of a component's files, read from the checker program so that shared option maps resolve. Used to check
 *  that an entry note names an axis the code has. `shared` holds, per axis, the one default that every config of the folder
 *  declaring a default for it agrees on (an axis with two different defaults has none). */
function cvaAxes(
  program: ts.Program,
  files: string[],
): { axes: Map<string, Axis>; shared: Map<string, Literal> } {
  const tc = program.getTypeChecker();
  const axes = new Map<string, Axis>();
  const declaredBy = new Map<string, Literal[]>();
  for (const file of files) {
    const sf = program.getSourceFile(file);
    if (!sf) continue;
    const visit = (n: ts.Node): void => {
      if (ts.isCallExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === 'cva') {
        const config = objectLiteralOf(n.arguments[1], tc);
        if (config) {
          mergeCva(config, axes, tc);
          const own = new Map<string, Axis>();
          mergeCva(config, own, tc);
          for (const [name, a] of own)
            if (a.default !== undefined)
              declaredBy.set(name, [...(declaredBy.get(name) ?? []), a.default]);
        }
      }
      ts.forEachChild(n, visit);
    };
    visit(sf);
  }
  const shared = new Map<string, Literal>();
  for (const [name, defaults] of declaredBy) {
    const first = defaults[0];
    if (first !== undefined && defaults.every((d) => JSON.stringify(d) === JSON.stringify(first)))
      shared.set(name, first);
  }
  return { axes, shared };
}

// ---- slots and imports (JSX and import declarations) ----

/** The slot name of a data-slot value: 'root' for the component's own id, the value without the `<id>-` prefix, else the
 *  value itself. */
const slotName = (id: string, dataSlot: string) =>
  dataSlot === id
    ? 'root'
    : dataSlot.startsWith(`${id}-`)
      ? dataSlot.slice(id.length + 1)
      : dataSlot;

/** The literal data-slot of a JSX element, when it has one. */
function dataSlotOf(n: ts.JsxOpeningLikeElement): string | undefined {
  for (const attr of n.attributes.properties) {
    if (
      ts.isJsxAttribute(attr) &&
      ts.isIdentifier(attr.name) &&
      attr.name.text === 'data-slot' &&
      attr.initializer &&
      ts.isStringLiteral(attr.initializer)
    ) {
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
  return (
    ts.isCallExpression(call) &&
    ts.isPropertyAccessExpression(call.expression) &&
    call.expression.name.text === 'map' &&
    call.arguments.includes(fn)
  );
};

/** True when the node sits inside a `&&`, a `?:` conditional or a `.map` callback of its file. */
function isOptional(node: ts.Node): boolean {
  for (let cur: ts.Node | undefined = node.parent; cur; cur = cur.parent) {
    if (ts.isConditionalExpression(cur)) return true;
    if (
      ts.isBinaryExpression(cur) &&
      cur.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken
    )
      return true;
    if ((ts.isArrowFunction(cur) || ts.isFunctionExpression(cur)) && isMapCallback(cur))
      return true;
  }
  return false;
}

/** The first lowercase string literal in an expression (the tag a `const Comp = asChild ? Slot : 'button'` renders). */
function firstTagLiteral(e: ts.Node): string | undefined {
  if (ts.isStringLiteral(e) && /^[a-z][a-z0-9-]*$/.test(e.text)) return e.text;
  let found: string | undefined;
  ts.forEachChild(e, (child) => {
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
    if (
      ts.isVariableDeclaration(n) &&
      ts.isIdentifier(n.name) &&
      n.name.text === tag.text &&
      n.initializer
    )
      found = firstTagLiteral(n.initializer);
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
  (/^\.\.\/([a-z0-9-]+)(?:\/|$)/.exec(specifier) ??
    /^(?:\.\.\/)+components\/([a-z0-9-]+)(?:\/|$)/.exec(specifier))?.[1];

/** Sibling component folders that a component's files import or re-export from, in name order. */
function usesOf(id: string, files: string[], known: Set<string>): string[] {
  const out = new Set<string>();
  for (const file of files) {
    for (const st of sourceFile(file).statements) {
      const spec =
        ts.isImportDeclaration(st) || ts.isExportDeclaration(st) ? st.moduleSpecifier : undefined;
      if (!spec || !ts.isStringLiteral(spec)) continue;
      const dep = siblingOf(spec.text);
      if (dep && dep !== id && known.has(dep)) out.add(dep);
    }
  }
  return [...out].toSorted();
}

// ---- derivation ----

const pascal = (s: string) =>
  s
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('');
const recordOf = <T>(entries: [string, T][]): Record<string, T> => Object.fromEntries(entries);
const noteOf = (notes: Record<string, string>, key: string) =>
  Object.hasOwn(notes, key) ? notes[key] : undefined;

/** Compound part exports matched to slots by name (Name + PascalCase(slot)). A part's parent is the export of the nearest
 *  ancestor slot that has one, or the main export. Exports that match no slot are listed without a slot or parent. */
/** For each part export, the export it is most often nested directly inside (nearest enclosing JSX element that is an
 *  export of the same component), counted over every .tsx file of the folder, fixtures included. */
function nestingParents(id: string, exports: string[]): Map<string, string> {
  const dir = join(componentsDir, id);
  const counts = new Map<string, Map<string, number>>();
  const known = new Set(exports);
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.tsx'))) {
    const sf = sourceFile(join(dir, f));
    const visit = (n: ts.Node, ancestor: string | undefined) => {
      const tag = jsxTagName(n);
      let next = ancestor;
      if (tag !== undefined && known.has(tag)) {
        if (ancestor !== undefined && ancestor !== tag) {
          const m = counts.get(tag) ?? new Map<string, number>();
          m.set(ancestor, (m.get(ancestor) ?? 0) + 1);
          counts.set(tag, m);
        }
        next = tag;
      }
      ts.forEachChild(n, (c) => visit(c, next));
    };
    visit(sf, undefined);
  }
  const out = new Map<string, string>();
  for (const [tag, m] of counts) {
    const best = [...m].toSorted((a, b) => b[1] - a[1])[0];
    if (best !== undefined) out.set(tag, best[0]);
  }
  return out;
}

/** A part's description: the first paragraph of the TSDoc above its export, on one line. */
const partDescription = (doc: string | undefined): string =>
  (doc ?? '')
    .split(/\n\s*\n/)[0]
    ?.replace(/\s+/g, ' ')
    .trim() ?? '';

function deriveParts(
  name: string,
  slots: CatalogSlot[],
  exports: string[],
  nesting: Map<string, string>,
  docs: Map<string, string | undefined>,
): CatalogPart[] {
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
      parts.push({
        name: exp,
        slot: s.slot,
        el: s.el,
        ...(parent !== undefined ? { parent } : {}),
        required: !s.optional,
        description: partDescription(docs.get(exp)),
      });
    } else {
      const parent = nesting.get(exp);
      parts.push({
        name: exp,
        slot: '',
        el: '',
        ...(parent !== undefined ? { parent } : {}),
        required: false,
        description: partDescription(docs.get(exp)),
      });
    }
  }
  return parts;
}

/** A catalog prop from a checker prop: the entry note is the description when there is one, else the TSDoc. */
function propEntry(
  p: RawProp,
  note: string | undefined,
  axisDefault: (name: string) => Literal | undefined,
): [string, CatalogProp] {
  const def = p.defaultValue !== undefined ? p.defaultValue : axisDefault(p.name);
  const deprecated = p.deprecated || /^deprecated/i.test(note ?? '');
  return [
    p.name,
    {
      type: p.values ? p.values.map((v) => `'${v}'`).join(' | ') : p.type,
      ...(def !== undefined ? { default: def } : {}),
      required: p.required,
      description: note ?? p.doc,
      ...(p.values ? { values: p.values } : {}),
      ...(deprecated ? { deprecated: true } : {}),
    },
  ];
}

/** Drift: every note must name a prop, event or variant axis the code has. */
function checkNotes(
  id: string,
  entry: CatalogEntry,
  api: Map<string, ExportApi>,
  axes: Map<string, Axis>,
): void {
  const all = [...api.values()].flatMap((a) => a.props);
  for (const name of Object.keys(entry.props)) {
    const known = all.some((p) => p.name === name) || (name === 'size' && axes.has('size'));
    if (!known)
      problems.invalid.push(`entry ${id}: note for prop "${name}" has no such prop in the code`);
  }
  for (const name of Object.keys(entry.events)) {
    if (!all.some((p) => p.name === name && p.payload !== undefined))
      problems.invalid.push(`entry ${id}: note for event "${name}" has no such event in the code`);
  }
  for (const name of Object.keys(entry.parts)) {
    if (!api.has(name) || name === pascal(id))
      problems.invalid.push(
        `entry ${id}: note for part "${name}" has no such part export in the code`,
      );
  }
  for (const name of Object.keys(entry.variants)) {
    if (!axes.has(name))
      problems.invalid.push(
        `entry ${id}: note for variant "${name}" has no such variant in the code`,
      );
  }
}

function deriveComponent(
  id: string,
  entry: CatalogEntry,
  api: Map<string, ExportApi>,
  known: Set<string>,
  principles: PrinciplesFile,
  program: ts.Program,
): CatalogComponent {
  const name = pascal(id);
  const exports = valueExports(join(componentsDir, id, 'index.ts'));
  if (!exports.includes(name))
    problems.invalid.push(`entry ${id}: index.ts does not export ${name}`);
  const files = sourceFilesOf(id);
  const { axes: allAxes, shared: sharedDefaults } = cvaAxes(program, files);
  checkNotes(id, entry, api, allAxes);
  const slots = slotsOf(id, files);
  const parts = deriveParts(
    name,
    slots,
    exports,
    nestingParents(id, exports),
    new Map(
      [...api].map(([exp, a]): [string, string | undefined] => [
        exp,
        noteOf(entry.parts, exp) ?? a.doc,
      ]),
    ),
  );

  // Events: the on* functions that are custom props, and the HTML handlers the entry documents. Parts first, the main
  // export last so that it wins.
  const eventNote = (p: RawProp) => noteOf(entry.events, p.name);
  const events: Record<string, { payload: string; when: string; owner: string }> = {};
  for (const [exp, { props: raw }] of [...api.entries()].toSorted(
    ([a], [b]) => Number(a === name) - Number(b === name),
  )) {
    for (const p of raw) {
      if (!isEvent(p) || (p.html && eventNote(p) === undefined)) continue;
      // The main export wins; among parts the first export that declares the event owns it.
      const taken = events[p.name];
      if (taken && exp !== name && taken.owner !== 'root') continue;
      events[p.name] = {
        payload: p.payload ?? '',
        when: eventNote(p) ?? '',
        owner: exp === name ? 'root' : taken && taken.owner !== 'root' ? taken.owner : exp,
      };
    }
  }

  // Props of the main export: the custom props, plus the HTML props the entry documents; events are not props.
  const mainApi = api.get(name);
  const main = mainApi?.props ?? [];
  const axes = mainApi?.axes ?? new Map<string, Axis>();
  const rootDefault = (axis: string): Literal | undefined =>
    axes.has(axis) ? axes.get(axis)?.default : sharedDefaults.get(axis);
  const props = recordOf(
    main
      .filter((p) => !isEvent(p) && (!p.html || noteOf(entry.props, p.name) !== undefined))
      .map((p) => propEntry(p, noteOf(entry.props, p.name), rootDefault)),
  );
  // Every export's custom props (events included), as the code declares them.
  const exportProps = recordOf(
    [...api].map(([exp, a]): [string, Record<string, CatalogProp>] => [
      exp,
      recordOf(
        a.props
          .filter((p) => !p.html)
          .map((p) =>
            propEntry(p, noteOf(entry.props, p.name), (axis) => a.axes.get(axis)?.default),
          ),
      ),
    ]),
  );

  // A variant is an axis the main export accepts as a prop. Its values are the prop's literal union (else the cva keys), its
  // default is the component's own destructuring default, else what the cva it applies itself declares (a cva that declares
  // none leaves it unset). A component that applies no cva with the axis (a context hands the prop on to its parts) takes the
  // default its folder's configs all agree on; a split decision (badge radius: full, and sm on the token form) leaves it unset.
  const stringDefault = (axis: string): string | undefined => {
    const own = main.find((p) => p.name === axis)?.defaultValue;
    const d = own !== undefined ? own : rootDefault(axis);
    return typeof d === 'string' || typeof d === 'number' || typeof d === 'boolean'
      ? String(d)
      : undefined;
  };
  const axisOf = (axis: string): { values: string[]; default?: string } | undefined => {
    const prop = main.find((p) => p.name === axis && !p.html);
    const values = prop?.values ?? (axes.get(axis) ?? allAxes.get(axis))?.values ?? [];
    if (!prop || values.length === 0) return undefined;
    const d = stringDefault(axis);
    return { values, ...(d !== undefined ? { default: d } : {}) };
  };
  const variants = recordOf(
    [...new Set([...axes.keys(), ...allAxes.keys()])]
      .filter((axis) => axis !== 'size')
      .flatMap((axis): [string, CatalogComponent['variants'][string]][] => {
        const a = axisOf(axis);
        const note = noteOf(entry.variants, axis);
        return a
          ? [[axis, { ...a, ...(note !== undefined ? { description: note } : {}), owner: 'root' }]]
          : [];
      }),
  );
  // An axis only a part applies (its own cva and a literal-union prop): listed with that part as owner. A name the root
  // already has stays the root's.
  for (const [exp, a] of api) {
    if (exp === name) continue;
    for (const [axis, spec] of a.axes) {
      if (axis === 'size' || Object.hasOwn(variants, axis)) continue;
      const prop = a.props.find((p) => p.name === axis && !p.html);
      if (!prop?.values?.length) continue;
      const d = prop.defaultValue !== undefined ? prop.defaultValue : spec.default;
      const note = noteOf(entry.variants, axis);
      variants[axis] = {
        values: prop.values,
        ...(typeof d === 'string' || typeof d === 'number' || typeof d === 'boolean'
          ? { default: String(d) }
          : {}),
        ...(note !== undefined ? { description: note } : {}),
        owner: exp,
      };
    }
  }
  const size = [...axes.keys(), ...allAxes.keys()].includes('size') ? axisOf('size') : undefined;
  const el = slots.find((s) => s.slot === 'root')?.el ?? slots[0]?.el ?? 'any';
  const importNames = [name, ...parts.map((p) => p.name)];
  const code = fixtureExamples(join(componentsDir, id, `${id}.fixture.tsx`));
  const examples = [...code].map(([key, candidates]) => {
    const src = candidates.find((c) => c.split('\n').length < EXAMPLE_MAX_LINES);
    const title = key.replace(/[-_]+/g, ' ');
    const example: { id: string; title: string; code?: string } = {
      id: key,
      title: title.charAt(0).toUpperCase() + title.slice(1),
    };
    if (src) example.code = src;
    return example;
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
    import: `import { ${importNames.join(', ')} } from '@caustic-ui/react';`,
    exports,
    el,
    props,
    exportProps,
    variants,
    ...(size ? { sizes: size } : {}),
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
  const ns = (prefix: string) =>
    [
      ...theme.matchAll(new RegExp(`^\\s*--${prefix}-([a-z0-9][a-z0-9-]*?)(?:--[a-z-]+)?:`, 'gm')),
    ].map((m) => m[1] ?? '');
  const utilities = [...css.matchAll(/^@utility ([a-z][a-z0-9-]*(?:-\*)?) \{/gm)].map(
    (m) => m[1] ?? '',
  );
  return {
    color: uniq(ns('color')),
    size: uniq(ns('spacing')),
    spacing: [...allow.spacingSteps].toSorted(byNumber).map(String),
    radius: uniq(ns('radius')),
    shadow: uniq(ns('shadow')),
    text: uniq(ns('text')),
    font: uniq([...ns('font'), ...allow.fontWeights]),
    motion: uniq([
      ...allow.durationNames.map((n) => `duration-${n}`),
      ...ns('ease').map((n) => `ease-${n}`),
      ...ns('animate').map((n) => `animate-${n}`),
    ]),
    material: uniq(utilities),
  };
}

// ---- semantic tokens ----

const Resolved = z.object({ hex: z.string(), alpha: z.number() });
const TokensSource = z.object({
  meta: z.object({ name: z.string(), version: z.string() }),
  font: z.record(z.string(), z.string()),
  type: z.record(z.string(), z.tuple([z.string(), z.number(), z.number(), z.number(), z.number()])),
  radius: z.record(z.string(), z.number()),
  spaceCanonical: z.array(z.number()).optional(),
  spaceSemantic: z.record(z.string(), z.number()),
  size: z.object({
    control: z.record(z.string(), z.number()),
    field: z.record(z.string(), z.number()).optional(),
    'field-compact': z.record(z.string(), z.number()).optional(),
    row: z.record(z.string(), z.number()).optional(),
    'row-compact': z.record(z.string(), z.number()).optional(),
    icon: z.record(z.string(), z.number()),
  }),
  tracking: z.record(z.string(), z.number()).optional(),
  measure: z.record(z.string(), z.string()).optional(),
  elevation: z.object({
    light: z.record(z.string(), z.string()),
    dark: z.record(z.string(), z.string()),
  }),
  motion: z.object({
    duration: z.record(z.string(), z.number()),
    easing: z.record(z.string(), z.string()),
    scale: z.record(z.string(), z.number()),
    shift: z.object({ enter: z.number() }),
    stagger: z.object({ step: z.number(), max: z.number() }),
  }),
  z: z.record(z.string(), z.number()),
  contrastRules: z.array(z.tuple([z.string(), z.string(), z.number()]).rest(z.unknown())),
  resolved: z.object({
    light: z.record(z.string(), Resolved),
    dark: z.record(z.string(), Resolved),
  }),
  semanticUse: z.record(z.string(), z.string()),
  semanticGroups: z.record(z.string(), z.string()),
  semanticGroupOf: z.record(z.string(), z.string()),
});
type TokensSource = z.infer<typeof TokensSource>;

async function loadTokensSource(): Promise<TokensSource> {
  const mod: unknown = await import(pathToFileURL(join(tokensDist, 'tokens.mjs')).href);
  const def = typeof mod === 'object' && mod !== null && 'default' in mod ? mod.default : undefined;
  return TokensSource.parse(def);
}

const css = (v: { hex: string; alpha: number }) =>
  v.alpha < 1
    ? `${v.hex}${Math.round(v.alpha * 255)
        .toString(16)
        .padStart(2, '0')}`
    : v.hex;

function deriveSemantic(src: TokensSource): CatalogSemantic {
  const tokens: CatalogSemantic['tokens'] = {};
  for (const name of Object.keys(src.resolved.light)) {
    const light = src.resolved.light[name];
    const dark = src.resolved.dark[name];
    const use = src.semanticUse[name];
    const group = src.semanticGroupOf[name];
    if (!light || !dark || !use || !group) {
      problems.invalid.push(
        `semantic token ${name}: missing a value, a group or a usage note (run pnpm tokens)`,
      );
      continue;
    }
    tokens[name] = {
      group,
      use,
      light: { ...light, css: css(light) },
      dark: { ...dark, css: css(dark) },
    };
  }
  return { name: src.meta.name, version: src.meta.version, groups: src.semanticGroups, tokens };
}

// ---- assembly ----

async function build() {
  problems.invalid.push(...wordingSelfCheck());
  const entries = await loadAuthored<CatalogEntry>(join(here, 'entries'), CatalogEntry, 'entry');
  const recipes = await loadAuthored<Recipe>(join(here, 'recipes'), Recipe, 'recipe');
  // A component folder is known when it has an index.ts or an entry.
  const known = new Set(folders.filter((id) => hasIndex(id) || entries.has(id)));

  for (const id of folders) if (hasIndex(id) && !entries.has(id)) problems.missing.push(id);
  for (const id of entries.keys()) {
    if (!folders.includes(id)) problems.orphan.push(id);
    else if (!hasIndex(id)) problems.invalid.push(`entry ${id}: component folder has no index.ts`);
  }
  for (const [id, e] of entries) {
    const bad = [...e.pairs, ...e.consider.map((c) => c.id)].filter((ref) => !known.has(ref));
    if (bad.length) problems.invalid.push(`entry ${id}: unknown component ids ${bad.join(', ')}`);
    if (e.consider.some((c) => c.id === id) || e.pairs.includes(id))
      problems.invalid.push(`entry ${id}: refers to itself`);
  }
  for (const [id, r] of recipes) {
    const bad = r.regions.flatMap((g) => g.suggested).filter((ref) => !known.has(ref));
    if (bad.length) problems.invalid.push(`recipe ${id}: unknown component ids ${bad.join(', ')}`);
    if (r.reference && !existsSync(join(root, r.reference)))
      problems.invalid.push(`recipe ${id}: reference ${r.reference} does not exist`);
  }

  problems.invalid.push(
    ...wordingProblems('roles', roles),
    ...wordingProblems('placements', placements),
  );
  const principles = PrinciplesFile.parse(readJsonFile(principlesFile));
  const tokensSource = await loadTokensSource();
  const extracted = extractGuide(readFileSync(principlesDoc, 'utf8'));
  problems.invalid.push(...extracted.problems);
  const guide = extracted.guide;
  const ids = [...entries.keys()].filter((id) => folders.includes(id) && hasIndex(id)).toSorted();
  const program = makeProgram(
    ids
      .flatMap((id) => [join(componentsDir, id, 'index.ts'), ...sourceFilesOf(id)])
      .filter(existsSync),
  );
  const apis = readExportProps(program, ids);
  const components: Record<string, CatalogComponent> = {};
  for (const id of ids) {
    const entry = entries.get(id);
    if (entry)
      components[id] = deriveComponent(
        id,
        entry,
        apis.get(id) ?? new Map<string, ExportApi>(),
        known,
        principles,
        program,
      );
  }
  // Descriptions taken from TSDoc reach catalog.json as well, so the same rules check every generated string of a component.
  for (const c of Object.values(components)) {
    problems.invalid.push(
      ...wordingProblems(`component ${c.id}`, {
        props: c.props,
        exportProps: c.exportProps,
        events: c.events,
        parts: c.parts,
        slots: c.slots,
        variants: c.variants,
      }),
    );
  }
  for (const c of Object.values(components))
    for (const dep of c.uses) components[dep]?.usedBy.push(c.id);
  for (const c of Object.values(components)) c.usedBy = c.usedBy.toSorted();

  const roleIndex: Catalog['roles'] = {};
  for (const [role, description] of Object.entries(roles)) {
    roleIndex[role] = {
      description,
      components: Object.values(components)
        .filter((c) => c.roles.some((r) => r === role))
        .map((c) => c.id),
    };
  }
  const placementIndex: Catalog['placements'] = {};
  for (const [p, description] of Object.entries(placements)) {
    placementIndex[p] = {
      description,
      components: Object.values(components)
        .filter((c) => c.placement.some((x) => x === p))
        .map((c) => c.id),
    };
  }

  const pkg = Version.parse(readJsonFile(join(pkgDir, 'package.json')));
  const reactPkg = Version.parse(readJsonFile(join(root, 'packages/react/package.json')));
  const tokensPkg = Version.parse(readJsonFile(join(root, 'packages/tokens/package.json')));
  const catalog: Catalog = {
    version: pkg.version,
    generatedFrom: `@caustic-ui/react ${reactPkg.version}, @caustic-ui/tokens ${tokensPkg.version}`,
    roles: roleIndex,
    placements: placementIndex,
    components,
    // `reference` is a repo-internal path: validated above, never shipped.
    recipes: Object.fromEntries(
      [...recipes]
        .toSorted(([a], [b]) => a.localeCompare(b))
        .map(([id, { reference: _reference, ...r }]): [string, Omit<Recipe, 'reference'>] => [
          id,
          r,
        ]),
    ),
    tokens: deriveTokens(),
    semantic: deriveSemantic(tokensSource),
    guide,
  };
  problems.invalid.push(
    ...wordingProblems('guide', guide),
    ...wordingProblems(
      'semantic',
      Object.fromEntries(Object.entries(catalog.semantic.tokens).map(([k, v]) => [k, v.use])),
    ),
  );
  const parsedGrammar = DesignGrammar.safeParse(designGrammar);
  if (!parsedGrammar.success) {
    problems.invalid.push(
      `grammar: ${parsedGrammar.error.issues.map((issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`).join('; ')}`,
    );
  }
  const grammar = parsedGrammar.success ? parsedGrammar.data : designGrammar;
  const grammarMd = renderGrammarMarkdown(grammar);
  const files = markdownFiles(catalog);
  files.set('grammar.md', grammarMd);
  const llmsText = files.get('llms.txt');
  if (llmsText !== undefined) {
    files.set(
      'llms.txt',
      llmsText.replace(
        "- [DESIGN.md](DESIGN.md): the design language with token values, usage, do and don't.\n",
        "- [DESIGN.md](DESIGN.md): the design language with token values, usage, do and don't.\n- [Design grammar](grammar.md): boundary, spatial, sizing, typography, geometry and composition rules (also `grammar.json`).\n",
      ),
    );
  }
  const llmsFull = files.get('llms-full.txt');
  if (llmsFull !== undefined) {
    const sections = llmsFull.trimEnd().split('\n\n---\n\n');
    // Insert grammar.md right after indexTop (0), guide.md (1), and tokens.md (2).
    sections.splice(Math.min(3, sections.length), 0, grammarMd.trimEnd());
    files.set('llms-full.txt', `${sections.join('\n\n---\n\n')}\n`);
  }
  const design = designMd(catalog, tokensSource, grammar);
  problems.invalid.push(...design.problems);
  files.set('DESIGN.md', design.text);
  // The text the generators add (headers, guide, token tables, grammar, DESIGN.md prose) follows the same wording rules as the entries.
  problems.invalid.push(
    ...wordingProblems('grammar', grammar),
    ...wordingProblems(
      'markdown',
      Object.fromEntries(
        [...files].filter(([f]) => !f.startsWith('components/') && f !== 'llms-full.txt'),
      ),
    ),
  );
  return { catalog, grammar, files };
}

// ---- main ----

const { catalog, grammar, files } = await build();
const json = `${JSON.stringify(catalog, null, 2)}\n`;
const grammarJson = `${JSON.stringify(grammar, null, 2)}\n`;
const outputs = new Map<string, string>([
  ['catalog.json', json],
  ['grammar.json', grammarJson],
  ...files,
]);
const generatedDirs = ['components', 'roles', 'recipes'];
const onDisk = (dir: string): string[] =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith('.md'))
        .map((f) => `${relative(distDir, dir)}/${f}`)
    : [];
const leftover = generatedDirs
  .flatMap((d) => onDisk(join(distDir, d)))
  .filter((f) => !outputs.has(f));
const stale = [...outputs]
  .filter(
    ([f, text]) => !existsSync(join(distDir, f)) || readFileSync(join(distDir, f), 'utf8') !== text,
  )
  .map(([f]) => f);
// DESIGN.md is also kept at the repository root, where design tools and agents look for it.
const rootDesign = join(root, 'DESIGN.md');
const designText = outputs.get('DESIGN.md') ?? '';
const rootDesignStale = !existsSync(rootDesign) || readFileSync(rootDesign, 'utf8') !== designText;
const staleLabel = [
  ...stale.map((f) => rel(join(distDir, f))),
  ...(rootDesignStale ? [rel(rootDesign)] : []),
  ...leftover.map((f) => `${rel(join(distDir, f))} (no longer generated)`),
];

const report = (label: string, items: string[]) => {
  if (items.length)
    console.error(
      `${label} (${items.length}):\n${items
        .slice(0, 40)
        .map((i) => `  - ${i}`)
        .join('\n')}${items.length > 40 ? `\n  ... and ${items.length - 40} more` : ''}`,
    );
};
report('invalid', problems.invalid);
report(
  'component folders without an entry (add packages/catalog/src/entries/<id>.ts)',
  problems.missing,
);
report('entries without a component folder', problems.orphan);

const count = Object.keys(catalog.components).length;
if (checkMode) {
  report('stale (run pnpm catalog)', staleLabel);
  const failed =
    problems.invalid.length + problems.missing.length + problems.orphan.length + staleLabel.length >
    0;
  console.error(
    failed
      ? 'catalog:check failed'
      : `catalog:check ok (${count} components, ${outputs.size} generated files)`,
  );
  process.exit(failed ? 1 : 0);
}
for (const f of leftover) rmSync(join(distDir, f));
if (rootDesignStale) writeFileSync(rootDesign, designText);
for (const f of stale) {
  mkdirSync(dirname(join(distDir, f)), { recursive: true });
  writeFileSync(join(distDir, f), outputs.get(f) ?? '');
}
console.error(
  `catalog: ${count} components, ${Object.keys(catalog.recipes).length} recipes, ${outputs.size} files${stale.length || rootDesignStale ? `; wrote ${stale.length + (rootDesignStale ? 1 : 0)}` : '; up to date'}${leftover.length ? `; removed ${leftover.length}` : ''}`,
);
process.exit(problems.invalid.length + problems.orphan.length ? 1 : 0);
