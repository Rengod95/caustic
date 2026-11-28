import { defineEntry, type CatalogEntryInput } from '../schema.ts';

const entry: CatalogEntryInput = defineEntry({
  id: 'well-card',
  intent: 'The double-bezel card: a shell with a lighter title, an inner panel for one figure, chart or short list, and a footer, with the two faces in opposite colours.',
  roles: ['layout.container'],
  alsoFits: ['display.metric'],
  placement: ['page', 'stage', 'end', 'start', 'card'],
  keywords: ['well', 'double bezel', 'sunken panel', 'figure panel', 'usage panel', 'inset panel'],
  pairs: ['card', 'badge', 'icon-button', 'progress'],
  consider: [
    { id: 'card', when: 'the content is general and needs no sunken panel' },
  ],
  guidance: [
    'Title and meta go in WellCardHeader, the content in one WellCardPanel, notes in WellCardFooter.',
    'The shell is the surface and the panel the sunken face by default; variant soft swaps them, outline draws an edge on the shell. Use flush on the panel for rows.',
  ],
  category: 'card',
  pointer: [
    'WellCard is static: it takes no pointer action',
  ],
  a11y: {
    labelRequired: false,
    notes: [
      'WellCard is a static container, not a landmark. Give its CardTitle as="h3" only when it should appear in the outline.',
      'Do not put an onClick on WellCard; the panel may hold its own controls (a row button, a link).',
    ],
  },
  props: {
    variant: 'The faces of the shell and the panel.',
    radius: 'Shell corner radius (radius token).',
    shadow: 'Shell elevation (elevation token).',
    size: 'Bezel, paddings and type together: bezel 2 / 3 / 4 / 6, panel padding 8 / 10 / 12 / 16.',
    flush: 'WellCardPanel: no padding and no gap; list rows run to the panel line and the panel clips them.',
    children: 'WellCardHeader, WellCardPanel and WellCardFooter.',
  },
  variants: {
    variant: 'The faces. surface: the shell is the surface with the 1px inside line, the panel is surface-muted with no border. soft: the shell is surface-muted without an edge, the panel is the surface. outline: no shell fill, a 1px edge (border) on the shell, the panel is surface-muted.',
    radius: 'Shell corner radius by radius token. The panel radius follows (shell radius less the bezel, never below 0).',
    shadow: 'Shell elevation. An elevation replaces the resting line of the surface variant (one depth cue).',
  },
});
export default entry;
