// Catalog entry: the text an agent needs that the code cannot say (intent, routing, guidance, keyboard and accessibility
// notes, a note per prop, event and variant axis). Everything derivable (props and events from the TS types, variants,
// sizes and defaults from the cva config, slots from data-slot, examples from the fixture) is generated from the source by
// build.ts and never written here. A note whose prop, event or axis no longer exists in the code makes catalog:check fail.
// Wording: entries describe fit, not prohibition. `consider` points to a sibling that may fit a nearby need better;
// it never says "do not use", so applied design can still stretch a component past its first role.
import { z } from 'zod';
import { placementIds, roleIds } from './roles.ts';

export const categories = ['primitive', 'form', 'overlay', 'navigation', 'data', 'card', 'list', 'agent', 'canvas', 'inspector', 'structure'] as const;

const sentence = z.string().min(8).max(160);

export const CatalogEntry: z.ZodObject<{ id: z.ZodString; intent: z.ZodString; roles: z.ZodArray<z.ZodEnum<{ "action.primary": "action.primary"; "action.secondary": "action.secondary"; "action.icon": "action.icon"; "action.group": "action.group"; "choice.single": "choice.single"; "choice.multi": "choice.multi"; "choice.toggle": "choice.toggle"; "input.text": "input.text"; "input.number": "input.number"; "input.pick": "input.pick"; "input.date": "input.date"; "input.color": "input.color"; "input.file": "input.file"; "display.status": "display.status"; "display.identity": "display.identity"; "display.metric": "display.metric"; "display.data": "display.data"; "display.code": "display.code"; "display.token": "display.token"; "display.change": "display.change"; "feedback.inline": "feedback.inline"; "feedback.transient": "feedback.transient"; "feedback.progress": "feedback.progress"; "feedback.empty": "feedback.empty"; "feedback.findings": "feedback.findings"; "navigation.global": "navigation.global"; "navigation.local": "navigation.local"; "navigation.steps": "navigation.steps"; "overlay.modal": "overlay.modal"; "overlay.anchored": "overlay.anchored"; "overlay.hint": "overlay.hint"; "layout.container": "layout.container"; "layout.structure": "layout.structure"; "layout.form": "layout.form"; "collection.list": "collection.list"; "collection.tree": "collection.tree"; "property.editor": "property.editor"; "property.panel": "property.panel"; "agent.conversation": "agent.conversation"; "agent.plan": "agent.plan"; "agent.request": "agent.request"; "agent.suggestion": "agent.suggestion"; "agent.presence": "agent.presence"; "canvas.surface": "canvas.surface"; "canvas.annotation": "canvas.annotation"; "canvas.control": "canvas.control" }>>; alsoFits: z.ZodDefault<z.ZodArray<z.ZodEnum<{ "action.primary": "action.primary"; "action.secondary": "action.secondary"; "action.icon": "action.icon"; "action.group": "action.group"; "choice.single": "choice.single"; "choice.multi": "choice.multi"; "choice.toggle": "choice.toggle"; "input.text": "input.text"; "input.number": "input.number"; "input.pick": "input.pick"; "input.date": "input.date"; "input.color": "input.color"; "input.file": "input.file"; "display.status": "display.status"; "display.identity": "display.identity"; "display.metric": "display.metric"; "display.data": "display.data"; "display.code": "display.code"; "display.token": "display.token"; "display.change": "display.change"; "feedback.inline": "feedback.inline"; "feedback.transient": "feedback.transient"; "feedback.progress": "feedback.progress"; "feedback.empty": "feedback.empty"; "feedback.findings": "feedback.findings"; "navigation.global": "navigation.global"; "navigation.local": "navigation.local"; "navigation.steps": "navigation.steps"; "overlay.modal": "overlay.modal"; "overlay.anchored": "overlay.anchored"; "overlay.hint": "overlay.hint"; "layout.container": "layout.container"; "layout.structure": "layout.structure"; "layout.form": "layout.form"; "collection.list": "collection.list"; "collection.tree": "collection.tree"; "property.editor": "property.editor"; "property.panel": "property.panel"; "agent.conversation": "agent.conversation"; "agent.plan": "agent.plan"; "agent.request": "agent.request"; "agent.suggestion": "agent.suggestion"; "agent.presence": "agent.presence"; "canvas.surface": "canvas.surface"; "canvas.annotation": "canvas.annotation"; "canvas.control": "canvas.control" }>>>; placement: z.ZodArray<z.ZodEnum<{ titlebar: "titlebar"; start: "start"; stage: "stage"; end: "end"; overlay: "overlay"; canvas: "canvas"; toolbar: "toolbar"; inspector: "inspector"; transcript: "transcript"; form: "form"; card: "card"; page: "page"; inline: "inline" }>>; keywords: z.ZodDefault<z.ZodArray<z.ZodString>>; pairs: z.ZodDefault<z.ZodArray<z.ZodString>>; consider: z.ZodDefault<z.ZodArray<z.ZodObject<{ id: z.ZodString; when: z.ZodString }, z.core.$strip>>>; guidance: z.ZodDefault<z.ZodArray<z.ZodString>>; detail: z.ZodOptional<z.ZodString>; category: z.ZodEnum<{ overlay: "overlay"; canvas: "canvas"; inspector: "inspector"; form: "form"; card: "card"; primitive: "primitive"; navigation: "navigation"; data: "data"; list: "list"; agent: "agent"; structure: "structure" }>; keyboard: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodString>>; pointer: z.ZodDefault<z.ZodArray<z.ZodString>>; a11y: z.ZodDefault<z.ZodObject<{ labelRequired: z.ZodDefault<z.ZodBoolean>; notes: z.ZodDefault<z.ZodArray<z.ZodString>> }, z.core.$strip>>; parts: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodString>>; props: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodString>>; events: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodString>>; variants: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodString>> }, z.core.$strip> = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  intent: sentence.describe('one consumer-facing sentence: what it is for'),
  roles: z.array(z.enum(roleIds)).min(1).max(2).describe('primary roles, strongest first'),
  alsoFits: z.array(z.enum(roleIds)).max(4).default([]).describe('roles it can also serve in applied design'),
  placement: z.array(z.enum(placementIds)).min(1).max(5).describe('where it usually sits'),
  keywords: z.array(z.string().min(2).max(30)).max(10).default([]).describe('search words people use for it that are not in its name or intent'),
  pairs: z.array(z.string()).max(6).default([]).describe('component ids it is commonly placed with'),
  consider: z.array(z.object({ id: z.string(), when: sentence })).max(4).default([]).describe('a sibling that may fit better, and when'),
  guidance: z.array(sentence).max(3).default([]).describe('consumer notes the props do not show'),
  detail: z.string().max(1500).optional().describe('optional markdown shown only at --depth full'),
  category: z.enum(categories).describe('grouping in the docs navigation and the CLI list'),
  keyboard: z.record(z.string(), z.string()).default({}).describe('key or key combination -> what it does'),
  pointer: z.array(z.string()).default([]).describe('pointer and motion behaviour in one line each'),
  a11y: z.object({ labelRequired: z.boolean().default(false), notes: z.array(z.string()).default([]) }).default({ labelRequired: false, notes: [] }),
  parts: z.record(z.string(), sentence).default({}).describe('part export name -> what it is, for a part whose export has no TSDoc; the part must exist in the code'),
  props: z.record(z.string(), z.string().max(800)).default({}).describe('prop name -> note; the prop must exist in the code'),
  events: z.record(z.string(), z.string().max(800)).default({}).describe('event prop name -> when it fires; the prop must exist in the code'),
  variants: z.record(z.string(), z.string().max(800)).default({}).describe('cva axis name -> note; the axis must exist in the code'),
});
export type CatalogEntry = z.infer<typeof CatalogEntry>;
export type CatalogEntryInput = z.input<typeof CatalogEntry>;
export const defineEntry = (entry: CatalogEntryInput): CatalogEntryInput => entry;

