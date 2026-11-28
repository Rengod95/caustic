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
  category: 'agent',
  keyboard: {
    Enter: 'toggles the thought',
    Space: 'toggles the thought',
  },
  pointer: [
    'pressing the head toggles the thought',
  ],
  a11y: {
    labelRequired: false,
    notes: [
      'The head is a disclosure button; a closed body is inert and aria-hidden.',
      'The orb and chevron are aria-hidden; the word is the name.',
    ],
  },
  props: {
    open: 'Controlled open state.',
    defaultOpen: 'Uncontrolled initial state.',
    status: 'thinking moves the orb and shimmers the word.',
    label: 'The word of the head.',
    children: 'The thought text. Without it the line cannot be opened.',
  },
  events: {
    onOpenChange: 'the head is pressed',
  },
  variants: {
    status: 'thinking = the orb moves and the word shimmers (the agent is reasoning); done = chevron and static word.',
  },
});
