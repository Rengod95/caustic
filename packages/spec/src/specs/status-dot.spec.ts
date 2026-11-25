import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'status-dot',
  name: 'StatusDot',
  category: 'primitive',
  status: 'ready',
  purpose: 'A small status mark followed by its words: a state in a table cell, a status bar cell or a runtime row. The mark is a 12px DotOrb in the tone colour, still unless the state is live; it is never a solid disc or a ring. The label is quiet secondary text. Lighter than a Badge, which draws a whole pill.',
  role: null,
  slots: [
    { name: 'root', el: 'span', description: 'Inline flex row, items centred, 6px gap, nowrap. Carries data-tone.' },
    { name: 'dot', el: 'span', parent: 'root', description: '12px wrapper (aria-hidden, carries data-tone) around a DotOrb in the tone colour. The orb is a still frame unless live is set. No solid disc and no ring: D6 draws every status dot as an orb.' },
    { name: 'label', el: 'span', parent: 'root', description: 'The state in words: body (13/18), text.secondary in every tone.' },
  ],
  variants: {
    tone: { values: ['neutral', 'success', 'warning', 'danger', 'info'], default: 'neutral', description: 'Colour of the mark only. neutral maps to DotOrb tone ink (greyscale, no colour class). success, warning, danger and info map to the DotOrb tone of the same name, each in its one hue (text-success, text-warning, text-danger, text-info). The label stays text.secondary.' },
  },
  states: {},
  props: {
    tone: { type: "'neutral' | 'success' | 'warning' | 'danger' | 'info'", default: 'neutral', description: 'Colour of the mark. neutral is the ink orb; the status tones colour it.' },
    status: { type: 'StatusWord', description: 'A status word (ready, connected, confirmed, valid, expiring, needs-key, rejected, expired, unavailable, running, off ...). The tone comes from the exported toneMap; an explicit tone wins. toneMap, statusToneOf, StatusTone and StatusWord are exported from the same module so apps keep no copy of their own.' },
    label: { type: 'ReactNode', required: true, description: 'The state in words, e.g. "On" or "On · 2 failures".' },
    live: { type: 'boolean', default: false, description: 'The state is in progress or happening now, so the orb moves (slowly; a still frame under reduced motion). Leave it unset for a status that is only information.' },
  },
  styles: [
    { slot: 'root', expect: { gap: 6 } },
    { slot: 'dot', expect: { width: 12, height: 12 }, note: 'A 12px DotOrb box. No ring and no solid disc.' },
    { slot: 'dot', when: { tone: 'success' }, expect: { fg: 'success' }, note: 'The orb reads this text colour as its one hue.' },
    { slot: 'dot', when: { tone: 'warning' }, expect: { fg: 'warning' } },
    { slot: 'dot', when: { tone: 'danger' }, expect: { fg: 'danger' } },
    { slot: 'dot', when: { tone: 'info' }, expect: { fg: 'info' } },
    { slot: 'label', expect: { fg: 'text-secondary', text: 'body' } },
    { slot: 'label', when: { tone: 'danger' }, expect: { fg: 'text-secondary' }, note: 'The tone never reaches the text.' },
  ],
  behavior: {
    scenarios: [
      { name: 'tone is reflected', props: { tone: 'warning' }, steps: [], expect: [{ slot: 'root', attr: { 'data-tone': 'warning' } }, { slot: 'dot', attr: { 'data-tone': 'warning' } }] },
      { name: 'mark is decorative', steps: [], expect: [{ slot: 'dot', attr: { 'aria-hidden': 'true' } }] },
    ],
  },
  a11y: { labelRequired: false, notes: ['The state is the label text; the orb is decorative (aria-hidden), so colour alone never carries it.'] },
  policies: ['P6'],
  flags: {},
  examples: [],
  usage: [
    'Use StatusDot for a state beside other cells: a table status column, a status bar cell or a runtime row.',
    'Use Badge instead when the state is the focus of its row and needs a whole pill.',
    'Use the status prop with a state word, or the exported toneMap / statusToneOf, instead of keeping a private word-to-tone map in the app.',
    'Put the whole state in the label ("On · 2 failures"); the tone only repeats it.',
    'Pick the tone by meaning: success, warning, danger or info. Use neutral for a quiet or idle state.',
    'The mark is a still orb: a status is information, not activity. Set live only while the state is in progress, so the orb moves.',
    'Do not draw a solid dot or a ring for status, and do not rely on the colour alone.',
  ],
});
