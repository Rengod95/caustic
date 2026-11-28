import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'auto-layout',
  intent: 'The auto-layout section of an inspector: flow, alignment, gap, distribution, wrap, padding, clip and grid tracks of a frame.',
  roles: ['property.panel', 'property.editor'],
  placement: ['inspector', 'end'],
  keywords: ['flexbox', 'stack layout', 'autolayout', 'spacing', 'padding', 'gap', 'frame layout', 'layout grid'],
  pairs: ['side-panel', 'position-size', 'constraints-control'],
  consider: [
    { id: 'alignment-pad', when: 'only the alignment pick is needed, not the whole layout section' },
    { id: 'grid-tracks', when: 'editing grid columns or rows outside a full layout section' },
  ],
  guidance: [
    'Place it inside an InspectorSection; it brings no heading or panel frame of its own.',
    'Rows it does not cover (justify, direction, reverse order) go in as children.',
  ],
  category: 'inspector',
  keyboard: {
    Tab: 'flow, pad, gap, distribution, wrap, padding mode, padding fields, clip, track list in reading order',
    'ArrowDown / ArrowUp (open choice list)': 'move focus to the next / previous option (wraps)',
    Escape: 'closes an open choice list',
  },
  pointer: [
    'choosing a flow redraws the preview: Horizontal = flex row, Vertical = flex column, Grid = wrapping row, Free = absolutely positioned children',
    'the pad moves children along both axes: for a row the pad column sets justify-content and the pad row sets align-items; for a column they swap',
    'the gap field changes the preview gap live as it is typed',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Flow items need aria-labels (Free, Horizontal, Vertical, Grid); the padding mode items are text.',
      'The preview is decorative (aria-hidden).',
      'Every composed control keeps its own accessible name; the section needs a heading from the host panel.',
    ],
  },
  props: {
    invalid: 'K2e: fields the owner marks invalid (a rejected commit, a bound value that needs explicit local intent). Sets aria-invalid="true", data-invalid and the danger edge on that field only; its draft and value stay. Independent of a rejection the part tracks itself through onFieldCommit returning false.',
    describedBy: 'K2e: id of the owner error or hint text per field (aria-describedby on the field input).',
    limits: 'K2e: per-field range and step from the owner (a size is 0 or more, letter spacing steps 0.1). Defaults are the specimen values. A typed value outside the range is a range draft error in release mode and is clamped in live mode.',
    children: 'K2e: extra owner rows appended at the end of the controls column (alignment details, direction, include stroke, reverse order, line gap), spaced by the same gap (a details popover trigger, size limits, points, arcs, a transform matrix). They are outside every field contract and render nothing by default.',
    value: 'Controlled layout. K2e: columnGap and rowGap, when present and flow is grid, replace the single gap field by two fields (Column gap, Row gap). align is an AlignmentPad value ("middle-left"). Padding is always four sides; the mode only decides how the fields edit it.',
    defaultValue: 'Uncontrolled initial layout; the default is the specimen state.',
    size: 'Spacing: the column gap 8 · 12 · 16 · 20 and the stack gap inside each column 6 · 8 · 12 · 16. The controls keep their own sizes.',
    preview: 'Shows the live preview above the tracks (docs and onboarding; the studio inspector omits it).',
    disabled: 'true disables every control (a non-container selection); a record disables the named fields. paddingTop to paddingLeft also name the fields of the all and axes modes (axes edits top and bottom, or left and right, together).',
    commitMode: 'live (default): the behavior before K2d. release: the NumberField value model for every numeric field of this part, and one commit per continuous gesture.',
    mixed: 'Fields whose selection values differ; each shows labels.mixed in place of a value (text fields as placeholder, toggles with aria-pressed "mixed", selects as the select value) and never a substituted first value. With a mixed paddingMode the padding fields are mixed too.',
    reserved: 'Fields that are being written or held by another window: read-only, aria-busy="true", data-reserved, focus and draft kept, no event while reserved.',
    labels: 'Every text and accessible name of the part and of the parts it composes (AlignmentPad: pad, padCells; GridTracks: tracksHeading, addTrack and the three index functions); no English default. The specimen values: Free, Horizontal, Vertical, Grid; Alignment; Gap; Packed, Space between; Wrap; Padding; All, Axes, Sides; Horizontal padding, Vertical padding; Clip content; Grid tracks; Add column; Track N; Mixed.',
  },
  events: {
    onFieldFocus: 'K2e: focus enters a field, or a scrub or drag starts on its label (NumberField onScrubStart). The owner acquires that field reservation here. Not raised while the field is reserved or disabled.',
    onFieldBlur: 'K2e: focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it, so the owner keeps the reservation and the selection guard.',
    onFieldCommit: 'K2e: exactly one field commits (valid Enter or blur, release of a scrub, an arrow step, a discrete choice). Raised before onValueChange. The handler may return false to reject: the part keeps the draft, marks that field invalid until the next edit, Escape or a new value prop, shows the value prop again for a discrete control, and does not raise onValueChange.',
    onDraftChange: 'a numeric field text changes (NumberField contract: error empty, syntax or range, dirty while it differs from the committed value). field names the field.',
    onPreviewChange: 'commitMode release only: a scrub or drag gesture is in progress, with the value being previewed (not a commit); null when it ends or Escape cancels it. onValueChange follows once on release. Only gap and the padding fields scrub; the pad, the segments, the select, the switches and the track list are discrete.',
    onValueChange: 'any control changes the layout; the payload is the whole value',
  },
});
