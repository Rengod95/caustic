import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'choice-group',
  intent: 'Pick one or several options from a short set shown at once as answer rows (the default) or cards with room to explain.',
  roles: ['choice.single', 'choice.multi'],
  alsoFits: ['agent.request', 'input.pick'],
  placement: ['form', 'page', 'overlay', 'transcript'],
  keywords: ['choice cards', 'radio cards', 'pricing plans', 'plan picker', 'selectable cards', 'clarifying question'],
  pairs: ['field', 'button', 'dialog', 'message'],
  consider: [
    { id: 'choice-tiles', when: 'a few short options fit best as a grid of equal tiles (an export format, an import source)' },
    { id: 'radio-group', when: 'plain labels are enough and the list sits in a dense form' },
    { id: 'segmented-control', when: 'it is a compact switch between a few short modes' },
    { id: 'select', when: 'there are many options and space is tight' },
  ],
  guidance: [
    'answer (the default) fits an agent question; card fits 2 to 4 options with a sentence or a price. For a grid of short options use ChoiceTiles.',
    'The answer layout applies on selection; there is no submit step.',
  ],
});
