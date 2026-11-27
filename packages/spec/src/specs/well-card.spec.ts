import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'well-card',
  name: 'WellCard',
  category: 'card',
  status: 'ready',
  purpose: 'The double bezel: an outer shell with an inner surface panel that holds the content (a figure, a chart, a short list), a lighter title above the panel and a footer under it, all sitting on the shell.',
  description: 'The shell is surface-muted with a 4px bezel and no gap: the header, the panel and the footer sit directly on it. The panel is the card surface with a 1px inside line and a radius concentric with the shell (the shell radius less the bezel). The title is one step lighter than text, so the figure in the panel leads. A status tone washes the shell and draws its ring.',
  role: null,
  slots: [
    { name: 'root', el: 'div', description: 'The shell: flex column, surface-muted, radius md, a 4px bezel (size steps it 2 / 3 / 4 / 6), no gap. Neutral has the 1px inside line (shadow-edge). data-size carries the bezel.' },
    { name: 'header', el: 'div', parent: 'root', description: 'Row on the shell, centred, 12px gap, padding 10 12 12. Holds a CardTitle (flexible, text-secondary) and optionally a CardMeta, CardTrailing or Badge.' },
    { name: 'panel', el: 'div', parent: 'root', description: 'The inner surface panel holding the content: a body grid with a 10px gap, text-secondary, the surface fill with a 1px inside line, radius sm (the shell radius md less the 4px bezel).' },
    { name: 'footer', el: 'div', parent: 'root', required: false, description: 'Row on the shell, wraps, items centred, 8px gap, padding 10 12 8. Holds CardMeta lines and a CardSpacer.' },
  ],
  variants: {
    tone: { values: ['neutral', 'success', 'warning', 'danger', 'info'], default: 'neutral', description: 'Status colour of the shell. neutral keeps surface-muted with the line; a status tone takes its wash and its inside ring.' },
    radius: { values: ['none', 'xs', 'sm', 'md', 'lg', 'xl'], default: 'md', description: 'Shell corner radius by radius token. The panel stays concentric only at md; set the panel radius yourself for another shell radius.' },
    shadow: { values: ['none', 'sm', 'md', 'lg'], default: 'none', description: 'Shell elevation. An elevation replaces the resting line (one depth cue).' },
  },
  sizes: { values: ['xs', 'sm', 'md', 'lg'], default: 'md' },
  states: {},
  props: {
    tone: { type: "'neutral' | 'success' | 'warning' | 'danger' | 'info'", default: 'neutral', description: 'Status colour of the shell.' },
    radius: { type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'md', description: 'Shell corner radius (radius token).' },
    shadow: { type: "'none' | 'sm' | 'md' | 'lg'", default: 'none', description: 'Shell elevation (elevation token).' },
    size: { type: "'xs' | 'sm' | 'md' | 'lg'", default: 'md', description: 'The bezel around the panel: xs 2, sm 3, md 4, lg 6.' },
    children: { type: 'ReactNode', description: 'WellCardHeader, WellCardPanel and WellCardFooter.' },
  },
  events: {},
  styles: [
    { slot: 'root', expect: { bg: 'surface-muted', edge: 'border-subtle', radius: 'md', padX: 4, padY: 4, gap: 0, fg: 'text' }, note: 'The shell is surface-muted with a 4px bezel. No gap: the header, the panel and the footer sit on the shell.' },
    { slot: 'root', when: { tone: 'success' }, expect: { bg: 'success-wash', edge: 'success-edge' } },
    { slot: 'root', when: { size: 'lg' }, expect: { padX: 6, padY: 6 } },
    { slot: 'root', when: { size: 'xs' }, expect: { padX: 2, padY: 2 } },
    { slot: 'header', expect: { padX: 12, gap: 12 }, note: 'Block padding 10 above and 12 below (asymmetric; not asserted).' },
    { slot: 'panel', expect: { bg: 'surface', edge: 'border-subtle', radius: 'sm', padX: 'inset-regular-x', padY: 'inset-regular-y', gap: 10 }, note: 'Radius is md 14 less the 4px bezel = 10, so sm (8): concentric. One depth cue: the panel draws only the inset line.' },
    { slot: 'footer', expect: { padX: 12, gap: 8 }, note: 'Block padding 10 above and 8 below (asymmetric; not asserted).' },
  ],
  behavior: { keyboard: {}, pointer: ['WellCard is static: it takes no pointer action'], scenarios: [] },
  a11y: {
    minHit: 24,
    notes: [
      'WellCard is a static container, not a landmark. Give its CardTitle as="h3" only when it should appear in the outline.',
      'Do not put an onClick on WellCard; the panel may hold its own controls (a row button, a link).',
    ],
  },
  policies: ['P5', 'P6'],
  flags: { floating: false, agent: false, field: false, motionLoop: false, frost: false },
  composition: { uses: ['card', 'badge', 'button', 'icon-button'], radix: [] },
  examples: [
    { id: 'well-card', title: 'Well cards', doc: 'well-card#well-card' },
  ],
  usage: [
    'Use WellCard for one figure, one chart or one short list that should read as a sunken well on a page of cards; use Card for general content.',
    'Put the title and any meta in WellCardHeader (CardTitle, CardMeta, CardTrailing), the content in one WellCardPanel and notes in WellCardFooter. Bleed list rows inside the panel with a negative inline margin equal to the panel inset.',
    'Keep the default size md. Step to sm or xs only in a dense side panel; lg for a hero figure.',
    'A shadow replaces the resting line, so set it only for a well that floats above the page.',
  ],
});
