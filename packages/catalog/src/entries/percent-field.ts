import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'percent-field',
  intent: 'A numeric field for a percent value: the text reads "64%" inside the input, typed with or without the sign, from 0 to 100 by default.',
  roles: ['input.number', 'property.editor'],
  alsoFits: ['input.text'],
  placement: ['inspector', 'form', 'inline'],
  keywords: ['percent', 'percentage', 'opacity', 'alpha', 'scale', 'ratio'],
  pairs: ['number-field', 'slider', 'property-stack', 'number-stepper'],
  consider: [
    { id: 'number-field', when: 'the unit is shown after the input (px, °, ms) or the value is not a percent' },
    { id: 'number-stepper', when: 'the percent changes with − and + buttons, such as zoom' },
    { id: 'slider', when: 'the share is easier to judge by position than by number' },
  ],
  guidance: [
    'The value is the percent itself: 64 means "64%". Pass min and max for another range.',
  ],
});
