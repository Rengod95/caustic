import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Badge, Button, Kbd, Select, SelectOption, SegmentedControl, SegmentedControlItem, Switch } from '@caustic/react';
import { slotAttr } from '@caustic/spec';
import type { Fixture } from '../../../../packages/react/src/lib/fixture.ts';
import { groupOf, isGated, loadFixture, specs, type Spec } from '../data.ts';
import { hrefFor } from '../router.ts';
import { Boundary, Bullets, Chip, Mono, Page, PageHeader, Section, Specimen } from '../ui.tsx';

/** Examples are plain functions; calling them inside a component keeps any hooks they use valid. */
function Call({ fn }: { fn: () => ReactNode }) { return <>{fn()}</>; }

const frameOf = (fx: Fixture) => fx.frame ?? ((n: ReactNode) => n);

function defaultsFor(spec: Spec): Record<string, unknown> {
  const d: Record<string, unknown> = {};
  for (const [axis, v] of Object.entries(spec.variants)) d[axis] = v.default;
  if (spec.sizes) d.size = spec.sizes.default;
  return d;
}

const axes = (spec: Spec): { name: string; values: string[]; default: string; description?: string }[] => [
  ...Object.entries(spec.variants).map(([name, v]) => ({ name, values: v.values, default: v.default, description: v.description })),
  // A spec may list size both as a variant axis and in sizes; show it once (the variant carries the description).
  ...(spec.sizes && !('size' in spec.variants) ? [{ name: 'size', values: spec.sizes.values, default: spec.sizes.default, description: undefined }] : []),
];

