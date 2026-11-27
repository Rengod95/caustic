import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'percent-field',
  name: 'PercentField',
  category: 'inspector',
  status: 'ready',
  purpose: 'The numeric field for a percent value: the text carries the sign inside the input ("64%"), typed "64" and "64%" both read as 64, and the range is 0 to 100 unless given.',
  description: 'The percent format of the numeric field, a separate component (owner 2026-11-27). It is NumberField with the percent parse and format preset (data-slot percent-field on the root; the parts keep their number-field names), so the look, the scrub label, the steps and the draft and commit model are NumberField\'s. parsePercent and formatPercent are exported for NumberStepper (a percent stepper such as the canvas zoom). A plain number with a unit shown after the input (px, °) stays NumberField with unit.',
  role: null,
  slots: [
    { name: 'root', el: 'div', description: 'The NumberField root renamed by the preset (data-slot percent-field): field family height, radius md, the owner of the focus edge. Inside it are the NumberField parts number-field-label, number-field-control and number-field-trailing.' },
  ],
  variants: {
    tone: { values: ['neutral', 'success', 'warning', 'danger', 'info'], default: 'neutral', description: 'Status colour (as NumberField).' },
    variant: { values: ['solid', 'subtle', 'soft', 'outline', 'ghost'], default: 'soft', description: 'Field emphasis (as NumberField).' },
  },
  sizes: { values: ['xs', 'sm', 'md', 'lg'], default: 'md' },
  states: {
    disabled: { props: { disabled: true } },
    invalid: { props: { invalid: true } },
    'focus-within': { pseudo: ['focus-within'] },
  },
  props: {
    tone: { type: "'neutral' | 'success' | 'warning' | 'danger' | 'info'", default: 'neutral', description: 'Status colour. States win over it.' },
    variant: { type: "'solid' | 'subtle' | 'soft' | 'outline' | 'ghost'", default: 'soft', description: 'Field emphasis.' },
    size: { type: "'xs' | 'sm' | 'md' | 'lg'", default: 'md', description: 'Field height 32 · 36 · 40 · 44.' },
    value: { type: 'number | null', description: 'The percent as a number: 64 is "64%".' },
    defaultValue: { type: 'number | null', description: 'Uncontrolled initial value.' },
    min: { type: 'number', default: 0, description: 'Lower clamp.' },
    max: { type: 'number', default: 100, description: 'Upper clamp.' },
    step: { type: 'number', default: 1, description: 'Step for arrows and scrub (Shift ×10, Alt ×0.1).' },
    label: { type: 'ReactNode', description: 'Optional scrub handle.' },
    disabled: { type: 'boolean', default: false, description: 'Not editable: disabled fill and text.' },
    invalid: { type: 'boolean', default: false, description: 'Danger edge; dropped while disabled.' },
  },
  events: {
    onValueChange: { payload: 'number', when: 'a step, scrub or committed edit changes the value (64 for "64%")' },
  },
  styles: [
    { slot: 'root', expect: { bg: 'bg-sunken', radius: 'md', height: 'field-md' }, note: 'As the default NumberField: the sunken well with no edge at rest.' },
    { slot: 'root', when: { state: 'focus-within' }, expect: { bg: 'surface', ring: 'focus-field' } },
    { slot: 'root', when: { state: 'disabled' }, expect: { bg: 'surface-muted' } },
  ],
  behavior: {
    keyboard: { ArrowUp: '+step', ArrowDown: '−step', Enter: 'commit', Escape: 'revert' },
    pointer: ['drag the label horizontally: one step per 2px'],
    scenarios: [
      { name: 'Enter commits a typed percent', props: { defaultValue: 50 }, steps: [{ do: 'click', slot: 'control' }, { do: 'press', key: 'Control+A' }, { do: 'type', text: '64%' }, { do: 'press', key: 'Enter' }], expect: [{ event: 'onValueChange', args: [64] }] },
      { name: 'ArrowUp steps', props: { defaultValue: 50 }, steps: [{ do: 'focus', slot: 'control' }, { do: 'press', key: 'ArrowUp' }], expect: [{ event: 'onValueChange', args: [51] }] },
      { name: 'a typed value above max is clamped', props: { defaultValue: 50 }, steps: [{ do: 'click', slot: 'control' }, { do: 'press', key: 'Control+A' }, { do: 'type', text: '250' }, { do: 'press', key: 'Enter' }], expect: [{ event: 'onValueChange', args: [100] }] },
    ],
  },
  a11y: { labelRequired: true, notes: ['Give the input an aria-label; the scrub label is aria-hidden. The "%" in the text is read with the value.'] },
  policies: ['P6', 'P9'],
  flags: { field: true },
  composition: { uses: ['number-field'] },
  examples: [
    { id: 'states', title: 'Percent field · states', doc: 'percent-field#percent-field-states' },
  ],
  usage: [
    'Use PercentField for an opacity, a scale or a progress share that people type or scrub as a percent. For a plain number with a unit after it (px, °, ms) use NumberField with unit.',
    'Pass min and max for a range other than 0 to 100 (a zoom of 10 to 800).',
    'For a percent with − and + buttons, use NumberStepper with parsePercent and formatPercent.',
  ],
});
