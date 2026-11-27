import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'link-card',
  intent: 'A card that is one link or one in-place action: the whole card is the target, with an arrow at the end of the header.',
  roles: ['navigation.local'],
  alsoFits: ['layout.container', 'action.secondary'],
  placement: ['page', 'stage', 'end', 'start', 'card'],
  keywords: ['clickable card', 'tile link', 'navigation card', 'project card', 'feature link'],
  pairs: ['card', 'badge', 'avatar', 'add-card'],
  consider: [
    { id: 'card', when: 'the content is read-only and the card does not navigate' },
    { id: 'add-card', when: 'the tile only creates a new item at the end of a grid' },
    { id: 'choice-group', when: 'pressing the card selects it among options instead of leaving' },
  ],
  guidance: [
    'Use asChild with a router link; as="button" runs an action in place.',
    'Nothing interactive goes inside a link card; end the header with a LinkCardArrow.',
  ],
});
