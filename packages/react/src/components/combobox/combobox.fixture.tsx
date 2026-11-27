import { Plus, Ruler, TriangleAlert } from '../../icons/index.ts';
import type { CSSProperties } from 'react';
import { defineFixture } from '../../lib/fixture.ts';
import { Badge } from '../badge/badge.tsx';
import { Field } from '../field/field.tsx';
import { Select, SelectOption } from '../select/select.tsx';
import { ComboboxInPlace } from './combobox-in-place.ts';
import { Combobox, ComboboxRow, ComboboxTile, type ComboboxGroupData, type ComboboxOptionData } from './combobox.tsx';

// A bare 16px colour dot with the swatch edge. (It was a label-less TokenChip, now Badge mono: the chip's own pill edge drew a second
// ring around the swatch's edge, the doubled ring the owner saw on 2026-10-27.)
const swatch = (color: string) => <span data-slot="combobox-swatch" className="inline-flex size-icon-md shrink-0 rounded-full bg-(--swatch) shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)]" style={{ '--swatch': `var(--cs-color-${color})` } as CSSProperties} />;
const resultsLabel = (n: number) => `${n} results`;
const tokens = [
  { value: 'color/accent/solid', label: 'color/accent/solid', meta: 'color', leading: swatch('surface-inverse') },
  { value: 'color/accent/soft', label: 'color/accent/soft', meta: 'color', leading: swatch('fill-selected') },
  { value: 'color/accent/text', label: 'color/accent/text', meta: 'color', leading: swatch('text') },
  { value: 'space/accent-gap', label: 'space/accent-gap', meta: 'dimension', leading: <Ruler /> },
];

// Font picker (was FontPicker): every family is previewed in its own face (the face is the runtime --face variable).
const face = (family: string) => ({ '--face': family }) as CSSProperties;
const FONTS: Record<string, { css: string; meta: string; italic?: boolean }> = {
  Newsreader: { css: 'Newsreader, serif', meta: 'Variable · opsz wght' },
  Geist: { css: 'Geist, sans-serif', meta: 'Variable · wght' },
  'Pretendard Variable': { css: "'Pretendard Variable', sans-serif", meta: 'Pretendard · 9 weights' },
  'Tiempos Text': { css: 'Georgia, serif', meta: 'Previewing with Georgia', italic: true },
};
const fonts: ComboboxOptionData[] = [
  { value: 'Newsreader', label: 'Newsreader' },
  { value: 'Geist', label: 'Geist', badge: <Badge radius="xs">Project</Badge> },
  { value: 'Pretendard Variable', label: '프리텐다드' },
  { value: 'Tiempos Text', label: 'Tiempos Text', badge: <Badge tone="warning" icon={<TriangleAlert />}>Missing</Badge> },
];
const fontRow = (o: ComboboxOptionData) => {
  const f = FONTS[o.value];
  return (
    <span className="block min-w-0 py-6">
      <span data-italic={f?.italic || undefined} className="block truncate text-title font-normal text-text [font-family:var(--face)] data-[italic]:italic" style={face(f?.css ?? '')}>{o.label}</span>
      <span className="block text-caption text-text-tertiary">{f?.meta}</span>
    </span>
  );
};
const fontTrigger = (o: ComboboxOptionData | undefined, { mixed }: { mixed: boolean }) => {
  const f = o ? FONTS[o.value] : undefined;
  return (
    <span className="flex min-w-0 items-center gap-8">
      <span aria-hidden="true" data-italic={f?.italic || undefined} className="w-control-compact-sm shrink-0 text-center text-title-sm font-normal [font-family:var(--face)] data-[italic]:italic" style={face(f?.css ?? '')}>Aa</span>
      <span data-mixed={mixed || undefined} className="min-w-0 truncate text-body font-medium data-[mixed]:italic data-[mixed]:text-text-secondary">{mixed ? 'Mixed' : o?.label}</span>
    </span>
  );
};
const fontPicker = {
  mode: 'popup', variant: 'soft', radius: 'md', 'aria-label': 'Font', triggerLabel: (f: string | undefined) => (f ? `Font: ${f}` : 'Font'),
  searchLabel: 'Search fonts', placeholder: 'Search fonts', listLabel: 'Fonts', popupLabel: 'Font list', emptyMessage: 'No matching fonts',
  options: fonts, renderOption: fontRow, triggerContent: fontTrigger,
} as const;

