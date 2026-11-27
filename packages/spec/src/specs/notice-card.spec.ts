import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'notice-card',
  name: 'NoticeCard',
  category: 'card',
  status: 'ready',
  purpose: 'A notice card for the stack above a composer or a page: a strong title, one sentence, an optional dismiss at the top right and an optional action row. It tells, it never blocks. Built on the card surface tokens.',
  description: 'For a notice inside a card, panel or form use Alert. For a transient confirmation use Toast.',
  role: 'status',
  slots: [
    { name: 'root', el: 'div', description: 'Card surface: surface fill, md radius, compact inset, 4px gap. Neutral has the 1px inside line; a tone replaces it with the tone edge ring. Danger uses role="alert", the other tones role="status"; aria-labelledby points at the title.' },
    { name: 'head', el: 'div', parent: 'root', description: 'First row: the title and the dismiss, 8px gap.' },
    { name: 'title', el: 'h2', parent: 'root', description: 'The title: body size, weight 600, text ink. A heading (h2 by default; titleAs).' },
    { name: 'dismiss-box', el: 'span', parent: 'head', required: false, description: 'A box one title line high (h-lh) that holds the dismiss, centred. The xs button is taller than the line; the box keeps the line height, so the button sits on the title centre at the top right and never pushes the title.' },
    { name: 'dismiss', el: 'button', parent: 'dismiss-box', required: false, description: 'IconButton xs ghost with an x icon; aria-label from dismissLabel.' },
    { name: 'main', el: 'div', parent: 'root', required: false, description: 'Second row, wrapping, 12px column gap and 8px row gap: the sentence column and the actions.' },
    { name: 'text', el: 'div', parent: 'main', required: false, description: 'The sentence column, flex-auto so its basis is one line: the sentence never folds to keep the actions beside it. Holds the description and descriptionEnd.' },
    { name: 'description', el: 'p', parent: 'text', required: false, description: 'The one sentence: body in text-secondary.' },
    { name: 'actions', el: 'div', parent: 'root', required: false, description: 'Action row, wrapping, 8px gap. By default inside main: beside the sentence when it fits, below it, left aligned from the title line, when not. With actionsAlign="end" it takes its own row at the end of the card.' },
  ],
  variants: {
    tone: { values: ['neutral', 'info', 'success', 'warning', 'danger'], default: 'neutral', description: 'Status. Sets the edge ring and the role; neutral keeps the card line.' },
  },
  props: {
    tone: { type: "'neutral' | 'info' | 'success' | 'warning' | 'danger'", default: 'neutral', description: 'Status; danger announces as alert.' },
    title: { type: 'ReactNode', required: true, description: 'The title.' },
    titleAs: { type: "'h2' | 'h3' | 'h4'", default: 'h2', description: 'The heading element of the title.' },
    description: { type: 'ReactNode', description: 'The one sentence.' },
    descriptionEnd: { type: 'ReactNode', description: 'Placed right after the sentence on the same line, for example an info button that holds the long explanation.' },
    actions: { type: 'ReactNode', description: 'The action row: Buttons sm.' },
    actionsAlign: { type: "'start' | 'end'", default: 'start', description: 'start: the actions flow after the sentence, left aligned. end: the actions take their own row at the end of the card.' },
    dismissible: { type: 'boolean', default: false, description: 'Shows the dismiss button. The card does not hide itself; the owner removes it in onDismiss.' },
    dismissLabel: { type: 'string', description: 'aria-label of the dismiss button; supply it whenever dismissible.' },
    children: { type: 'ReactNode', description: 'Extra content between the sentence and an end-aligned action row (for example a ListDescription).' },
  },
  events: { onDismiss: { payload: 'void', when: 'the dismiss button is activated' } },
  styles: [
    { slot: 'root', expect: { bg: 'surface', radius: 'md', padX: 'inset-compact-x', padY: 'inset-compact-y', gap: 4, fg: 'text' } },
    { slot: 'root', when: { tone: 'warning' }, expect: { edge: 'warning-edge' } },
    { slot: 'root', when: { tone: 'danger' }, expect: { edge: 'danger-edge' } },
    { slot: 'title', expect: { text: 'body', weight: 600, fg: 'text' } },
    { slot: 'description', expect: { text: 'body', fg: 'text-secondary' } },
  ],
  behavior: {
    keyboard: { Enter: 'activates a focused action or the dismiss button', Space: 'activates a focused action or the dismiss button' },
    pointer: ['clicking dismiss calls onDismiss'],
    scenarios: [
      { name: 'dismiss', props: { dismissible: true, dismissLabel: 'Dismiss' }, steps: [{ do: 'click', slot: 'dismiss' }], expect: [{ event: 'onDismiss', calls: 1 }] },
    ],
  },
  a11y: {
    attrs: { dismiss: ['aria-label'] },
    notes: [
      'The root is a live region named by its title: role="status" (polite), role="alert" for danger.',
      'The tone is carried by the title and sentence, not by the edge colour alone.',
      'Dismiss and actions are separate buttons in tab order after the title.',
    ],
  },
  policies: ['P5'],
  composition: { uses: ['button', 'icon-button'] },
  examples: [
    { id: 'notice-card-default', title: 'Title, sentence, action', doc: 'react#notice-card-default' },
    { id: 'notice-card-narrow', title: 'Narrow column', doc: 'react#notice-card-narrow' },
    { id: 'notice-card-warning', title: 'Actions at the end', doc: 'react#notice-card-warning' },
    { id: 'notice-card-tones', title: 'Tones', doc: 'react#notice-card-tones' },
  ],
  usage: [
    'Stack notice cards above the composer or at the top of a page. One notice, one sentence: put a long explanation behind an info button in descriptionEnd.',
    'Use tone only when the status matters: warning for something to act on, danger for a failure. Otherwise neutral.',
    'Put the next step in actions (Button sm). Use actionsAlign="end" when the card also holds extra content, such as a short list, above the buttons.',
    'Pass dismissible with dismissLabel when closing is allowed; the card does not hide itself.',
  ],
});
