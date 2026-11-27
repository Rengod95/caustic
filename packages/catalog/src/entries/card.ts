import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'card',
  intent: 'Group related content into one static surface with a header, a body and a footer.',
  roles: ['layout.container'],
  alsoFits: ['display.metric', 'agent.request'],
  placement: ['page', 'stage', 'end', 'start', 'card'],
  keywords: ['tile', 'panel', 'box', 'surface', 'feature card'],
  pairs: ['card-stat', 'button', 'badge', 'avatar', 'section-header', 'list'],
  consider: [
    { id: 'link-card', when: 'the whole card is one link or one action' },
    { id: 'choice-group', when: 'the cards are options of a set that the user picks from' },
    { id: 'well-card', when: 'one figure or short list should sit in a sunken double bezel' },
    { id: 'card-stat', when: 'the card shows one KPI with a delta and a sparkline' },
  ],
  guidance: [
    'Card is static; its header, body and footer parts are shared by LinkCard and WellCard.',
    'shadow="md" lifts a card over a stage; content an agent produced stays a neutral card and names its author in the text.',
    'The root sets the inset and the gap between sections; parts carry no outer padding.',
  ],
});
