import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'easing-curve',
  intent: 'Edit a cubic-bezier easing by dragging handles on a graph, with the four cubic-bezier control point fields and the duration below it.',
  roles: ['property.editor'],
  alsoFits: ['display.data', 'input.number'],
  placement: ['inspector', 'overlay', 'end'],
  keywords: ['bezier', 'timing function', 'transition', 'animation curve', 'ease in out', 'cubic-bezier', 'motion'],
  pairs: ['number-field', 'dialog'],
  consider: [
  ],
  guidance: [
    'About 360px tall (a 280px graph and one field); it never scrolls itself.',
  ],
  category: 'inspector',
  keyboard: {
    Tab: 'handle 1, handle 2, x1, y1, x2, y2, duration',
    'Arrow keys': 'on a handle: move 0.01 (Shift: 0.1); y may reach −0.4 and 1.4',
    Home: 'on a handle: x 0',
    End: 'on a handle: x 1',
  },
  pointer: [
    'drag a handle; x stays within 0–1, y within −0.4 to 1.4',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Handles are focusable with role="slider" and aria-valuetext "x 0.2, y 0.8".',
    ],
  },
  props: {
    size: 'Common prop. Stack gap of the root: xs 8, sm 12, md 14, lg 16. The graph and the field keep their own size.',
    invalid: 'K2e: fields the owner marks invalid (a rejected commit, a bound value that needs explicit local intent). Sets aria-invalid="true", data-invalid and the danger edge on that field only; its draft and value stay. Independent of a rejection the part tracks itself through onFieldCommit returning false.',
    describedBy: 'K2e: id of the owner error or hint text per field (aria-describedby on the field input).',
    limits: 'K2e: per-field range and step from the owner (a size is 0 or more, letter spacing steps 0.1). Defaults are the specimen values. A typed value outside the range is a range draft error in release mode and is clamped in live mode.',
    value: 'Controlled easing and duration in ms.',
    defaultValue: 'Uncontrolled initial value.',
    defaultBezier: 'Shorthand for the initial control points; the example uses (0.2, 0.8, 0.2, 1).',
    disabled: 'true disables the handles and the field; a record disables the named parts.',
    commitMode: 'live (default): every move is a commit. release: the NumberField value model for the duration, and one commit per continuous gesture. A handle drag previews while it moves and commits on release; keyboard nudges commit per key press.',
    mixed: 'Fields whose selection values differ; each shows labels.mixed in place of a value and never a substituted first value. A mixed bezier draws no handles and no curve; dragging on the graph creates one curve for the whole selection.',
    reserved: 'Fields that are being written or held by another window: read-only, aria-busy="true", data-reserved, focus and draft kept, no event while reserved.',
    labels: 'Every accessible name and the mixed text; no English default. The specimen values: "Easing curve", "Easing handle 1", "Easing handle 2", "x 0.2, y 0.8" through handleValueText, Duration, Mixed.',
  },
  events: {
    onFieldFocus: 'Focus enters a field, or a scrub or drag starts on its label. The owner acquires that field reservation here. Not raised while the field is reserved or disabled.',
    onFieldBlur: 'Focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it.',
    onFieldCommit: 'Exactly one field commits (valid Enter or blur, release of a scrub, an arrow step). Raised before onValueChange. The handler may return false to reject: the part keeps the draft, marks that field invalid until the next edit, and does not raise onValueChange.',
    onDraftChange: 'the duration text changes (NumberField contract).',
    onPreviewChange: 'commitMode release only: a scrub or drag gesture is in progress, with the value being previewed (not a commit); null when it ends or Escape cancels it. onValueChange follows once on release.',
    onValueChange: 'a handle is dragged or nudged, or the duration commits',
  },
});
