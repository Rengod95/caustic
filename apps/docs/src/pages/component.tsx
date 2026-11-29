import { useEffect, useMemo, useState, type ReactNode, type JSX } from 'react';
import {
  Badge,
  Button,
  Kbd,
  Select,
  SelectOption,
  SegmentedControl,
  SegmentedControlItem,
  Switch,
} from '@caustic-ui/react';
import type { Fixture } from '../../../../packages/react/src/lib/fixture.ts';
import { promptFor } from '../../../../packages/catalog/src/prompt.ts';
import {
  catalog,
  components,
  groupOf,
  loadFixture,
  loadSource,
  type CatalogComponent,
  type CatalogProp,
  type CatalogSlot,
} from '../data.ts';
import { hrefFor } from '../router.ts';
import { Boundary, Bullets, Chip, Mono, Page, PageHeader, Section, Specimen } from '../ui.tsx';

/** Examples are plain functions; calling them inside a component keeps any hooks they use valid. */
function Call({ fn }: { fn: () => ReactNode }) {
  return <>{fn()}</>;
}

const frameOf = (fx: Fixture) => fx.frame ?? ((n: ReactNode) => n);

/** The playground state "no value": the prop is left out, so the component's own default applies. */
const UNSET = '(unset)';

// ───────────────────────── Root props
// The playground drives only the main export's own props (catalog props). Each one it passes is a prop that export declares.

/** A root prop typed as a string-literal union: one segmented control or select. */
type Choice = { name: string; values: string[]; default: string };

const playable = (prop: CatalogProp) => prop.deprecated !== true;

function choicesOf(entry: CatalogComponent): Choice[] {
  return Object.entries(entry.props).flatMap(([name, p]) => {
    if (!p.values || !playable(p)) return [];
    const d = typeof p.default === 'string' && p.values.includes(p.default) ? p.default : undefined;
    return [
      { name, values: d === undefined ? [UNSET, ...p.values] : p.values, default: d ?? UNSET },
    ];
  });
}

/** A root boolean prop: one switch. `asChild` is a rendering switch, not a visual option, so it stays out. */
function switchesOf(entry: CatalogComponent): { name: string; default: boolean }[] {
  return Object.entries(entry.props).flatMap(([name, p]) =>
    p.type.trim() === 'boolean' && name !== 'asChild' && playable(p)
      ? [{ name, default: p.default === true }]
      : [],
  );
}

/** Events the playground records on the main export: the ones the catalog marks as owned by the root. Events of a part
 *  (Accordion's onOpenChange belongs to Disclosure) are left out, since the root would hand them to a DOM element. */
function rootEventsOf(entry: CatalogComponent): string[] {
  return Object.entries(entry.events)
    .filter(([, e]) => e.owner === 'root')
    .map(([name]) => name);
}

// ───────────────────────── Playground

