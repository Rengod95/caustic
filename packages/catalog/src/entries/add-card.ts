import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'add-card',
  intent: 'The dashed create tile at the end of a grid of cards: a plus icon and a label that creates a new item.',
  roles: ['action.secondary'],
  alsoFits: ['layout.container'],
  placement: ['page', 'stage', 'card'],
  keywords: ['add tile', 'create card', 'new item', 'dashed card', 'placeholder tile'],
  pairs: ['card', 'link-card'],
  consider: [
    { id: 'button', when: 'the action sits in a toolbar, a form or a row rather than at the end of a grid' },
    { id: 'empty-state', when: 'nothing exists yet and the area needs an explanation and next steps' },
  ],
  guidance: [
    'Name what it creates in the label ("Add axis"), not just "Add".',
    'It fills its grid cell and is at least 76px tall; put it last in the grid.',
  ],
});
