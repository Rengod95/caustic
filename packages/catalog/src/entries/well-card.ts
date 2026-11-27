import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'well-card',
  intent: 'The double-bezel card: a shell with a lighter title, an inner panel for one figure, chart or short list, and a footer, with the two faces in opposite colours.',
  roles: ['layout.container'],
  alsoFits: ['display.metric'],
  placement: ['page', 'stage', 'end', 'start', 'card'],
  keywords: ['well', 'double bezel', 'sunken panel', 'figure panel', 'usage panel', 'inset panel'],
  pairs: ['card', 'badge', 'icon-button', 'progress'],
  consider: [
    { id: 'card', when: 'the content is general and needs no sunken panel' },
    { id: 'card-stat', when: 'the panel is one KPI with a delta and a sparkline' },
  ],
  guidance: [
    'Title and meta go in WellCardHeader, the content in one WellCardPanel, notes in WellCardFooter.',
    'The shell is the surface and the panel the sunken face by default; variant soft swaps them, outline draws an edge on the shell. Use flush on the panel for rows.',
  ],
});
