import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'color-tile',
  intent: 'Show a colour token as a swatch with its value and its contrast against white and black.',
  roles: ['display.token'],
  alsoFits: ['display.status', 'display.data'],
  placement: ['page', 'card', 'inspector'],
  keywords: ['swatch', 'color chip', 'palette', 'contrast check', 'wcag', 'color token'],
  pairs: ['alias-chain'],
  consider: [
    { id: 'color-well', when: 'people should pick or edit the colour' },
  ],
  guidance: [
    'Colours are runtime data passed as props, never as class names; tiles read best in a grid.',
  ],
});
