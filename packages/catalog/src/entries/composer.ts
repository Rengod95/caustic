import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'composer',
  intent: 'The box where a person writes to the agent, with attachments (images and file chips) inside the box above the text, attach, footer chips (permission, model, effort) and send or stop.',
  roles: ['agent.conversation', 'input.text'],
  alsoFits: ['action.primary'],
  placement: ['end', 'transcript', 'overlay', 'stage'],
  keywords: ['prompt box', 'chat input', 'ask bar', 'message input', 'prompt field', 'omnibox', 'chat box'],
  pairs: ['message', 'menu', 'popover', 'context-analytics', 'chip'],
  consider: [
    { id: 'textarea', when: 'the text is a plain multi-line form field with no agent around it' },
    { id: 'input', when: 'a single-line question or search is enough' },
  ],
  guidance: [
    'The footer chips are ComposerChip; wrap each with your own Menu or Popover for the model, effort or permission choice.',
    'Images go in context (rendered inside the box, above the text) as ComposerImage thumbnails, other files as Chip size sm. Footer: chips (model, level), then stop and send.',
    'A controlled composer is not cleared on submit; clear the value yourself in onSubmit.',
  ],
});
