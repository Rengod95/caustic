import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'textarea',
  intent: 'Enter free text longer than one line in a form, such as a description or a note.',
  roles: ['input.text'],
  placement: ['form', 'overlay', 'end', 'card'],
  keywords: ['multiline', 'text area', 'comment box', 'notes', 'description field', 'reply field'],
  pairs: ['field'],
  consider: [
    { id: 'input', when: 'the value fits on one line' },
    { id: 'composer', when: 'it is the prompt box of an agent conversation with send, attachments and a model' },
  ],
  guidance: [
    'Put the character count in the Field so it sits in the label row.',
    'Use Composer, not Textarea, for a chat prompt with send, attach or mode controls.',
  ],
  category: 'form',
  keyboard: {
    Enter: 'insert a line break (never submits)',
    Tab: 'moves focus out',
  },
  pointer: [
    'the control fills the container, so pressing anywhere in the text area focuses it',
    'the resize handle drags vertically only',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Wrap in Field for the label, hint, count and error wiring (htmlFor, aria-describedby).',
      'A character count is not live-announced on every keystroke; announce only on reaching the limit.',
      'Forced colours (Windows high contrast): the field gets a CanvasText border and, on focus, a Highlight outline, since the browser drops the box-shadow edges there.',
    ],
  },
  props: {
    value: 'Controlled value.',
    defaultValue: 'Uncontrolled initial value.',
    tone: 'Status colour of the field look.',
    variant: 'Rest look of the field (see variants); solid = raised face with the edge, ghost = no face until hover; unset inside a Field = the Field variant.',
    size: 'md = form field (92px minimum, padding 10 12, body text, resizable). lg = the form field with padding 12 16 and body medium. sm = inspector field: height follows rows, padding 8 10, body, no resize. xs = the inspector field with padding 6 8 and small text.',
    rows: 'Native rows; the 92px minimum height wins when rows is small.',
    placeholder: 'Placeholder text (text-tertiary).',
    maxLength: 'Native limit. Show the count through Field.count.',
    invalid: 'Danger edge; also taken from an enclosing Field with an error. Dropped while disabled.',
    disabled: 'Disables the control; disabled fill, edge and text.',
    readOnly: 'Inset fill, secondary text.',
  },
  events: {
    onValueChange: 'the text changes',
  },
  variants: {
    tone: 'Status colour (common prop): the outline and subtle edge and the soft fill. Neutral is the ink-free default. Focus, invalid, readonly and disabled never change with it.',
    variant: 'outline = surface fill + 1px tone edge (border when neutral; hover steps a neutral edge to border-strong); subtle = the soft fill plus a 1px tone edge (border when neutral), for a soft field that needs a boundary; soft = tone wash fill (surface-muted when neutral), no edge;; ghost = no face until hover. Focus never changes the fill and never draws a grey edge: it keeps the resting edge and adds the focus ring.',
  },
});