// Model menu (was ModelMenu): models grouped by provider, a provider tile in its identity colour, the description on the
// name's line, and a shimmering connect row with a + tile.
const tile = (initial: string) => <ComboboxTile>{initial}</ComboboxTile>;
const models = (sonnet: string): ComboboxGroupData[] => [
  {
    label: 'Anthropic · connected',
    options: [
      { value: 'claude-opus', label: 'Claude Opus', description: 'Deep · 1M context', leading: tile('A') },
      { value: 'claude-sonnet', label: 'Claude Sonnet', description: sonnet, leading: tile('A') },
    ],
  },
  { label: 'OpenAI · not connected', options: [] },
];
const connect = (shimmer = true, onSelect?: never) => (
  <ComboboxRow shimmer={shimmer} onSelect={onSelect} leading={<ComboboxTile><Plus /></ComboboxTile>}>Connect provider…</ComboboxRow>
);

export default defineFixture({
  id: 'combobox',
  // inline mode (default): the list is always in place. Cases (inline = false) show the specimen text “acc”; scenario
  // instances start empty unless they set defaultInputValue. Item-level props apply to the first option.
  // popup mode: the panel is rendered in place and open, under a default trigger, with the model groups (Claude
  // Sonnet chosen), a badge on the first model and the connect row. onSelect is injected on the connect row;
  // optionDisabled disables the first model; shimmer sweeps the connect row's label.
  // The fixture draws in place (ComboboxInPlace), so the specimen shows the list without a floating layer.
  render: ({ defaultInputValue, mode, onSelect, optionDisabled, shimmer, ...props }) => (mode === 'popup' ? (
    <ComboboxInPlace.Provider value><div className="w-320">
      <Combobox
        mode="popup" defaultOpen aria-label="Model" searchLabel="Search models" placeholder="Search models" listLabel="Models" popupLabel="Models"
        resultsLabel={resultsLabel} triggerLabel={l => (l ? `Model: ${l}` : 'Model')} defaultValue="claude-sonnet"
        groups={[
          {
            label: 'Anthropic · connected',
            options: [
              { value: 'claude-opus', label: 'Claude Opus', description: 'Deep · 1M context', leading: tile('A'), badge: <Badge radius="xs">New</Badge>, disabled: optionDisabled === true },
              { value: 'claude-sonnet', label: 'Claude Sonnet', description: 'Balanced', leading: tile('A') },
            ],
          },
          { label: 'OpenAI · not connected', options: [] },
        ]}
        footer={connect(shimmer === true, onSelect as never)}
        {...props}
      />
    </div></ComboboxInPlace.Provider>
  ) : (
    <ComboboxInPlace.Provider value><div className="w-320">
      <Combobox aria-label="Search tokens" resultsLabel={resultsLabel} options={tokens} {...props} defaultInputValue={(defaultInputValue as string | undefined) ?? 'acc'} />
    </div></ComboboxInPlace.Provider>
  )),
  examples: {
    // The popup-mode trigger in every variant with a chosen value: the same faces as Input and Select.
    'trigger-variants': () => (
      <div className="grid w-full max-w-440 grid-cols-2 gap-12">
        {(['solid', 'subtle', 'soft', 'outline', 'ghost'] as const).map(v => (
          <Combobox key={v} mode="popup" variant={v} aria-label={v} defaultValue="Geist" options={fonts} />
        ))}
      </div>
    ),
    'select-and-combobox': () => (
      <div className="grid w-full max-w-440 gap-16">
        <Field label="Role">
          <Select aria-label="Role" defaultValue="editor">
            <SelectOption value="editor">Editor</SelectOption>
            <SelectOption value="viewer">Viewer</SelectOption>
            <SelectOption value="admin">Admin</SelectOption>
          </Select>
        </Field>
        <Field label="Country">
          <Select aria-label="Country" placeholder="Select a country">
            <SelectOption value="kr">South Korea</SelectOption>
            <SelectOption value="us">United States</SelectOption>
          </Select>
        </Field>
        <Field label="Bind to token" className="max-w-320">
          <ComboboxInPlace.Provider value><Combobox aria-label="Search tokens" resultsLabel={resultsLabel} defaultInputValue="acc" selected options={tokens} /></ComboboxInPlace.Provider>
        </Field>
      </div>
    ),
    // Was the FontPicker example: the soft (inspector) trigger with "Aa" in the face, then the open 280px panel.
    'font-picker-open': () => <ComboboxInPlace.Provider value><div className="w-popover-md"><Combobox {...fontPicker} defaultOpen defaultValue="Newsreader" /></div></ComboboxInPlace.Provider>,
    // Was the ModelMenu example: the panel alone (no trigger), as wide as its container (300px here).
    'model-menu': () => (
      <ComboboxInPlace.Provider value>
        <div className="w-model-menu-w">
          <Combobox
            mode="popup" trigger={null} aria-label="Models" searchLabel="Search models" placeholder="Search models" defaultValue="claude-opus"
            groups={models('Balanced')} footer={connect()}
          />
        </div>
      </ComboboxInPlace.Provider>
    ),
  },
});
