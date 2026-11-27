import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'thinking',
  intent: 'Show the agent reasoning as one quiet line that opens into the thought, with a moving orb and a shimmering word while the agent is still thinking.',
  roles: ['agent.conversation', 'feedback.progress'],
  alsoFits: ['layout.container'],
  placement: ['transcript'],
  keywords: ['reasoning', 'chain of thought', 'thoughts', 'scratchpad', 'deliberation', 'working'],
  pairs: ['message', 'tool-call'],
  consider: [
    { id: 'tool-call', when: 'the agent is running a tool rather than reasoning' },
    { id: 'accordion', when: 'the collapsible text is ordinary content, not agent reasoning' },
  ],
  guidance: [
    'Switch to status="done" as soon as the thought ends, so nothing finished moves.',
  ],
});
