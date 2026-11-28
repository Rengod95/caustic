import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'corner-radius',
  intent: 'Edit the corner radius of a shape: one value, corner smoothing, and four independent corners behind a toggle.',
  roles: ['property.editor', 'input.number'],
  placement: ['inspector'],
  keywords: ['border radius', 'rounded corners', 'squircle', 'smoothing', 'corner shape'],
  pairs: ['position-size', 'side-panel', 'stroke-editor'],
  consider: [
    { id: 'number-field', when: 'a single radius value is all that is needed' },
  ],
  guidance: [
    'Typing the main radius sets all four corners; mark it mixed while the corners differ.',
  ],
  category: 'inspector',
  keyboard: {
    Tab: 'radius, smoothing, independent, then the four corner fields in DOM order',
    'ArrowUp / ArrowDown': 'step the focused field (Shift ×10)',
  },
  pointer: [
    'scrub any label horizontally',
    'pressing the independent toggle shows or hides the corner grid; the preview switches between one radius and four',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Each field has an aria-label; the glyphs are aria-hidden.',
      'The corner grid is added to the tab order only while shown.',
    ],
  },
  props: {
    smoothing: 'false drops the smoothing field and the smoothing of the preview, for shapes that only have a radius; the radius field then takes the row with the toggle.',
    unit: 'Suffix of the radius and corner fields; null for none.',
    size: 'Common prop. Stack gap of the root: xs 8, sm 12, md 14 (today), lg 16. The NumberFields and the toggle keep their own control size (smallest sensible effect for a composition).',
    invalid: 'K2e: fields the owner marks invalid (a rejected commit, a bound value that needs explicit local intent). Sets aria-invalid="true", data-invalid and the danger edge on that field only; its draft and value stay. Independent of a rejection the part tracks itself through onFieldCommit returning false.',
    describedBy: 'K2e: id of the owner error or hint text per field (aria-describedby on the field input).',
    limits: 'K2e: per-field range and step from the owner (a size is 0 or more, letter spacing steps 0.1). Defaults are the specimen values. A typed value outside the range is a range draft error in release mode and is clamped in live mode.',
    children: 'K2e: extra owner rows appended after the corner grid (polygon points, star inner radius, arcs), spaced by the same gap (a details popover trigger, size limits, points, arcs, a transform matrix). They are outside every field contract and render nothing by default.',
    value: 'Controlled value. radius is the all-corners value; corners holds the four individual values.',
    defaultValue: 'Uncontrolled initial value; the default is the specimen state.',
    independent: 'Controlled independent-corners state.',
    defaultIndependent: 'Uncontrolled initial state. The specimen starts with true.',
    preview: 'Shows the preview stage above the fields.',
    disabled: 'true disables every control; a record disables the named fields.',
    commitMode: 'live (default): the behavior before K2d. release: the NumberField value model for every numeric field of this part, and one commit per continuous gesture.',
    mixed: 'Fields whose selection values differ; each shows labels.mixed in place of a value (text fields as placeholder, toggles with aria-pressed "mixed", selects as the select value) and never a substituted first value.',
    reserved: 'Fields that are being written or held by another window: read-only, aria-busy="true", data-reserved, focus and draft kept, no event while reserved.',
    labels: 'Every accessible name and the mixed text; no English default. The aria-labels of the six fields and the toggle are radius, smoothing, independent, topLeft, topRight, bottomLeft and bottomRight; mixed is the mixed placeholder.',
  },
  events: {
    onFieldFocus: 'K2e: focus enters a field, or a scrub or drag starts on its label (NumberField onScrubStart). The owner acquires that field reservation here. Not raised while the field is reserved or disabled.',
    onFieldBlur: 'K2e: focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it, so the owner keeps the reservation and the selection guard.',
    onFieldCommit: 'K2e: exactly one field commits (valid Enter or blur, release of a scrub, an arrow step, a discrete choice). Raised before onValueChange. The handler may return false to reject: the part keeps the draft, marks that field invalid until the next edit, Escape or a new value prop, shows the value prop again for a discrete control, and does not raise onValueChange.',
    onDraftChange: 'a numeric field text changes (NumberField contract: error empty, syntax or range, dirty while it differs from the committed value). field names the field.',
    onPreviewChange: 'commitMode release only: a scrub or drag gesture is in progress, with the value being previewed (not a commit); null when it ends or Escape cancels it. onValueChange follows once on release. The preview stage follows it, so the shape is seen while scrubbing.',
    onValueChange: 'any field commits; changing radius sets all four corners to the same value',
    onIndependentChange: 'the toggle is pressed',
  },
});
