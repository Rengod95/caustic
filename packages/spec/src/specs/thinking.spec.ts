import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'thinking',
  name: 'Thinking',
  category: 'agent',
  status: 'ready',
  purpose: 'The agent reasoning as one quiet line that opens into the thought. While the agent thinks a small orb moves and the word shimmers.',
  description: 'The Fresnel thinking block: no card or fill. The head is a 28px line with a chevron (or the thinking orb while status is thinking), the word, and, while folded, the first line of the thought as a tertiary preview. Opened, the thought sits under a 2px rule, tertiary, in a box 240px high at most that scrolls inside. Without a thought text the line is only the waiting indicator and cannot be opened. One design, no variant axes.',
  role: null,
  slots: [
    { name: 'root', el: 'div', description: 'Grid. data-state open | closed, data-status thinking | done.' },
    { name: 'head', el: 'button', parent: 'root', role: 'button', description: 'The head line: 28px high, 13/18 text.secondary, 6px gap, 6px inset pulled back with a negative margin, small corner; hover fills it, focus rings it. aria-expanded. A plain div (role status while thinking) when there is no thought.' },
    { name: 'glyph', el: 'span', parent: 'head', description: '14px box: the chevron (turns 90 degrees when open) or the 20px orb centred in it while thinking. aria-hidden.' },
    { name: 'label', el: 'span', parent: 'head', required: false, description: 'The word in medium text.secondary. While thinking it is a ShimmerText instead.' },
    { name: 'preview', el: 'span', parent: 'head', required: false, description: 'First non-blank line of the thought, text.tertiary, cut with an ellipsis. Shown only while folded and done.' },
    { name: 'body', el: 'div', parent: 'root', required: false, description: 'The thought: 6px in, 2px above, 2px border-subtle start rule, 12px start padding, body text.tertiary, pre-wrap, 240px high at most and scrolls. Kept mounted and revealed by height.' },
  ],
  variants: { status: { values: ['thinking', 'done'], default: 'done', description: 'thinking = the orb moves and the word shimmers (the agent is reasoning); done = chevron and static word.' } },
  states: {
    open: { props: { open: true } },
    closed: { props: { open: false } },
    hover: { pseudo: ['hover'], target: 'head' },
    'focus-visible': { pseudo: ['focus', 'focus-visible'], target: 'head' },
  },
  props: {
    open: { type: 'boolean', description: 'Controlled open state.' },
    defaultOpen: { type: 'boolean', default: false, description: 'Uncontrolled initial state.' },
    status: { type: "'thinking' | 'done'", default: 'done', description: 'thinking moves the orb and shimmers the word.' },
    label: { type: 'string', default: 'Thinking', description: 'The word of the head.' },
    children: { type: 'string', description: 'The thought text. Without it the line cannot be opened.' },
  },
  events: { onOpenChange: { payload: 'boolean', when: 'the head is pressed' } },
  styles: [
    { slot: 'head', expect: { minHeight: 28, gap: 6, text: 'body', fg: 'text.secondary', radius: 'sm' } },
    { slot: 'head', when: { state: 'hover' }, expect: { bg: 'fill-hover' } },
    { slot: 'head', when: { state: 'focus-visible' }, expect: { ring: 'focus' } },
    { slot: 'body', when: { state: 'open' }, expect: { fg: 'text.tertiary', text: 'body' } },
  ],
  behavior: {
    keyboard: { Enter: 'toggles the thought', Space: 'toggles the thought' },
    pointer: ['pressing the head toggles the thought'],
    scenarios: [
      { name: 'head toggles', props: { defaultOpen: false, status: 'done', children: 'First thought' }, steps: [{ do: 'click', slot: 'head' }], expect: [{ event: 'onOpenChange', args: [true] }] },
    ],
  },
  a11y: { labelRequired: false, minHit: 24, attrs: { head: ['aria-expanded'] }, notes: ['The head is a disclosure button; a closed body is inert and aria-hidden.', 'The orb and chevron are aria-hidden; the word is the name.'] },
  policies: ['P8'],
  flags: { floating: false, agent: false, field: false, motionLoop: true },
  composition: { uses: ['shimmer-text'] },
  examples: [{ id: 'states', title: 'Thinking states', doc: 'thinking#states' }],
  usage: [
    'Switch to status="done" the moment the thought ends, so nothing finished moves.',
    'Pass a status="thinking" Thinking with no children as the wait for the first answer: the orb and the shimmering word on the answer\'s own line.',
  ],
});
