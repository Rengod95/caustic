import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'number-stepper',
  intent: 'A numeric field with − and + buttons around a centred value: a form quantity, or with the percent format the canvas zoom.',
  roles: ['input.number', 'canvas.control'],
  alsoFits: ['action.group'],
  placement: ['form', 'toolbar', 'canvas', 'titlebar', 'inline'],
  keywords: ['stepper', 'quantity', 'plus minus', 'increment', 'spinner', 'zoom', 'zoom level', 'magnification', 'scale'],
  pairs: ['field', 'floating-bar', 'menu', 'button'],
  consider: [
    { id: 'number-field', when: 'the value is scrubbed or typed in an inspector and buttons are not needed' },
    { id: 'percent-field', when: 'a percent is typed without buttons' },
    { id: 'slider', when: 'the scale is set by dragging across a range' },
  ],
  guidance: [
    'Pass min and max so the button at the limit disables.',
    'For zoom, pass parsePercent and formatPercent as parse and formatValue, name the buttons with decrementLabel and incrementLabel, and use ghost in a FloatingBar.',
    'A Fit or presets menu for zoom is your own Menu opened from a button next to the stepper.',
  ],
});
