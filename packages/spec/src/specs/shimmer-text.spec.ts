import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'shimmer-text',
  name: 'ShimmerText',
  category: 'primitive',
  status: 'ready',
  purpose: 'Quiet text with a soft band of light sweeping across it: the verb beside a working DotOrb ("Thinking", "Searching"). Ported from the Fresnel thinking line. Under reduced motion it is plain text.',
  role: null,
  slots: [
    { name: 'root', el: 'span', description: 'Inline-block text, text.tertiary, inheriting the surrounding type. Carries data-active.' },
    { name: 'band', el: 'span', parent: 'root', required: false, description: 'aria-hidden copy of the text laid over it, painted with a moving gradient clipped to the glyphs (text colour at the middle 20%, transparent elsewhere). Absent when not moving.' },
  ],
  variants: {},
  states: {},
  props: {
    children: { type: 'string', required: true, description: 'The words. A string, because the band repeats it.' },
    active: { type: 'boolean', default: true, description: 'false shows the plain text without the band (the work is done). Reduced motion does the same.' },
    className: { type: 'string', description: 'Extra classes on the root, e.g. a type role.' },
  },
  styles: [
    { slot: 'root', expect: { fg: 'text-tertiary' }, note: 'The type role comes from the surrounding text. One sweep takes 2200 ms (duration-shimmer), linear, repeating.' },
  ],
  behavior: {
    scenarios: [
      { name: 'moving by default', steps: [], expect: [{ slot: 'root', attr: { 'data-active': 'true' } }] },
      { name: 'finished is plain', props: { active: false }, steps: [], expect: [{ slot: 'root', attr: { 'data-active': 'false' } }] },
    ],
  },
  a11y: { labelRequired: false, notes: ['Screen readers read the text once; the band is aria-hidden.', 'Reduced motion (app setting or OS) shows plain text with no band.'] },
  policies: ['P8'],
  flags: { motionLoop: true },
  composition: { uses: [] },
  examples: [],
  usage: [
    'Use ShimmerText for the live verb next to a working DotOrb: "Thinking", "Searching", "Running tests".',
    'Set active to false when the work ends so the words stop moving; do not remove the text abruptly.',
    'Keep it to one short phrase on one line. For longer text or a loading block use Skeleton.',
    'Do not use it for status words (use the StatusDot icon beside the words) or for a measured wait (use Progress).',
    'It inherits type size and weight from the parent; set a type class through className.',
  ],
});
