import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'text-properties',
  intent: 'The text section of an inspector: weight and size, line height, letter spacing, alignment, resizing and case.',
  roles: ['property.editor', 'property.panel'],
  placement: ['inspector'],
  keywords: ['typography', 'font size', 'line height', 'letter spacing', 'text align', 'text style', 'type settings'],
  pairs: ['font-options', 'combobox', 'side-panel'],
  consider: [
    { id: 'font-options', when: 'editing variable axes and OpenType features' },
    { id: 'combobox', when: 'picking the font family, which sits above this section' },
  ],
  guidance: [
    'Pass the style run count; with several runs a notice says the controls apply to the whole layer.',
  ],
  category: 'inspector',
  keyboard: {
    Tab: 'weight, size, line height, letter spacing, alignment groups, resize, case, Details in reading order',
  },
  pointer: [
    'scrub a field label to change its value',
    'the segmented groups behave as radio groups: one active item each',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Icon-only segments need aria-labels (Align left, Align center, Align right, Justify; Top, Middle, Bottom); the case items use "As typed", "Uppercase", "Lowercase", "Title case" because Aa / AA / aa / Ab are not words.',
      'The notice has role="note"; it is informative, not an alert.',
    ],
  },
  props: {
    variant: 'Section container (see variants).',
    radius: 'Container corner by radius token.',
    size: 'Gap between the rows: 4 / 6 / 8 / 12px for xs / sm / md / lg. The composed controls keep their xs size.',
    invalid: 'K2e: fields the owner marks invalid (a rejected commit, a bound value that needs explicit local intent). Sets aria-invalid="true", data-invalid and the danger edge on that field only; its draft and value stay. Independent of a rejection the part tracks itself through onFieldCommit returning false.',
    describedBy: 'K2e: id of the owner error or hint text per field (aria-describedby on the field input).',
    limits: 'K2e: per-field range and step from the owner (a size is 0 or more, letter spacing steps 0.1). Defaults are the specimen values. A typed value outside the range is a range draft error in release mode and is clamped in live mode.',
    units: 'K2e: the unit of line height and letter spacing: the number is in that unit and the suffix reads % or px. Axiom stores pixels.',
    clearable: 'K2e: a blank draft is a valid commit of null (the automatic value) instead of an empty error, and null in value shows labels.auto as the placeholder (not Mixed). Answers the K2d open question for these fields only; all other numeric fields keep blank as an empty draft.',
    weightOptions: 'K2e: renders the weight as a Select over these options (role combobox, aria-label labels.weight); choosing raises onFieldCommit and onValueChange with the option value. Without it the weight stays a button that raises onWeightClick (the specimen).',
    showDetails: 'K2e: false hides the Details button (the owner supplies its own typography details trigger through children).',
    children: 'K2e: extra owner rows appended after the case row (typography details popover, variable font and OpenType), spaced by the same gap (a details popover trigger, size limits, points, arcs, a transform matrix). They are outside every field contract and render nothing by default.',
    value: 'Controlled text properties. lineHeight and letterSpacing are percentages.',
    defaultValue: 'Uncontrolled initial properties (the specimen).',
    styleRuns: 'Number of style runs in the layer; the notice is shown when it is greater than 1.',
    disabled: 'true disables every control; a record disables the named fields (the Details button follows true only).',
    commitMode: 'live (default): the behavior before K2d. release: the NumberField value model for every numeric field of this part, and one commit per continuous gesture.',
    mixed: 'Fields whose selection values differ; each shows labels.mixed in place of a value (text fields as placeholder, toggles with aria-pressed "mixed", selects as the select value) and never a substituted first value. A mixed weight shows the mixed text in the weight select; a mixed segment group has none selected (aria-checked false on every item).',
    reserved: 'Fields that are being written or held by another window: read-only, aria-busy="true", data-reserved, focus and draft kept, no event while reserved.',
    labels: 'Every text and accessible name; no English default. The specimen values: "Font weight", Size, "Line height", "Letter spacing", Align left, Align center, Align right, Justify, Top, Middle, Bottom, Fixed, Auto H, Auto W, Truncate, As typed, Uppercase, Lowercase, Title case with the samples Aa, AA, aa, Ab, Details, the notice "This text has N style runs. Changes apply to the whole layer." and Mixed.',
  },
  events: {
    onFieldFocus: 'K2e: focus enters a field, or a scrub or drag starts on its label (NumberField onScrubStart). The owner acquires that field reservation here. Not raised while the field is reserved or disabled.',
    onFieldBlur: 'K2e: focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it, so the owner keeps the reservation and the selection guard.',
    onFieldCommit: 'K2e: exactly one field commits (valid Enter or blur, release of a scrub, an arrow step, a discrete choice). Raised before onValueChange. The handler may return false to reject: the part keeps the draft, marks that field invalid until the next edit, Escape or a new value prop, shows the value prop again for a discrete control, and does not raise onValueChange.',
    onDraftChange: 'a numeric field text changes (NumberField contract: error empty, syntax or range, dirty while it differs from the committed value). field names the field.',
    onPreviewChange: 'commitMode release only: a scrub or drag gesture is in progress, with the value being previewed (not a commit); null when it ends or Escape cancels it. onValueChange follows once on release. Only size, line height and letter spacing scrub.',
    onValueChange: 'any control commits',
    onWeightClick: 'the weight select is pressed; the owner opens the weight menu',
    onDetailsClick: 'Details is pressed; the owner opens the full typography details (FontOptions)',
  },
  variants: {
    variant: 'Section container: ghost = none (the specimen; the inspector panel draws the surface); soft = neutral.well fill; outline = 1px border.subtle hairline; solid = surface.raised fill. The three containers pad 12px.',
    radius: 'Container corner; none is the own (no container).',
  },
});
