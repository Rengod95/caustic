import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'font-options',
  name: 'FontOptions',
  category: 'inspector',
  status: 'ready',
  purpose: 'Edits the variable axes (weight, optical size…) of a font, with a live sample set in the current face.',
  description: 'A stage that shows a sample line, then one row per variable axis (tag, ruler slider, value field). It has no footer and no feature toggles (a consumer composes Switch itself if it needs them). The sample uses the current axis values, so the effect is visible while dragging. The axes come from the font data of the owner.',
  role: null,
  slots: [
    { name: 'root', el: 'div', description: 'Vertical stack, 16px gap: stage, axes.' },
    { name: 'stage', el: 'div', parent: 'root', description: 'Sample stage: a surface card with a 1px border edge, lg radius (the radius prop), 16px inline and 24px block padding, content centered.' },
    { name: 'sample', el: 'div', parent: 'stage', description: 'Sample text in the family: 30px / 34.5px (1.15), tracking −0.02em, weight and optical size from the axes (font-variation-settings), centered, balanced wrapping. Specimen text: "Quiet glass, 0.5 fl oz" in Newsreader.' },
    { name: 'axes', el: 'div', parent: 'root', description: 'Vertical stack of axis rows, 12px gap.' },
    { name: 'axis', el: 'div', parent: 'axes', description: 'One axis: grid 44px, 1fr, 56px, 8px gap, items centered, 32px high (the ruler is 30px).' },
    { name: 'axis-tag', el: 'span', parent: 'axis', description: 'Four-letter axis tag ("wght", "opsz"), mono, secondary.' },
    { name: 'axis-slider', el: 'any', parent: 'axis', description: 'Slider variant ruler (30px high, tick marks, accent line thumb), min / max of the axis (200–800 weight, 6–72 optical size), aria-label like "Weight axis".' },
    { name: 'axis-field', el: 'any', parent: 'axis', description: 'NumberField without a label or unit, 56px, aria-label "Weight axis" / "Optical size axis"; kept in sync with the slider. Disabled passes NumberField disabled (disabled fill and text), not locked.' },
  ],
  states: {
    disabled: { props: { disabled: true } },
  },
  variants: {
    radius: { values: ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'full'], default: 'lg', description: 'Corner radius of the sample stage.' },
  },
  props: {
    radius: { type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'", default: 'lg', description: 'Corner radius of the sample stage.' },
    sample: { type: 'ReactNode', default: 'Quiet glass, 0.5 fl oz', description: 'Sample text.' },
    cssFamily: { type: 'string', description: 'font-family of the sample (data), e.g. "Newsreader, serif".' },
    axes: { type: '{ tag: string; label: string; min: number; max: number }[]', required: true, description: 'Variable axes of the font. label names the axis for assistive tech ("Weight", "Optical size").' },
    value: { type: '{ axes: Record<string, number> }', description: 'Controlled axis values.' },
    defaultValue: { type: '{ axes: Record<string, number> }', default: { axes: { wght: 600, opsz: 36 } }, description: 'Uncontrolled initial value: the specimen axes.' },
    disabled: { type: 'boolean', default: false, description: 'Disables the controls: the sliders, the axis fields (NumberField disabled: disabled fill and text, not the locked look). Colour, not opacity.' },
  },
  events: {
    onValueChange: { payload: '{ axes: Record<string, number> }', when: 'an axis changes' },
  },
  styles: [
    { slot: 'root', expect: { gap: 16 } },
    { slot: 'stage', expect: { bg: 'surface', edge: 'border', radius: 'lg', padX: 16, padY: 24 } },
    { slot: 'sample', expect: { fg: 'text', text: 'stat' }, note: 'Specimen 30px / 34.5px, tracking −0.02em, weight from the wght axis; stat is 30px / 34px / 600 with −0.035em tracking, so weight and tracking are overridden by the axis values and font-variation-settings.' },
    { slot: 'axes', expect: { gap: 12 } },
    { slot: 'axis', expect: { gap: 8, height: 'control-lg' } },
    { slot: 'axis-tag', expect: { fg: 'text.secondary', text: 'code-sm' } },
    { slot: 'axis-field', expect: { width: 'size-axis-field-w' } },
  ],
  behavior: {
    keyboard: { Tab: 'slider, then field, per axis', 'Arrow keys': 'on an axis slider: ± one step (Shift: ten)' },
    pointer: ['dragging an axis slider updates the field and the sample live; typing a value in the field moves the slider'],
    scenarios: [
    ],
  },
  a11y: {
    labelRequired: true,
    minHit: 24,
    notes: ['Each axis slider has an aria-label ("Weight axis") shared with its field.', 'The sample is decorative: it repeats text that already exists in the preview; mark it aria-hidden or give it a role="img" label.'],
  },
  policies: ['P4', 'P6'],
  composition: { uses: ['slider', 'number-field'] },
  examples: [
    { id: 'variable-axes-and-opentype', title: 'Variable axes', doc: 'typography-controls#variable-axes-and-opentype' },
  ],
  usage: [
    'No tone, variant, shadow or size: the part has one design; radius shapes the stage.',
    'Example reproduces the section (14px stack): the stage with "Quiet glass, 0.5 fl oz" in Newsreader at wght 600 / opsz 36; two axis rows (wght 200–800 at 600, opsz 6–72 at 36, each with a 56px field).',
    'Fixture contract: render(props) renders the default value (two axes, wght 600 and opsz 36).',
    'The sample font is data. P4 note: the sample is set in the user font, not in one of the system voices; it is a specimen of the document text, so it carries no font-voice class.',
    'Token size-axis-field-w now exists; the 26px chip height is size-chip-h.',
  ],
});