function ChoiceControl({
  choice,
  value,
  onChange,
}: {
  choice: Choice;
  value: string;
  onChange: (v: string) => void;
}) {
  const long = choice.values.length > 5 || choice.values.join('').length > 40;
  return (
    <div className="grid min-w-0 gap-6">
      <span className="font-ui text-caption font-medium uppercase text-text-tertiary">
        {choice.name}
      </span>
      {long ? (
        <Select aria-label={choice.name} value={value} onValueChange={onChange}>
          {choice.values.map((v) => (
            <SelectOption key={v} value={v}>
              {v}
            </SelectOption>
          ))}
        </Select>
      ) : (
        <div className="relative max-w-full overflow-x-auto">
          <SegmentedControl
            size="xs"
            aria-label={choice.name}
            value={value}
            onValueChange={onChange}
          >
            {choice.values.map((v) => (
              <SegmentedControlItem key={v} value={v}>
                {v}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>
      )}
    </div>
  );
}

/** Text for a value JSON cannot write: functions, symbols and bigints by their own text, objects by their type tag. */
const fallbackText = (v: unknown): string =>
  typeof v === 'function' || typeof v === 'symbol' || typeof v === 'bigint'
    ? String(v)
    : Object.prototype.toString.call(v);

const brief = (v: unknown): string => {
  if (v && typeof v === 'object' && 'nativeEvent' in v)
    return 'type' in v && typeof v.type === 'string' ? v.type : 'event';
  if (v === undefined) return '';
  if (typeof v === 'string') return `"${v}"`;
  try {
    return JSON.stringify(v)?.slice(0, 40) ?? fallbackText(v);
  } catch {
    return fallbackText(v);
  }
};

function Playground({ entry, fx }: { entry: CatalogComponent; fx: Fixture }) {
  const choices = useMemo(() => choicesOf(entry), [entry]);
  const switches = useMemo(() => switchesOf(entry), [entry]);
  const eventNames = useMemo(() => rootEventsOf(entry), [entry]);
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(choices.map((c) => [c.name, c.default])),
  );
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  // Each entry gets the next id after the newest one, so ids stay unique while the list only grows at the front.
  const [log, setLog] = useState<{ id: number; text: string }[]>([]);
  const recorders = useMemo(
    () =>
      Object.fromEntries(
        eventNames.map((name) => [
          name,
          (...args: unknown[]) =>
            setLog((l) =>
              [
                {
                  id: (l[0]?.id ?? 0) + 1,
                  text: `${name}(${args.map(brief).filter(Boolean).join(', ')})`,
                },
                ...l,
              ].slice(0, 6),
            ),
        ]),
      ),
    [eventNames],
  );
  const props: Record<string, unknown> = {
    ...recorders,
    ...Object.fromEntries(Object.entries(values).filter(([, v]) => v !== UNSET)),
    ...flags,
  };
  if (choices.length === 0 && switches.length === 0 && eventNames.length === 0) {
    return (
      <Specimen title="Default">
        <Boundary label={`${entry.id} playground`}>{frameOf(fx)(fx.render({}))}</Boundary>
      </Specimen>
    );
  }
  return (
    <div className="grid min-w-0 gap-12 rounded-lg bg-surface p-12 shadow-[0_0_0_1px_var(--cs-color-border-subtle)] min-[1100px]:grid-cols-[minmax(0,1fr)_16rem]">
      <div
        className="canvas-grid relative grid min-h-160 min-w-0 grid-cols-[minmax(0,1fr)] content-center justify-items-start overflow-auto rounded-md p-20"
        data-testid="playground-stage"
      >
        <Boundary key={JSON.stringify([values, flags])} label={`${entry.id} playground`}>
          {frameOf(fx)(fx.render(props))}
        </Boundary>
      </div>
      <div className="grid min-w-0 content-start gap-14 p-4">
        {choices.map((c) => (
          <ChoiceControl
            key={c.name}
            choice={c}
            value={values[c.name] ?? c.default}
            onChange={(v) => setValues((s) => ({ ...s, [c.name]: v }))}
          />
        ))}
        {switches.length > 0 ? (
          <div className="grid gap-8">
            <span className="font-ui text-caption font-medium uppercase text-text-tertiary">
              Props
            </span>
            {switches.map((s) => (
              <label
                key={s.name}
                className="flex items-center justify-between gap-12 font-ui text-body text-text"
              >
                <Mono>{s.name}</Mono>
                <Switch
                  size="sm"
                  aria-label={s.name}
                  checked={flags[s.name] ?? s.default}
                  onCheckedChange={(v) => setFlags((f) => ({ ...f, [s.name]: v }))}
                />
              </label>
            ))}
          </div>
        ) : null}
        {eventNames.length > 0 ? (
          <div className="grid gap-6">
            <div className="flex items-center justify-between">
              <span className="font-ui text-caption font-medium uppercase text-text-tertiary">
                Events
              </span>
              <Button size="xs" variant="ghost" onClick={() => setLog([])}>
                Clear
              </Button>
            </div>
            <ol
              aria-live="polite"
              className="m-0 grid min-h-56 list-none gap-2 rounded-md bg-bg-sunken p-8 font-mono text-code-sm text-text-secondary"
            >
              {log.length === 0 ? (
                <li className="text-text-tertiary">Interact with the component.</li>
              ) : (
                log.map((item) => (
                  <li key={item.id} className="break-all">
                    {item.text}
                  </li>
                ))
              )}
            </ol>
          </div>
        ) : null}
      </div>
    </div>
  );
}

// ───────────────────────── Anatomy

type SlotNode = { slot: CatalogSlot; children: SlotNode[] };

/** Nests the data-slots by `parent`. A slot whose parent is missing or unknown sits directly under the root. */
function slotTree(slots: CatalogSlot[]): SlotNode[] {
  const names = new Set(slots.map((s) => s.slot));
  const parentOf = (s: CatalogSlot) =>
    s.parent !== undefined && s.parent !== s.slot && names.has(s.parent) ? s.parent : 'root';
  const under = (parent: string): SlotNode[] =>
    slots
      .filter((s) => s.slot !== 'root' && parentOf(s) === parent)
      .map((s) => ({ slot: s, children: under(s.slot) }));
  const top = under('root');
  const root = slots.find((s) => s.slot === 'root');
  return root ? [{ slot: root, children: top }] : top;
}

function SlotList({ nodes, nested = false }: { nodes: SlotNode[]; nested?: boolean }) {
  return (
    <ul
      className={`m-0 grid list-none gap-8 p-0 ${nested ? 'ml-12 border-l border-border pl-16' : ''}`}
    >
      {nodes.map(({ slot, children }) => (
        <li key={`${slot.slot}-${slot.dataSlot}`} className="grid gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <Mono>data-slot="{slot.dataSlot}"</Mono>
            <Chip>{slot.el === 'any' ? 'any element' : `<${slot.el}>`}</Chip>
            {slot.optional ? <Badge variant="outline">optional</Badge> : null}
          </div>
          {children.length > 0 ? <SlotList nodes={children} nested /> : null}
        </li>
      ))}
    </ul>
  );
}

// ───────────────────────── Variants & sizes

function Variants({ entry, fx }: { entry: CatalogComponent; fx: Fixture | undefined }) {
  const choices = choicesOf(entry);
  const base = Object.fromEntries(
    choices.filter((c) => c.default !== UNSET).map((c) => [c.name, c.default]),
  );
  return (
    <div className="grid min-w-0 gap-20">
      {choices.length === 0 ? (
        <p className="m-0 font-ui text-body text-text-tertiary">No variant props.</p>
      ) : null}
      {fx
        ? choices.map((c) => (
            <Specimen key={c.name} title={c.name} meta="live">
              <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))] items-start gap-x-16 gap-y-20">
                {c.values
                  .filter((v) => v !== UNSET)
                  .map((v) => (
                    <div key={v} className="grid min-w-0 content-start gap-6">
                      <div className="relative min-w-0 overflow-x-auto">
                        <Boundary label={`${entry.id} ${c.name}=${v}`}>
                          {frameOf(fx)(fx.render({ ...base, [c.name]: v }))}
                        </Boundary>
                      </div>
                      <span className="font-mono text-code-sm text-text-tertiary">
                        {c.name}="{v}"
                      </span>
                    </div>
                  ))}
              </div>
            </Specimen>
          ))
        : null}
    </div>
  );
}

