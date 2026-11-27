import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'easing-curve',
  intent: 'Edit a cubic-bezier easing by dragging handles on a graph, with the duration in one field below it.',
  roles: ['property.editor'],
  alsoFits: ['display.data', 'input.number'],
  placement: ['inspector', 'overlay', 'end'],
  keywords: ['bezier', 'timing function', 'transition', 'animation curve', 'ease in out', 'cubic-bezier', 'motion'],
  pairs: ['motion-timeline', 'number-field', 'dialog'],
  consider: [
    { id: 'motion-timeline', when: 'timing several layers or keyframes over time' },
  ],
  guidance: [
    'About 360px tall (a 280px graph and one field); it never scrolls itself.',
  ],
});
