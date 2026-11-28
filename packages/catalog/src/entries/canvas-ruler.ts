import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'canvas-ruler',
  intent: 'The measuring strips along the top and left of the canvas, with the range of the current selection.',
  roles: ['canvas.annotation'],
  alsoFits: ['canvas.control'],
  placement: ['canvas', 'stage'],
  keywords: ['rulers', 'measure', 'tick marks', 'scale', 'coordinates'],
  pairs: ['canvas-guide', 'canvas-selection'],
  consider: [
    { id: 'canvas-guide', when: 'a distance or alignment between objects is shown across the canvas' },
  ],
  guidance: [
    'Render three: a horizontal strip, a vertical strip and the corner block where they meet.',
  ],
  category: 'canvas',
  a11y: {
    labelRequired: false,
    notes: [
      'Decorative: the rulers are drawn for sighted pointer users and are aria-hidden. Exact positions and sizes are available in the inspector.',
    ],
  },
  props: {
    orientation: 'Which strip.',
    tone: 'Selection band colour. accent = canvas.selection.',
    variant: 'Selection band emphasis.',
    radius: 'Root corner radius (radius token). Unset keeps its own radius.',
    shadow: 'Root elevation (elevation token). Unset keeps its own shadow.',
    size: 'Strip thickness: xs 16, sm 18 (control-compact-xs), md 20 (control-xs), lg 24 (control-sm). The strips start past a corner block of the same size, so render all three rulers with one size.',
    marks: 'Labels and their positions along the strip, in px from its start. Ticks are drawn by the strip itself: a 5px tick every 10px and a 9px tick every 100px.',
    band: 'Selection range in px along the strip. startLabel / endLabel are the selection\'s start and end values in canvas units (the host computes them, e.g. "258" and "438"); each renders a band-label.',
  },
  variants: {
    orientation: 'Which strip.',
    tone: 'Colour of the selection band lines: accent = canvas.selection; other tones use their graphic slot. The strip itself stays neutral.',
    variant: 'Band emphasis: soft = tint + end lines (default); outline = lines only; ghost = tint only; solid = 2px lines.',
    radius: 'Corner radius of the strip; none (its own) draws square ends.',
    shadow: 'Root elevation by elevation token; none is its own.',
  },
});