// ───────────────────────── Examples

/** The fixture's own examples (a state row, a labelled box, icon beside text): live, each in its own specimen. */
function Examples({ entry, fx }: { entry: CatalogComponent; fx: Fixture }) {
  const list = Object.entries(fx.examples);
  return (
    <div className="grid min-w-0 gap-20">
      {list.map(([name, render]) => (
        <Specimen
          key={name}
          title={entry.examples.find((e) => e.id === name)?.title ?? name}
          meta="example"
        >
          <div className="min-w-0">
            <Boundary label={`${entry.id} ${name}`}>
              <Call fn={render} />
            </Boundary>
          </div>
        </Specimen>
      ))}
    </div>
  );
}

// ───────────────────────── Agent context: the prompt and the markdown file

/** Builds the same prompt as `caustic prompt <id>` (with the component source) and copies it. */
function CopyPrompt({ id }: { id: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copy = async () => {
    try {
      const prompt = promptFor(catalog, id, { source: await loadSource(id) });
      if (!prompt) throw new Error(`no prompt for ${id}`);
      await navigator.clipboard.writeText(prompt.text);
      setState('copied');
    } catch {
      setState('failed');
    }
    window.setTimeout(() => setState('idle'), 2000);
  };
  return (
    <div className="flex flex-wrap items-center gap-8">
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          void copy();
        }}
      >
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : 'Copy prompt'}
      </Button>
      <a
        href={`./components/${id}.md`}
        className="font-mono text-code-sm text-text-secondary hover:text-text"
      >
        components/{id}.md
      </a>
    </div>
  );
}

// ───────────────────────── Page
// Kept small on purpose: the playground and the live variants show the component; anatomy, keyboard and accessibility
// come from the catalog. "For agents" is the LLM context: when and how to apply the component.

