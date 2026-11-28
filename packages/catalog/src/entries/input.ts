import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'input',
  intent: 'Enter or edit one line of text, optionally with a prefix, a suffix or attached add-on segments.',
  roles: ['input.text'],
  alsoFits: ['property.editor'],
  placement: ['form', 'toolbar', 'inspector', 'overlay', 'inline'],
  keywords: ['text field', 'text box', 'textfield', 'search field', 'url field', 'input group', 'email field', 'hex code', 'color code', 'hex color'],
  pairs: ['field', 'button', 'icon-button', 'kbd'],
  consider: [
    { id: 'textarea', when: 'the text may run longer than one line' },
    { id: 'number-field', when: 'the value is a number with a unit, steps or scrubbing' },
    { id: 'combobox', when: 'the text should be matched against a list of suggestions' },
    { id: 'paint-well', when: 'the hex sits with a swatch and alpha in a fill row' },
  ],
  guidance: [
    'Put the label, hint and error in a Field around it; the input itself shows one danger edge only.',
    'For a hex colour use prefix="#" (or a swatch) with mono uppercase digits; the useHexField hook holds the draft and commit.',
  ],
  category: 'form',
  pointer: [
    'pressing anywhere in the container focuses the control',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Wrap in Field for the label, hint and error wiring (htmlFor, aria-describedby).',
      'Add-ons are decorative context for the label; repeat their meaning in the Field label or hint when it matters (“Custom domain”).',
    ],
  },
  props: {
    size: 'Field height 32 · 36 · 40 · 44 (field-xs · sm · md · lg; xs uses small text). Under data-density="desktop" the fields take the control scale (xs 24 · sm 28 · md 32 · lg 40), the same heights as Button.',
    tone: 'Status colour of the edge (outline, subtle) or the fill (soft, subtle).',
    variant: 'Field emphasis; solid is the raised face with the edge, ghost has no face until hover; unset inside a Field = the Field variant; subtle is soft with a 1px tone edge.',
    prefix: 'Leading content.',
    suffix: 'Trailing content.',
    addons: 'Add-on mode (was InputGroup): prefix and suffix become full-height segments set off by a 1px border-subtle divider, sharing the field fill. For a fixed scheme, host or unit the user must not retype; plain prefix / suffix stay light inline adornments. xs add-ons take 10px padding and small text.',
    invalid: 'Danger edge; also taken from an enclosing Field with an error. Dropped while disabled.',
    disabled: 'Disables the control.',
    readOnly: 'Inset fill, secondary text.',
    value: 'Controlled value (native).',
    defaultValue: 'Uncontrolled initial value (native).',
  },
  events: {
    onValueChange: 'the text changes',
  },
  variants: {
    tone: 'Status colour (common prop): the edge of outline and subtle, the wash of soft and subtle. Neutral is the ink-free default. Focus, invalid and disabled are the same in every tone; a status message still belongs to Field.',
    variant: 'Emphasis (common prop; default = outline). outline = surface fill and a 1px border hairline (the form field); subtle = the soft fill plus a 1px tone edge (border when neutral), for a soft field that needs a boundary; soft = muted grey fill, no edge (the field that reads on a grey panel, which outline cannot do; xs makes it the 32px inspector field).',
  },
});
