import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'dot-orb',
  name: 'DotOrb',
  category: 'primitive',
  status: 'ready',
  purpose: 'The single mark for working, thinking, live and status in Caustic (FOUNDATION D6): a small dotted orb drawn on a canvas, never a solid disc, ring, spectrum, rim or glow.',
  description: 'The orb is drawn on a canvas in the thinking-orbs family. The state gives its motion, the tone its colour and the size its slot. tone, state, size and kind are required props in code; the variant defaults are the values the docs Playground starts from.',
  role: null,
  slots: [
    { name: 'root', el: 'canvas', description: 'The orb: a square canvas of 12, 14 or 20 CSS px. Carries data-slot dot-orb, data-tone and data-live, and is aria-hidden. It moves only while live and under the attention cap; otherwise it shows one still frame.' },
  ],
  variants: {
    tone: {
      values: ['ink', 'success', 'warning', 'danger', 'info', 'current'],
      default: 'ink',
      description: 'ink is neutral grey, for working and thinking. success, warning, danger and info take one hue from the text colour around the orb: set text-success, text-warning, text-danger or text-info on that element. current inherits the text colour, for an orb on a solid fill. The amber-to-coral warm tone is deprecated and not in this spec.',
    },
    state: {
      values: ['working', 'searching', 'solving', 'listening', 'connecting', 'weaving', 'composing', 'breathing', 'shaping'],
      default: 'working',
      description: 'The motion pattern. working is work in progress. connecting is a progress or connection wait (ProgressOrb uses it). listening is the quiet status pose (StatusDot uses it). searching, solving, weaving, composing and shaping each suit one kind of work. breathing is a slow ambient pose for idle use.',
    },
    kind: {
      values: ['mark', 'progress'],
      default: 'mark',
      description: 'The attention cap the orb counts against while it moves: at most 3 moving mark orbs and 8 moving progress orbs on the page. Orbs past the cap show one still frame.',
    },
  },
  sizes: { values: ['12', '14', '20'], default: '14' },
  states: {},
  props: {
    state: { type: "'working' | 'searching' | 'solving' | 'listening' | 'connecting' | 'weaving' | 'composing' | 'breathing' | 'shaping'", required: true, description: 'The motion pattern (OrbState). Required in code; the Playground starts from working.' },
    tone: { type: "'ink' | 'success' | 'warning' | 'danger' | 'info' | 'current'", required: true, description: 'Colour. Required in code; the Playground starts from ink. Status tones read the text colour of the element around the orb.' },
    size: { type: '12 | 14 | 20', required: true, description: 'Canvas size in CSS px. 12 and 14 are icon slots; 20 is the inline text size. Required in code.' },
    kind: { type: "'mark' | 'progress'", required: true, description: 'The attention cap this orb counts against while it moves. Required in code; the Playground starts from mark.' },
    live: { type: 'boolean', default: true, description: 'false draws one still frame from the start. Reduced motion and orbs past the attention cap also show a still frame.' },
    className: { type: 'string', description: 'Extra classes on the canvas. For a status tone, set the colour class on the element around the orb, or here.' },
  },
  styles: [
    { slot: 'root', when: { size: '12' }, expect: { width: 12, height: 12 }, note: 'Icon slot for dense rows and stats.' },
    { slot: 'root', when: { size: '14' }, expect: { width: 14, height: 14 }, note: 'Default icon slot.' },
    { slot: 'root', when: { size: '20' }, expect: { width: 20, height: 20 }, note: 'Inline text size, beside body text.' },
  ],
  behavior: {
    scenarios: [
      { name: 'tone is reflected', props: { tone: 'warning' }, steps: [], expect: [{ slot: 'root', attr: { 'data-tone': 'warning' } }] },
      { name: 'mark is decorative', steps: [], expect: [{ slot: 'root', attr: { 'aria-hidden': 'true' } }] },
      { name: 'a still orb is not live', props: { live: false }, steps: [], expect: [{ slot: 'root', attr: { 'data-live': 'false' } }] },
    ],
  },
  a11y: {
    labelRequired: false,
    attrs: { root: ['aria-hidden'] },
    notes: [
      'The canvas is aria-hidden. Name the meaning in text next to it, as visible text or sr-only text, for example the state in words.',
      'Reduced motion stops the orb on one still frame. Orbs past the attention cap do the same.',
      'Colour never carries the state alone: the words beside the orb say it.',
    ],
  },
  policies: ['P8'],
  flags: { motionLoop: true },
  composition: { uses: [] },
  examples: [],
  usage: [
    'DotOrb is the one mark for working, thinking, live and status (D6). Do not draw a solid dot, a ring, a spinner or a glow for the same job.',
    'Use tone ink for working and thinking. For a status, use success, warning, danger or info and set its text colour class on the element around the orb.',
    'For a status with words beside it, use StatusDot, which wraps a 12 px DotOrb and its label.',
    'Size 12 in dense rows, 14 in the default icon slot, and 20 beside body text.',
    'Set live to false for a finished or informational mark, so it draws one still frame.',
    'Reduced motion and orbs past the attention cap show a still frame on their own. Do not add a motion switch.',
    'For a measured bar or ring, use Progress. For a loading placeholder, use Skeleton.',
  ],
});
