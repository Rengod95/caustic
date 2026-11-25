import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'status-dot',
  name: 'StatusDot',
  category: 'primitive',
  status: 'ready',
  purpose: 'A small status mark followed by its words: a state in a table cell, a status bar cell or a runtime row. The mark is a ring in the tone colour, never a solid disc; the label is quiet secondary text. Lighter than a Badge, which draws a whole pill.',
  role: null,
  slots: [
    { name: 'root', el: 'span', description: 'Inline flex row, items centred, 6px gap, nowrap. Carries data-tone.' },
    { name: 'dot', el: 'span', parent: 'root', description: 'A 6px ring (aria-hidden) with a 1.5px stroke in the tone colour (text.tertiary for neutral). Status marks are orbs in 2.0, so there is no solid disc. It never carries the meaning alone.' },
    { name: 'label', el: 'span', parent: 'root', description: 'The state in words: body (13/18), text.secondary in every tone.' },
  ],
  variants: {
    tone: { values: ['neutral', 'success', 'warning', 'danger', 'info'], default: 'neutral', description: 'Colour of the mark only: text.tertiary (neutral), success, warning, danger or info. The label stays text.secondary.' },
  },
  states: {},
  props: {
    tone: { type: "'neutral' | 'success' | 'warning' | 'danger' | 'info'", default: 'neutral', description: 'Colour of the mark.' },
    label: { type: 'ReactNode', required: true, description: 'The state in words, e.g. "On" or "On · 2 failures".' },
  },
  styles: [
    { slot: 'root', expect: { gap: 6 } },
    { slot: 'dot', expect: { border: 'text-tertiary', radius: 'full', height: 6, width: 6 }, note: 'A 1.5px ring, never a solid disc.' },
    { slot: 'dot', when: { tone: 'success' }, expect: { border: 'success' } },
    { slot: 'dot', when: { tone: 'warning' }, expect: { border: 'warning' } },
    { slot: 'dot', when: { tone: 'danger' }, expect: { border: 'danger' } },
    { slot: 'dot', when: { tone: 'info' }, expect: { border: 'info' } },
    { slot: 'label', expect: { fg: 'text-secondary', text: 'body' } },
    { slot: 'label', when: { tone: 'danger' }, expect: { fg: 'text-secondary' }, note: 'The tone never reaches the text.' },
  ],
  behavior: {
    scenarios: [
      { name: 'tone is reflected', props: { tone: 'warning' }, steps: [], expect: [{ slot: 'root', attr: { 'data-tone': 'warning' } }] },
    ],
  },
  a11y: { labelRequired: false, notes: ['The state is the label text; the mark is decorative (aria-hidden), so colour alone never carries it.'] },
  policies: ['P6'],
  flags: {},
  examples: [],
  usage: [
    'Use StatusDot for a state beside other cells: a table status column, a status bar cell or a runtime row.',
    'Use Badge instead when the state is the focus of its row and needs a whole pill.',
    'Put the whole state in the label ("On · 2 failures"); the tone only repeats it.',
    'Pick the tone by meaning: success, warning, danger or info. Use neutral for a quiet or idle state.',
    'The mark is a static ring. Do not draw a solid dot for status, and do not rely on the colour alone.',
  ],
});
