import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'drawn-check',
  name: 'DrawnCheck',
  category: 'primitive',
  status: 'ready',
  purpose: 'A check mark that draws itself: with draw set, the stroke reveals left to right in 220 ms when a state turns on. The finished check shows at once under reduced motion.',
  role: null,
  slots: [
    { name: 'root', el: 'svg', description: 'The check: one path on the 24-unit grid, stroke currentColor, round caps and joins. Carries data-slot drawn-check and data-draw="true" while it draws. 1em square by default; size comes from className.' },
  ],
  variants: {},
  states: {},
  props: {
    draw: { type: 'boolean', required: true, description: 'Reveal the stroke now. Pass true only on the render where the state changes, so a check that is already there does not replay. false shows the finished check.' },
    strokeWidth: { type: 'number', default: 1.5, description: 'Stroke width in SVG units on the 24-unit grid. Bold callers pass a larger value: Checkbox passes 3.' },
    className: { type: 'string', description: 'Size and colour classes. Size with a size-* utility such as size-icon-md; the stroke follows the text colour.' },
  },
  styles: [
    { slot: 'root', expect: { width: '1em', height: '1em' }, note: 'Default 1em square. A size-* utility in className overrides it.' },
  ],
  behavior: {
    scenarios: [
      { name: 'draws when asked', props: { draw: true }, steps: [], expect: [{ slot: 'root', attr: { 'data-draw': 'true' } }] },
      { name: 'finished when not drawn', props: { draw: false }, steps: [], expect: [{ slot: 'root', attr: { 'data-draw': null } }] },
      { name: 'mark is decorative', steps: [], expect: [{ slot: 'root', attr: { 'aria-hidden': 'true' } }] },
    ],
  },
  a11y: {
    labelRequired: false,
    attrs: { root: ['aria-hidden'] },
    notes: [
      'Decorative: aria-hidden="true". The state it marks is named in text, such as the label of the checkbox. The check alone never carries the meaning.',
      'Under prefers-reduced-motion the finished check shows at once (the drawn-check CSS).',
    ],
  },
  policies: ['P8'],
  flags: { motionLoop: false },
  composition: { uses: [] },
  examples: [],
  usage: [
    'Use DrawnCheck for the check of an on state that the user changes, such as the mark inside Checkbox.',
    'Set draw only on the render where the state turns on, and leave it false otherwise, so an existing check does not replay.',
    'Set the size with a size-* utility in className. The default is 1em.',
    'The stroke follows the text colour (currentColor), so set the colour on the element around the check or in className.',
    'Pass a strokeWidth of 3 for a bold box, as Checkbox does. The default is 1.5.',
    'For a static check icon, use the icon set instead.',
  ],
});
