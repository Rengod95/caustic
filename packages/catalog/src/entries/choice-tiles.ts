import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'choice-tiles',
  intent: 'Pick one or several options from a short set shown at once as a grid of equal tiles, such as an export format or an import source.',
  roles: ['choice.single', 'choice.multi'],
  alsoFits: ['input.pick'],
  placement: ['form', 'overlay', 'inspector'],
  keywords: ['option tiles', 'format picker', 'export format', 'import source', 'tile picker', 'selectable tiles'],
  pairs: ['field', 'button', 'dialog'],
  consider: [
    { id: 'choice-group', when: 'the options need a sentence, a price or an agent question' },
    { id: 'segmented-control', when: 'it is a compact switch between a few short modes' },
    { id: 'select', when: 'there are many options and space is tight' },
  ],
  guidance: [
    'Tiles fit a few short options; give them three columns or fewer in narrow columns.',
    'Keep every tile of one grid the same kind: all with an icon or all with a caption.',
  ],
});