export const Recipe: z.ZodObject<{ id: z.ZodString; title: z.ZodString; intent: z.ZodString; regions: z.ZodArray<z.ZodObject<{ placement: z.ZodEnum<{ titlebar: "titlebar"; start: "start"; stage: "stage"; end: "end"; overlay: "overlay"; canvas: "canvas"; toolbar: "toolbar"; inspector: "inspector"; transcript: "transcript"; form: "form"; card: "card"; page: "page"; inline: "inline" }>; purpose: z.ZodString; roles: z.ZodArray<z.ZodEnum<{ "action.primary": "action.primary"; "action.secondary": "action.secondary"; "action.icon": "action.icon"; "action.group": "action.group"; "choice.single": "choice.single"; "choice.multi": "choice.multi"; "choice.toggle": "choice.toggle"; "input.text": "input.text"; "input.number": "input.number"; "input.pick": "input.pick"; "input.date": "input.date"; "input.color": "input.color"; "input.file": "input.file"; "display.status": "display.status"; "display.identity": "display.identity"; "display.metric": "display.metric"; "display.data": "display.data"; "display.code": "display.code"; "display.token": "display.token"; "display.change": "display.change"; "feedback.inline": "feedback.inline"; "feedback.transient": "feedback.transient"; "feedback.progress": "feedback.progress"; "feedback.empty": "feedback.empty"; "feedback.findings": "feedback.findings"; "navigation.global": "navigation.global"; "navigation.local": "navigation.local"; "navigation.steps": "navigation.steps"; "overlay.modal": "overlay.modal"; "overlay.anchored": "overlay.anchored"; "overlay.hint": "overlay.hint"; "layout.container": "layout.container"; "layout.structure": "layout.structure"; "layout.form": "layout.form"; "collection.list": "collection.list"; "collection.tree": "collection.tree"; "property.editor": "property.editor"; "property.panel": "property.panel"; "agent.conversation": "agent.conversation"; "agent.plan": "agent.plan"; "agent.request": "agent.request"; "agent.suggestion": "agent.suggestion"; "agent.presence": "agent.presence"; "canvas.surface": "canvas.surface"; "canvas.annotation": "canvas.annotation"; "canvas.control": "canvas.control" }>>; suggested: z.ZodDefault<z.ZodArray<z.ZodString>> }, z.core.$strip>>; notes: z.ZodDefault<z.ZodArray<z.ZodString>>; reference: z.ZodOptional<z.ZodString> }, z.core.$strip> = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  title: z.string(),
  intent: sentence,
  regions: z.array(z.object({
    placement: z.enum(placementIds),
    purpose: sentence,
    roles: z.array(z.enum(roleIds)).min(1).describe('roles this region is built from'),
    suggested: z.array(z.string()).default([]).describe('component ids that usually fill it'),
  })).min(1),
  notes: z.array(sentence).max(5).default([]),
  reference: z.string().optional().describe('a source file that implements the recipe'),
});
export type Recipe = z.infer<typeof Recipe>;
export type RecipeInput = z.input<typeof Recipe>;
export const defineRecipe = (recipe: RecipeInput): RecipeInput => recipe;

