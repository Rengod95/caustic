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
});