/** Props typed as a union of string literals ('a' | 'b') that are not already variant axes: the playground offers them too. */
const unionValues = (type: string): string[] | null => {
  const parts = type.split('|').map(p => p.trim()).filter(p => p !== 'undefined');
  if (parts.length < 2 || !parts.every(p => /^'[^']*'$/.test(p))) return null;
  return parts.map(p => p.slice(1, -1));
};
const unionProps = (spec: Spec): { name: string; values: string[]; default: string }[] => {
  const taken = new Set(axes(spec).map(a => a.name));
  return Object.entries(spec.props).flatMap(([name, p]) => {
    // Deprecated props (description starts with "Deprecated") stay in the spec for the CLI check, not in the playground.
    const values = taken.has(name) || /^deprecated/i.test(p.description) ? null : unionValues(p.type);
    if (!values) return [];
    const d = typeof p.default === 'string' ? p.default.replace(/^'|'$/g, '') : '';
    return [{ name, values: d && values.includes(d) ? values : ['(unset)', ...values], default: d && values.includes(d) ? d : '(unset)' }];
  });
};

// ───────────────────────── Playground

function AxisControl({ axis, value, onChange }: { axis: ReturnType<typeof axes>[number]; value: string; onChange: (v: string) => void }) {
  const long = axis.values.length > 5 || axis.values.join('').length > 40;
  return (
    <div className="grid min-w-0 gap-6">
      <span className="font-ui text-caption font-medium uppercase text-text-tertiary">{axis.name}</span>
      {long ? (
        <Select aria-label={axis.name} value={value} onValueChange={onChange}>
          {axis.values.map(v => <SelectOption key={v} value={v}>{v}</SelectOption>)}
        </Select>
      ) : (
        <div className="relative max-w-full overflow-x-auto"><SegmentedControl size="xs" aria-label={axis.name} value={value} onValueChange={onChange}>
          {axis.values.map(v => <SegmentedControlItem key={v} value={v}>{v}</SegmentedControlItem>)}
        </SegmentedControl></div>
      )}
    </div>
  );
}

const brief = (v: unknown): string => {
  if (v && typeof v === 'object' && 'nativeEvent' in v) return String((v as { type?: string }).type ?? "event");
  if (v === undefined) return '';
  try { return typeof v === 'string' ? `"${v}"` : JSON.stringify(v)?.slice(0, 40) ?? String(v); } catch { return String(v); }
};

function Playground({ spec, fx }: { spec: Spec; fx: Fixture }) {
  const axisList = [...axes(spec), ...unionProps(spec)];
  const [values, setValues] = useState<Record<string, unknown>>(() => defaultsFor(spec));
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [log, setLog] = useState<string[]>([]);
  const booleans = Object.entries(spec.props).filter(([k, p]) => p.type.trim() === 'boolean' && k !== 'asChild');
  const recorders = useMemo(() => Object.fromEntries(Object.keys(spec.events).map(name => [name, (...args: unknown[]) => setLog(l => [`${name}(${args.map(brief).filter(Boolean).join(', ')})`, ...l].slice(0, 6))])), [spec]);
  const props = { ...recorders, ...Object.fromEntries(Object.entries(values).filter(([, v]) => v !== '(unset)')), ...flags };
  if (axisList.length === 0 && booleans.length === 0 && Object.keys(spec.events).length === 0) {
    return <Specimen title="Default"><Boundary label={`${spec.id} playground`}>{frameOf(fx)(fx.render({}))}</Boundary></Specimen>;
  }
  return (
    <div className="grid min-w-0 gap-12 rounded-lg bg-surface p-12 shadow-[0_0_0_1px_var(--cs-color-border-subtle)] min-[1100px]:grid-cols-[minmax(0,1fr)_16rem]">
      <div className="canvas-grid relative grid min-h-160 min-w-0 grid-cols-[minmax(0,1fr)] content-center justify-items-start overflow-auto rounded-md p-20" data-testid="playground-stage">
        <Boundary key={JSON.stringify([values, flags])} label={`${spec.id} playground`}>{frameOf(fx)(fx.render(props))}</Boundary>
      </div>
      <div className="grid min-w-0 content-start gap-14 p-4">
        {axisList.map(a => <AxisControl key={a.name} axis={a} value={String(values[a.name] ?? a.default)} onChange={v => setValues(s => ({ ...s, [a.name]: v }))} />)}
        {booleans.length > 0 ? (
          <div className="grid gap-8">
            <span className="font-ui text-caption font-medium uppercase text-text-tertiary">Props</span>
            {booleans.map(([k, p]) => (
              <label key={k} className="flex items-center justify-between gap-12 font-ui text-body text-text">
                <Mono>{k}</Mono>
                <Switch size="sm" aria-label={k} checked={flags[k] ?? p.default === true} onCheckedChange={v => setFlags(s => ({ ...s, [k]: v }))} />
              </label>
            ))}
          </div>
        ) : null}
        {Object.keys(spec.events).length > 0 ? (
          <div className="grid gap-6">
            <div className="flex items-center justify-between"><span className="font-ui text-caption font-medium uppercase text-text-tertiary">Events</span><Button size="xs" variant="ghost" onClick={() => setLog([])}>Clear</Button></div>
            <ol aria-live="polite" className="m-0 grid min-h-56 list-none gap-2 rounded-md bg-bg-sunken p-8 font-mono text-code-sm text-text-secondary">
              {log.length === 0 ? <li className="text-text-tertiary">Interact with the component.</li> : log.map((l, i) => <li key={i} className="break-all">{l}</li>)}
            </ol>
          </div>
        ) : null}
      </div>
    </div>
  );
}

// ───────────────────────── Anatomy

function SlotTree({ spec, parent }: { spec: Spec; parent?: string }) {
  const kids = spec.slots.filter(s => (parent === undefined ? s.name === 'root' : (s.parent ?? 'root') === parent && s.name !== 'root'));
  if (kids.length === 0) return null;
  return (
    <ul className={`m-0 grid list-none gap-8 p-0 ${parent === undefined ? '' : 'ml-12 border-l border-border pl-16'}`}>
      {kids.map(s => (
        <li key={s.name} className="grid gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <Mono>data-slot="{slotAttr(spec, s.name)}"</Mono>
            <Chip>{`<${s.el}>`}</Chip>
            {s.role ? <Badge tone="info">role={s.role}</Badge> : null}
            {s.required === false ? <Badge variant="outline">optional</Badge> : null}
          </div>
          <SlotTree spec={spec} parent={s.name} />
        </li>
      ))}
    </ul>
  );
}

// ───────────────────────── Variants & sizes

function Variants({ spec, fx }: { spec: Spec; fx: Fixture | undefined }) {
  const list = axes(spec);
  const states = Object.keys(spec.states);
  const base = defaultsFor(spec);
  return (
    <div className="grid min-w-0 gap-20">
      {list.length === 0 ? <p className="m-0 font-ui text-body text-text-tertiary">No variant axes or sizes.</p> : null}
      {states.length > 0 ? <div className="flex flex-wrap items-center gap-6"><span className="font-ui text-body text-text-secondary">States</span>{states.map(s => <Chip key={s}>{s}</Chip>)}</div> : null}
      {fx ? list.map(a => (
        <Specimen key={a.name} title={a.name} meta="live">
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))] items-start gap-x-16 gap-y-20">
            {a.values.map(v => (
              <div key={v} className="grid min-w-0 content-start gap-6">
                <div className="relative min-w-0 overflow-x-auto"><Boundary label={`${spec.id} ${a.name}=${v}`}>{frameOf(fx)(fx.render({ ...base, [a.name]: v }))}</Boundary></div>
                <span className="font-mono text-code-sm text-text-tertiary">{a.name}="{v}"</span>
              </div>
            ))}
          </div>
        </Specimen>
      )) : null}
    </div>
  );
}

