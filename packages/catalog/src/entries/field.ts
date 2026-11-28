import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'field',
  intent: 'Wrap a form control with its label, hint, error or success message, required mark and character count.',
  roles: ['layout.form'],
  alsoFits: ['feedback.inline', 'property.editor'],
  placement: ['form', 'overlay', 'inspector', 'card'],
  keywords: ['form field', 'form item', 'label', 'helper text', 'validation message', 'error text', 'fieldset', 'form control'],
  pairs: ['input', 'textarea', 'select', 'combobox', 'date-picker', 'otp-input'],
  consider: [
  ],
  guidance: [
    'Mark the smaller set: necessity="required" (danger asterisk) or necessity="optional" ("Optional" text); the two cannot be combined.',
    'Errors say what to fix; a success message confirms in one short line.',
    'Use multiControl to label a set of controls such as OTP cells or radios.',
  ],
  category: 'form',
  a11y: {
    labelRequired: false,
    notes: [
      'The error message has role="alert" so a screen reader announces it when it appears; the screens no longer add their own <p role="alert">. The success message and the hint stay silent (they are read through aria-describedby when the control is focused).',
      'The optional mark text is the optionalLabel prop (only with necessity="optional"); there is no built-in English. The example passes "Optional".',
      'The control receives id, aria-describedby (hint, success or error), aria-invalid and aria-required from context.',
      'multiControl: the label is not a label element; the group is named through aria-labelledby.',
      'Colour is never the only signal: success and error carry an icon and text.',
    ],
  },
  props: {
    optionalPlacement: 'Where the optional mark sits. label (default): inside the label element, read as part of the label. row: a sibling after the label in the label row, outside the label element, so the control name stays the label alone.',
    tone: 'Colour family of the hint text. error, warning and success keep their own meaning colour.',
    variant: 'Face of the control inside the field: solid, subtle, soft, outline or ghost (D8). An Input, Textarea, Select or NumberField that sets no variant of its own takes it; one that does keeps its own. The hint and the messages do not change with it. Unset = each control keeps its default face (outline).',
    size: 'Size of the whole field: gap 4 / 6 / 6 / 8 and the label type (caption for xs and sm, body 13px / 500 for md and lg), and the control inside it (height 32 / 36 / 40 / 44). A control that sets its own size keeps it. Unset = each control keeps its default size.',
    label: 'Visible label.',
    hint: 'Help text.',
    hintIcon: 'Icon before the hint text. Success and error add their own icon.',
    error: 'Error message with a circle-alert icon; sets invalid on the control.',
    warning: 'Warning message with a triangle-alert icon (warning.text). Does not set invalid; ignored when error is set.',
    success: 'Success message with a check icon (success.text). Ignored when error or warning is set.',
    necessity: 'One choice, never both. required: a danger-coloured * after the label and aria-required on the control. optional: the optionalLabel mark after the label. Unset: no mark.',
    optionalLabel: 'Text of the optional mark (e.g. "Optional"). Required, and only allowed, when necessity is optional (a discriminated union); no built-in default.',
    count: 'Character count or other label-row meta.',
    overLimit: 'Colours the count danger.text when the limit is exceeded.',
    multiControl: 'The field labels a set of controls (OTP cells, radios, a pair of inputs) instead of one: the root gets role="group" and aria-labelledby, the label is a span, and the single-control id wiring is skipped.',
    disabled: 'Disables the control.',
    controlId: 'Control id; generated when omitted.',
  },
  variants: {
    tone: 'Colour family of the hint text. error, warning and success keep their own meaning colour.',
    variant: 'Face of the control inside the field: solid, subtle, soft, outline or ghost (D8). An Input, Textarea, Select or NumberField that sets no variant of its own takes it; one that does keeps its own. The hint and the messages do not change with it. Unset = each control keeps its default face (outline).',
  },
});