// ---- Generated catalog (dist/catalog.json). The CLI and the skill read only this file. ----

/** `values`: the string literals the type accepts; `deprecated`: the TSDoc has @deprecated or the entry note starts with
 *  "Deprecated"; `deprecatedValues`: literal values whose entry note or TSDoc says deprecated (optional). */
export type CatalogProp = { type: string; default?: unknown; required: boolean; description: string; values?: string[]; deprecated?: boolean; deprecatedValues?: string[] };
/** `el`: the slot's element ('any' when the part renders what it is given; '' for an export that matches no slot). */
export type CatalogPart = { name: string; slot: string; el: string; parent?: string; required: boolean; description: string };
/** `slot`: the part name ('root' or e.g. 'title'); `dataSlot`: the data-slot attribute value; `el`: the tag the element renders
 *  ('any' when it renders what it is given); `parent`: the nearest enclosing slot; `optional`: rendered conditionally. */
export type CatalogSlot = { slot: string; dataSlot: string; el: string; parent?: string; optional: boolean };
export type CatalogComponent = Omit<CatalogEntry, 'parts' | 'props' | 'events' | 'variants' | 'a11y' | 'keyboard' | 'pointer' | 'category'> & {
  name: string;
  category: string;
  import: string;
  exports: string[];
  /** The root slot's element. */
  el: string;
  /** Props of the main export, read from its TS type; notes from the entry. */
  props: Record<string, CatalogProp>;
  /** Every prop each component export accepts, read from its Props type (HTML and React props left out), keyed by
   *  export name. Description comes from the entry note, default from the destructuring default or cva default. */
  exportProps: Record<string, Record<string, CatalogProp>>;
  /** `owner`: 'root' when the main export takes the axis, else the part export whose props and cva declare it. */
  variants: Record<string, { values: string[]; default?: string; description?: string; owner: string }>;
  sizes?: { values: string[]; default?: string };
  parts: CatalogPart[];
  /** Every data-slot found in the component's source files, in source order. */
  slots: CatalogSlot[];
  /** `owner`: 'root' when the main export declares the event, else the part export that does. */
  events: Record<string, { payload: string; when: string; owner: string }>;
  keyboard: Record<string, string>;
  pointer: string[];
  a11y: { labelRequired: boolean; notes: string[] };
  flags: { agent: boolean; floating: boolean; field: boolean };
  uses: string[];
  usedBy: string[];
  examples: { id: string; title: string; code?: string }[];
};
/** A semantic color in one theme: `hex` is sRGB, `alpha` 0 to 1, `css` the hex with the alpha channel when it is below 1. */
export type SemanticValue = { css: string; hex: string; alpha: number };
/** `group`: a key of `CatalogSemantic.groups`; `use`: where to use the token. */
export type SemanticToken = { group: string; use: string; light: SemanticValue; dark: SemanticValue };
/** The semantic color tokens with their light and dark values. `version` is the design-language version of the tokens. */
export type CatalogSemantic = { name: string; version: string; groups: Record<string, string>; tokens: Record<string, SemanticToken> };
/** Guidance for agents, markdown, taken from the written principles at build time: how to choose, adapt and check. */
export type CatalogGuide = { choosing: string; adapting: string; checking: string };
export type Catalog = {
  version: string;
  generatedFrom: string;
  roles: Record<string, { description: string; components: string[] }>;
  placements: Record<string, { description: string; components: string[] }>;
  components: Record<string, CatalogComponent>;
  recipes: Record<string, Omit<Recipe, 'reference'>>;
  tokens: Record<string, string[]>;
  semantic: CatalogSemantic;
  guide: CatalogGuide;
};