// ───────────────────────── Examples

/** The fixture's own examples (a state row, a labelled box, icon beside text): live, each in its own specimen. */
function Examples({ spec, fx }: { spec: Spec; fx: Fixture }) {
  const list = Object.entries(fx.examples);
  return (
    <div className="grid min-w-0 gap-20">
      {list.map(([name, render]) => (
        <Specimen key={name} title={spec.examples.find(e => e.id === name)?.title ?? name} meta="example">
          <div className="min-w-0"><Boundary label={`${spec.id} ${name}`}><Call fn={render} /></Boundary></div>
        </Specimen>
      ))}
    </div>
  );
}

// ───────────────────────── Page
// Kept small on purpose (2026-11-25): the playground and live variants show the component; props, policies, composition
// and accessibility live in the code and the spec. "For agents" is the LLM context: when and how to apply the component.

export function ComponentPage({ id }: { id: string }) {
  const spec = specs[id];
  const [fx, setFx] = useState<Fixture | undefined | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    loadFixture(id).then(f => { if (live) setFx(f); }, e => { console.error(`[docs] fixture for ${id} failed to load:`, e); if (live) { setLoadError(String(e)); setFx(undefined); } });
    return () => { live = false; };
  }, [id]);

  if (!spec) return <Page><PageHeader title="Not found" lead={`There is no component “${id}”.`} /></Page>;

  const keyboard = Object.entries(spec.behavior.keyboard);
  const sections: { id: string; title: string; show: boolean }[] = [
    { id: 'playground', title: 'Playground', show: true },
    { id: 'variants', title: 'Variants & sizes', show: true },
    { id: 'examples', title: 'Examples', show: !!fx && Object.keys(fx.examples).length > 0 },
    { id: 'anatomy', title: 'Anatomy', show: true },
    { id: 'keyboard', title: 'Keyboard', show: keyboard.length > 0 },
    { id: 'agents', title: 'For agents', show: true },
  ].filter(s => s.show);

  const loading = fx === null;
  return (
    <Page>
      <PageHeader
        eyebrow={<><a href={hrefFor.home} className="text-text-tertiary hover:text-text">Docs</a><span aria-hidden>/</span><span>{groupOf(spec)}</span></>}
        title={spec.name}
        lead={spec.purpose}
        badges={isGated(id) ? <Badge tone="success" dot>Gated</Badge> : <Badge tone="warning" dot>Not gated</Badge>}
      />

      <nav aria-label="On this page" className="-mt-16 flex gap-4 overflow-x-auto">
        {sections.map(s => <Button key={s.id} variant="ghost" size="sm" onClick={() => document.querySelector(`[data-section="${s.id}"]`)?.scrollIntoView()}>{s.title}</Button>)}
      </nav>

      <Section id="playground" title="Playground">
        {loading ? <p className="m-0 font-ui text-body text-text-tertiary">Loading…</p> : fx ? <Playground spec={spec} fx={fx} /> : <p role="alert" className="m-0 font-ui text-body text-danger-text">No fixture found for {id}{loadError ? `: ${loadError}` : ''}.</p>}
      </Section>

      <Section id="variants" title="Variants & sizes">
        <Variants spec={spec} fx={fx ?? undefined} />
      </Section>

      {fx && Object.keys(fx.examples).length > 0 ? (
        <Section id="examples" title="Examples">
          <Examples spec={spec} fx={fx} />
        </Section>
      ) : null}

      <Section id="anatomy" title="Anatomy">
        <div className="rounded-md bg-surface p-16 shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]"><SlotTree spec={spec} /></div>
      </Section>

      {keyboard.length > 0 ? (
        <Section id="keyboard" title="Keyboard">
          <dl className="m-0 grid gap-6">
            {keyboard.map(([k, action]) => (
              <div key={k} className="grid items-center gap-x-16 gap-y-4 border-b border-border-subtle py-6 min-[700px]:grid-cols-[14rem_1fr]">
                <dt className="flex flex-wrap items-center gap-4">{k.split('+').map((part, i) => <span key={i} className="inline-flex items-center gap-4">{i > 0 ? <span className="text-text-tertiary">+</span> : null}<Kbd>{part.trim()}</Kbd></span>)}</dt>
                <dd className="m-0 font-ui text-body text-text-secondary">{action}</dd>
              </div>
            ))}
          </dl>
        </Section>
      ) : null}

      <Section id="agents" title="For agents" description="When to use it, which variant fits which situation, and what to use instead. Injected into agent context.">
        {spec.usage.length > 0 ? <Bullets items={spec.usage} /> : <p className="m-0 font-ui text-body text-text-tertiary">Not written yet. Added when this component is rebuilt on foundation 2.0.</p>}
      </Section>
    </Page>
  );
}