export function ComponentPage({ id }: { id: string }): JSX.Element {
  const entry = components[id];
  const [fx, setFx] = useState<Fixture | undefined | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    const load = async () => {
      try {
        const fixture = await loadFixture(id);
        if (live) setFx(fixture);
      } catch (e) {
        if (live) {
          setLoadError(String(e));
          setFx(undefined);
        }
      }
    };
    void load();
    return () => {
      live = false;
    };
  }, [id]);

  if (!entry)
    return (
      <Page>
        <PageHeader title="Not found" lead={`There is no component “${id}”.`} />
      </Page>
    );

  const hasKeyboard = Object.keys(entry.keyboard).length > 0;
  const hasPointer = entry.pointer.length > 0;
  const hasA11y = entry.a11y.notes.length > 0;
  const sections: { id: string; title: string; show: boolean }[] = [
    { id: 'playground', title: 'Playground', show: true },
    { id: 'variants', title: 'Variants & sizes', show: true },
    { id: 'examples', title: 'Examples', show: !!fx && Object.keys(fx.examples).length > 0 },
    { id: 'anatomy', title: 'Anatomy', show: entry.slots.length > 0 },
    { id: 'keyboard', title: 'Keyboard', show: hasKeyboard || hasPointer },
    { id: 'accessibility', title: 'Accessibility', show: hasA11y },
    { id: 'agents', title: 'For agents', show: true },
  ].filter((s) => s.show);

  const keyboard = Object.entries(entry.keyboard);
  const tree = slotTree(entry.slots);
  const details = entry.detail
    ? entry.detail
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];
  const loading = fx === null;
  return (
    <Page>
      <PageHeader
        eyebrow={
          <>
            <a href={hrefFor.home} className="text-text-tertiary hover:text-text">
              Docs
            </a>
            <span aria-hidden>/</span>
            <span>{groupOf(entry)}</span>
          </>
        }
        title={entry.name}
        lead={entry.intent}
      />

      <nav aria-label="On this page" className="-mt-16 flex gap-4 overflow-x-auto">
        {sections.map((s) => (
          <Button
            key={s.id}
            variant="ghost"
            size="sm"
            onClick={() => document.querySelector(`[data-section="${s.id}"]`)?.scrollIntoView()}
          >
            {s.title}
          </Button>
        ))}
      </nav>

      <Section id="playground" title="Playground">
        {loading ? (
          <p className="m-0 font-ui text-body text-text-tertiary">Loading…</p>
        ) : fx ? (
          <Playground entry={entry} fx={fx} />
        ) : (
          <p role="alert" className="m-0 font-ui text-body text-danger-text">
            No fixture found for {id}
            {loadError ? `: ${loadError}` : ''}.
          </p>
        )}
      </Section>

      <Section id="variants" title="Variants & sizes">
        <Variants entry={entry} fx={fx ?? undefined} />
      </Section>

      {fx && Object.keys(fx.examples).length > 0 ? (
        <Section id="examples" title="Examples">
          <Examples entry={entry} fx={fx} />
        </Section>
      ) : null}

      {entry.slots.length > 0 ? (
        <Section id="anatomy" title="Anatomy">
          <div className="rounded-md bg-surface p-16 shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]">
            <SlotList nodes={tree} />
          </div>
        </Section>
      ) : null}

      {hasKeyboard || hasPointer ? (
        <Section id="keyboard" title="Keyboard">
          {hasKeyboard ? (
            <dl className="m-0 grid gap-6">
              {keyboard.map(([k, action]) => (
                <div
                  key={k}
                  className="grid items-center gap-x-16 gap-y-4 border-b border-border-subtle py-6 min-[700px]:grid-cols-[14rem_1fr]"
                >
                  <dt className="flex flex-wrap items-center gap-4">
                    {k.split('+').map((part, i) => (
                      <span key={part.trim()} className="inline-flex items-center gap-4">
                        {i > 0 ? <span className="text-text-tertiary">+</span> : null}
                        <Kbd>{part.trim()}</Kbd>
                      </span>
                    ))}
                  </dt>
                  <dd className="m-0 font-ui text-body text-text-secondary">{action}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {hasPointer ? (
            <div className="grid gap-8">
              <span className="font-ui text-caption font-medium uppercase text-text-tertiary">
                Pointer
              </span>
              <Bullets items={entry.pointer} />
            </div>
          ) : null}
        </Section>
      ) : null}

      {hasA11y ? (
        <Section id="accessibility" title="Accessibility">
          {entry.a11y.labelRequired ? (
            <div>
              <Badge variant="outline">label required</Badge>
            </div>
          ) : null}
          <Bullets items={entry.a11y.notes} />
        </Section>
      ) : null}

      <Section
        id="agents"
        title="For agents"
        description="When to use it, which variant fits which situation, and what to use instead. Injected into agent context."
      >
        <CopyPrompt id={id} />
        <p className="m-0 max-w-[70ch] font-ui text-body text-text-secondary">
          Install it with <Mono>{entry.import}</Mono> or copy the source with{' '}
          <Mono>{`npx @caustic-ui/cli add ${id}`}</Mono>. The prompt holds both paths, the rules for
          fitting it in, what not to change, the checks and the source.
        </p>
        {entry.guidance.length > 0 ? (
          <Bullets items={entry.guidance} />
        ) : (
          <p className="m-0 font-ui text-body text-text-tertiary">No guidance written yet.</p>
        )}
        {details.map((p) => (
          <p key={p} className="m-0 max-w-[70ch] font-ui text-body text-text-secondary">
            {p}
          </p>
        ))}
        {entry.keywords.length > 0 ? (
          <div className="grid gap-8">
            <span className="font-ui text-caption font-medium uppercase text-text-tertiary">
              Keywords
            </span>
            <div className="flex flex-wrap gap-6">
              {entry.keywords.map((k) => (
                <Chip key={k}>{k}</Chip>
              ))}
            </div>
          </div>
        ) : null}
      </Section>
    </Page>
  );
}
