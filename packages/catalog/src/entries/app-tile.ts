import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'app-tile',
  intent: 'A tile card for one app, plugin or link: glyph, name, two-line description. Free trailing slot (put a Menu there) and meta slot.',
  roles: ['navigation.local'],
  alsoFits: ['collection.list', 'display.status'],
  placement: ['page', 'stage'],
  keywords: ['app tile', 'plugin tile', 'link card', 'clickable card', 'launcher', 'app grid', 'home grid'],
  pairs: ['badge', 'menu', 'icon-button'],
  consider: [
    { id: 'card', when: 'the card carries more content than a glyph, a name and two lines, or is not a target' },
    { id: 'choice-group', when: 'pressing the tile selects it among options instead of leaving' },
  ],
  guidance: [
    'Put actions in a Menu in the trailing slot; the Menu owns its open state. Nothing interactive goes inside the tile target.',
    'Put marks and status in the trailing and meta slots, and say the state in text as well as colour.',
  ],
});
