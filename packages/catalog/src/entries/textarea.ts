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
});
