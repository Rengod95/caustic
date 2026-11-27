import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'canvas-selection',
  intent: 'The rects a person puts on the canvas: selection with handles, hover ring, marquee and shape being drawn.',
  roles: ['canvas.annotation'],
  alsoFits: ['canvas.control'],
  placement: ['canvas'],
  keywords: ['bounding box', 'transform handles', 'marquee', 'rubber band', 'hover outline', 'resize handles', 'size chip'],
  pairs: ['floating-bar', 'canvas-guide', 'canvas-ruler', 'canvas-hint'],
  consider: [
  ],
  guidance: [
    'Positions are px from a positioned host; give the host an explicit size, since every overlay is absolute.',
  ],
});
