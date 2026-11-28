import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'canvas-guide',
  intent: 'Alignment aids over the canvas: smart and user guides, distance measurements and snap marks.',
  roles: ['canvas.annotation'],
  placement: ['canvas'],
  keywords: ['smart guides', 'snapping', 'redline', 'spacing', 'alignment line', 'measurement', 'distance'],
  pairs: ['canvas-ruler', 'canvas-selection'],
  consider: [
    { id: 'canvas-ruler', when: 'people need the scale along the canvas edge rather than a line across it' },
  ],
  guidance: [
    'Draw guides only while they apply (dragging, measuring); user guides stay until removed.',
  ],
  category: 'canvas',
  a11y: {
    labelRequired: false,
    notes: [
      'Decorative and aria-hidden; the measured distance is also a number in the inspector.',
      'Guide hairlines are 1px by design (not a pointer target); dragging a user guide is done from the ruler.',
    ],
  },
  props: {
    kind: 'Which aid.',
    orientation: 'Line direction.',
    rect: 'Position and length in px from the canvas host origin: { left, top, width | height }. Applied as CSS custom properties (not inline layout styles).',
    children: 'Measure only: the value text.',
    tone: 'Line colour family (neutral = the kind colour).',
    variant: 'Line colour step; ghost hides the line.',
    radius: 'Line box radius. Unset keeps full (round ends).',
    shadow: 'Line elevation. Unset keeps none.',
    size: 'Stroke: 1px up to md, 2px at lg (lines and measurements; the snap mark is unchanged).',
  },
  variants: {
    kind: 'smart = coral snap guide; user = iris guide placed by the person; measure = distance with a value label; snap = the mark at a snapped corner.',
    orientation: 'Line direction. Ignored for snap.',
    variant: 'Line colour step: solid = the kind\'s own colour in tone neutral, or the tone solid; soft = the tone border-strong; outline = the tone border (quieter); ghost = no line (a measurement keeps its caps and label).',
    tone: 'Colour family of the line, caps and snap cross. neutral keeps the kind colour (canvas.guide or canvas.guide-user) in the solid variant; P7 still holds: a person-placed guide should keep its own colour.',
    radius: 'Line box radius; default full (round line ends next to the round handles); none squares them.',
    shadow: 'Line elevation; default none.',
  },
});
