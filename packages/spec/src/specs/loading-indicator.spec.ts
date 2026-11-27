import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'loading-indicator',
  name: 'LoadingIndicator',
  category: 'data',
  status: 'ready',
  purpose: 'Shows that work is running when the amount is unknown: a bar with a fill sliding through it, or a compact ring (a dotted orb, the former Spinner). A different behaviour from Progress, so a different component. Ink by default.',
  role: 'progressbar',
  slots: [
    { name: 'root', el: 'div', role: 'progressbar', description: 'Bar: the track (fill-pressed, radius sm). Ring: the ring box (size), inline grid. No aria-valuenow: the amount is unknown. Named "Loading" unless label says otherwise.' },
    { name: 'fill', el: 'span', parent: 'root', required: false, description: 'Bar only: a 35% wide fill that slides through the track in the tone solid (ink by default). A ring holds a centred DotOrb (connecting, live) instead.' },
  ],
  variants: {
    layout: { values: ['bar', 'ring'], default: 'bar', description: 'bar = horizontal track with a sliding fill; ring = compact dotted orb for inline and control use.' },
    tone: { values: ['neutral', 'success', 'warning', 'danger', 'info'], default: 'neutral', description: 'Colour of the fill (bar) or the orb (ring). neutral is the ink: surface-inverse on a bar, the ink orb on a ring; each status tone takes its status solid.' },
  },
  sizes: { values: ['xs', 'sm', 'md', 'lg'], default: 'md' },
  states: {},
  props: {
    layout: { type: "'bar' | 'ring'", default: 'bar', description: 'Horizontal bar, or compact ring.' },
    tone: { type: "'neutral' | 'success' | 'warning' | 'danger' | 'info'", default: 'neutral', description: 'Fill or orb colour. neutral is the ink.' },
    size: { type: "'xs' | 'sm' | 'md' | 'lg'", default: 'md', description: 'Bar height: xs 2px, sm 4px, md size-progress-h (6px), lg 8px. Ring: xs icon-xs (12), sm icon-sm (14), md icon-lg (20), lg size-spinner-lg (28); the orb inside is xs 12, sm 14, md and lg 20.' },
    label: { type: 'string', default: 'Loading', description: 'Accessible name (aria-label).' },
    decorative: { type: 'boolean', default: false, description: 'aria-hidden with no role; use inside a control that already says it is busy (e.g. a loading Button).' },
  },
  styles: [
    { slot: 'root', expect: { bg: 'fill-pressed', radius: 'sm', height: 'size-progress-h' } },
    { slot: 'fill', expect: { bg: 'surface-inverse' } },
    { slot: 'fill', when: { tone: 'info' }, expect: { bg: 'info-solid' } },
    { slot: 'fill', when: { tone: 'danger' }, expect: { bg: 'danger-solid' } },
    { slot: 'root', when: { size: 'lg' }, expect: { height: 8 } },
    { slot: 'root', when: { layout: 'ring' }, expect: { radius: 'full', height: 'icon-lg', width: 'icon-lg' } },
    { slot: 'root', when: { layout: 'ring', size: 'xs' }, expect: { height: 'icon-xs', width: 'icon-xs' } },
    { slot: 'root', when: { layout: 'ring', size: 'sm' }, expect: { height: 'icon-sm', width: 'icon-sm' } },
    { slot: 'root', when: { layout: 'ring', size: 'lg' }, expect: { height: 'size-spinner-lg', width: 'size-spinner-lg' } },
    { slot: 'root', when: { layout: 'ring', tone: 'success' }, expect: { fg: 'success-solid' }, note: 'The orb reads its hue from this text colour.' },
  ],
  behavior: {
    scenarios: [
      { name: 'has no value', steps: [], expect: [{ attr: { 'aria-valuenow': null, role: 'progressbar' } }] },
      { name: 'ring has no value', props: { layout: 'ring' }, steps: [], expect: [{ attr: { 'aria-valuenow': null, 'data-layout': 'ring' } }] },
    ],
  },
  a11y: { labelRequired: false, notes: ['Named "Loading" unless label says otherwise; announce completion elsewhere.', 'Reduced motion holds the ring orb at a still frame.'] },
  policies: ['P6', 'P8'],
  flags: { motionLoop: true },
  examples: [{ id: 'loading-indicator-ring', title: 'Ring', doc: 'react#loading-indicator-ring' }],
  usage: [
    'Use LoadingIndicator when work is running and the amount is unknown. When you know how far it has gone, use Progress.',
    'Use layout="ring" where a bar does not fit: beside text, in a toolbar, or while a region loads.',
    'Keep the default neutral tone. Use a status tone only when the status is the point.',
    'Inside a control that already says it is busy (a loading Button), set decorative and let the control carry aria-busy.',
    'To report that work finished or failed, use Toast or Alert. The indicator alone does not say what happened.',
  ],
});
