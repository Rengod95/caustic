import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'stroke-editor',
  intent: 'Edit a stroke: its paint, weight and position, dash pattern and line cap, and independent widths per side.',
  roles: ['property.editor'],
  alsoFits: ['property.panel'],
  placement: ['inspector'],
  keywords: ['border', 'outline', 'stroke width', 'dashed line', 'line cap', 'border width'],
  pairs: ['property-stack', 'paint-well', 'side-panel', 'corner-radius'],
  consider: [
    { id: 'property-stack', when: 'a layer carries several stroke paints in a list' },
  ],
  guidance: [
    'Stroke opacity and colour alpha are separate numbers; keep both apart in your model.',
  ],
  category: 'inspector',
  keyboard: {
    Tab: 'color, hex, opacity, weight, position, details, dash, gap, caps, join, layer opacity, miter limit, independent, side fields',
  },
  pointer: [
    'the dash and gap fields redraw the preview line live',
    'turning independent widths on shows the four side fields (values start from the weight); turning it off hides them',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'The cap and position segments are radio groups; icon-only cap items need aria-labels (Butt cap, Round cap, Arrow cap).',
      'The side fields are labelled Top / Left / Right / Bottom; the box is decorative (aria-hidden).',
    ],
  },
  props: {
    tone: 'Ink of the preview line and the side box.',
    variant: 'Section container (see variants).',
    radius: 'Container corner by radius token.',
    shadow: 'Container elevation by elevation token.',
    size: 'Gap between the three sections: 8 / 10 / 12 / 16px for xs / sm / md / lg; the rows inside a section keep 6px. The composed controls keep their xs size.',
    invalid: 'K2e: fields the owner marks invalid (a rejected commit, a bound value that needs explicit local intent). Sets aria-invalid="true", data-invalid and the danger edge on that field only; its draft and value stay. Independent of a rejection the part tracks itself through onFieldCommit returning false.',
    describedBy: 'K2e: id of the owner error or hint text per field (aria-describedby on the field input).',
    limits: 'K2e: per-field range and step from the owner (a size is 0 or more, letter spacing steps 0.1). Defaults are the specimen values. A typed value outside the range is a range draft error in release mode and is clamped in live mode.',
    children: 'K2e: extra owner rows appended after the independent widths block (the owner stroke geometry rows), spaced by the same gap (a details popover trigger, size limits, points, arcs, a transform matrix). They are outside every field contract and render nothing by default.',
    value: 'Controlled stroke.',
    defaultValue: 'Uncontrolled initial stroke (the specimen).',
    disabled: 'true disables every control; a record disables the named fields.',
    commitMode: 'live (default): the behavior before K2d. release: the NumberField value model for every numeric field of this part, and one commit per continuous gesture. The weight, dash, gap and side fields and the color paint well follow the release contract.',
    mixed: 'Fields whose selection values differ; each shows labels.mixed in place of a value (text fields as placeholder, toggles with aria-pressed "mixed", selects as the select value) and never a substituted first value.',
    reserved: 'Fields that are being written or held by another window: read-only, aria-busy="true", data-reserved, focus and draft kept, no event while reserved.',
    labels: 'Every text and accessible name of the part and of the PaintWell it composes (color); no English default. The specimen values: "Stroke color", "Stroke hex", "Opacity", Weight, In, Center, Out, "Stroke details", Dash, Gap, Butt cap, Round cap, Arrow cap, "Independent stroke widths", "Independent widths", Top, Left, Right, Bottom and the letters T, L, R, B.',
  },
  events: {
    onFieldFocus: 'K2e: focus enters a field, or a scrub or drag starts on its label (NumberField onScrubStart). The owner acquires that field reservation here. Not raised while the field is reserved or disabled.',
    onFieldBlur: 'K2e: focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it, so the owner keeps the reservation and the selection guard.',
    onFieldCommit: 'K2e: exactly one field commits (valid Enter or blur, release of a scrub, an arrow step, a discrete choice). Raised before onValueChange. The handler may return false to reject: the part keeps the draft, marks that field invalid until the next edit, Escape or a new value prop, shows the value prop again for a discrete control, and does not raise onValueChange.',
    onDraftChange: 'a numeric field text changes (NumberField contract: error empty, syntax or range, dirty while it differs from the committed value). field names the field. The color paint well drafts are forwarded with field color and the PaintWell payload under draft. K2e: the dashPattern field reports the comma list as text, value is number[] or null, error is empty, syntax or range (a negative length, or no length above 0).',
    onPreviewChange: 'commitMode release only: a scrub or drag gesture is in progress, with the value being previewed (not a commit); null when it ends or Escape cancels it. onValueChange follows once on release.',
    onValueChange: 'any control commits; with independent off, weight is the single width',
    onDetailsClick: 'the details button is pressed',
  },
  variants: {
    tone: 'Ink of the dash preview line and the side-width box (tone graphic; neutral.graphic by default). The composed controls keep their own colours.',
    variant: 'Section container: ghost = none (the specimen; the inspector panel draws the surface); soft = neutral.well fill; outline = 1px border.subtle hairline; solid = surface.raised fill. The three containers pad 12px.',
    radius: 'Container corner; none is the own (no container).',
    shadow: 'Container elevation; none keeps it flat.',
  },
});
