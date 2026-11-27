import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'sheet',
  intent: 'A panel that slides in at the right, left or bottom edge for settings, filters or a short sharing flow.',
  roles: ['overlay.modal'],
  alsoFits: ['layout.container'],
  placement: ['overlay'],
  keywords: ['drawer', 'bottom sheet', 'side sheet', 'slide-over', 'offcanvas', 'filters panel'],
  pairs: ['button', 'checkbox', 'switch', 'input'],
  consider: [
    { id: 'dialog', when: 'the task is a blocking decision that belongs in the centre' },
    { id: 'side-panel', when: 'the panel stays docked beside the stage instead of overlaying it' },
  ],
  guidance: [
    'Sheet is the edge-attached sibling of Dialog (right, left or bottom); Dialog itself is always centred.',
    'padding (sm, md, lg) sets the inset of the header, body and footer; the footer stays pinned to the bottom of a right or left sheet.',
    'The bottom-sheet grabber is decorative; it does not drag.',
  ],
});
