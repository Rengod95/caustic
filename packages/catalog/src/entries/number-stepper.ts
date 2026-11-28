import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'number-stepper',
  intent: 'A numeric field with − and + buttons around a centred value: a form quantity, or with the percent format the canvas zoom. step sets what each press changes.',
  roles: ['input.number', 'canvas.control'],
  alsoFits: ['action.group'],
  placement: ['form', 'toolbar', 'canvas', 'titlebar', 'inline'],
  keywords: ['stepper', 'quantity', 'plus minus', 'increment', 'spinner', 'zoom', 'zoom level', 'magnification', 'scale'],
  pairs: ['field', 'floating-bar', 'menu', 'button'],
  consider: [
    { id: 'number-field', when: 'the value is scrubbed or typed in an inspector and buttons are not needed (a percent there is suffix="%")' },
    { id: 'slider', when: 'the scale is set by dragging across a range' },
  ],
  guidance: [
    'Pass min and max so the button at the limit disables. Pass step for the amount of each press (5, 0.1, 0.25); decimals stay exact.',
    'For zoom, pass parsePercent and formatPercent as parse and formatValue, name the buttons with decrementLabel and incrementLabel, and use ghost in a FloatingBar.',
    'For a selection whose values differ pass value null and a placeholder; for a write in flight pass readOnly.',
    'A Fit or presets menu for zoom is your own Menu opened from a button next to the stepper.',
  ],
  category: 'inspector',
  keyboard: {
    ArrowUp: '+step',
    ArrowDown: '−step',
    'Shift+Arrow': '×10',
    Enter: 'commit',
    Escape: 'revert',
  },
  pointer: [
    'click a button: one step',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'The input is a spinbutton named by Field (or aria-label). The buttons are named by decrementLabel and incrementLabel (default Decrease and Increase) and stay out of the tab order: the arrow keys step.',
      'aria-invalid is always written: "true" while the text is an invalid draft or invalid is set, "false" otherwise.',
      'reserved sets aria-busy="true" and keeps the input focusable (aria-readonly="true"); disabled uses the native disabled attribute.',
    ],
  },
  props: {
    tone: 'Status colour. States win over it.',
    variant: 'Field emphasis; unset is outline (NumberField is soft).',
    size: 'Field height 32 · 36 · 40 · 44; − and + are as wide as the field is tall; the centred input is 48 / 64 / 64 / 80 wide. Type: xs small, sm and md body, lg prose.',
    value: 'Controlled value.',
    defaultValue: 'Uncontrolled initial value. An empty stepper starts stepping from min.',
    step: 'What each − and + press (and each arrow key) adds or takes away: 1 by default, any positive number (5, 0.1, 0.25). A decimal step keeps exact decimals (0.1 + 0.2 reads 0.3) and the result stays inside min and max; the button at a limit is disabled. Shift ×10, Alt ×0.1 on the arrow keys.',
    min: 'Lower clamp; disables the decrement button at the limit.',
    max: 'Upper clamp; disables the increment button at the limit.',
    parse: 'Text to value (null = syntax error). parsePercent reads "64%" as 64.',
    formatValue: 'Value to text. formatPercent writes 64 as "64%".',
    commitMode: 'live: a typed value is clamped on Enter or blur. release: typed text is a draft that is reported and never clamped or dropped.',
    mixed: 'Differing multi-selection values: the input shows mixedLabel.',
    mixedLabel: 'Text shown (as placeholder) while mixed is true. Required whenever mixed can be true; no built-in default.',
    reserved: 'A write is in flight or another window holds the field: read-only, focusable, aria-busy; the buttons are disabled.',
    disabled: 'Disables the input and the buttons: disabled fill, edge and text.',
    invalid: 'Danger edge; dropped while disabled.',
    decrementLabel: 'aria-label of the minus button. Pass a translated or specific text (for example "Zoom out").',
    incrementLabel: 'aria-label of the plus button.',
  },
  events: {
    onValueChange: 'a button or arrow step, or a committed edit changes the value',
    onDraftChange: 'the text changes by typing, paste or Escape, and when a commit clears it (as NumberField).',
  },
  variants: {
    tone: 'Status colour: the wash of soft and subtle, the edge of solid, subtle and outline. States win over it.',
    variant: 'Field emphasis. outline (default) = surface face with a 1px edge, the form field. subtle = the tone fill plus a 1px tone edge. soft = the tone fill, no edge. solid = raised face with an edge. ghost = no face or edge until focus, for use inside a FloatingBar.',
  },
});
