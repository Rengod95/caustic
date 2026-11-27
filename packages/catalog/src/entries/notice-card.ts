import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'notice-card',
  intent: 'A notice on its own card surface: a strong title, one sentence, an optional dismiss and a row of actions.',
  roles: ['feedback.inline'],
  alsoFits: ['layout.container'],
  placement: ['page', 'stage', 'transcript', 'end'],
  keywords: ['notice', 'suggestion card', 'banner card', 'safe mode', 'project notice'],
  pairs: ['button', 'icon-button'],
  consider: [
    { id: 'alert', when: 'the message sits inside a form, card or panel rather than on its own surface' },
    { id: 'toast', when: 'the message is transient and needs no decision' },
  ],
  guidance: [
    'Keep the description to one sentence; put longer detail behind an info IconButton in descriptionEnd.',
    'danger tone announces as an alert; the other tones are a status.',
  ],
});
