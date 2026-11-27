import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'app-tile',
  intent: 'A grid tile for one app or plugin: glyph, name and a two-line description; the whole tile opens it, with an optional status orb, pin mark and a corner menu.',
  roles: ['navigation.local'],
  alsoFits: ['collection.list', 'display.status'],
  placement: ['page', 'stage'],
  keywords: ['app tile', 'plugin tile', 'launcher', 'app grid', 'home grid'],
  pairs: ['add-card', 'menu', 'icon-button'],
  consider: [
    { id: 'link-card', when: 'the card carries more content than a glyph, a name and two lines' },
    { id: 'add-card', when: 'the tile at the end of the grid only creates a new item' },
  ],
  guidance: [
    'Put actions in the corner menu; nothing else interactive goes inside the tile.',
    'State attention or an off state in statusLabel as well as the orb.',
  ],
});
