import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'well-card',
  intent: 'A double-bezel well: a shell with a lighter title, an inner panel for one figure, chart or short list, and a footer.',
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
    'The shell is surface-muted; the panel is the card surface with the inside line.',
  ],
});
