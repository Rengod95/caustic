import { defineEntry, type CatalogEntryInput } from '../schema.ts';

export const entry: CatalogEntryInput = defineEntry({
  id: 'card',
  intent: 'Group related content into one static surface with a header, a body and a footer.',
  roles: ['layout.container'],
  alsoFits: ['display.metric', 'agent.request'],
  placement: ['page', 'stage', 'end', 'start', 'card'],
  keywords: ['tile', 'panel', 'box', 'surface', 'feature card'],
  pairs: ['button', 'badge', 'avatar', 'section-header', 'list'],
  consider: [
    { id: 'app-tile', when: 'the whole card is one link or one action' },
    { id: 'choice-group', when: 'the cards are options of a set that the user picks from' },
    { id: 'well-card', when: 'one figure or short list should sit in a sunken double bezel' },
  ],
  guidance: [
    'Card is static; its header, body and footer parts are shared by WellCard.',
    'shadow="md" lifts a card over a stage; content an agent produced stays a neutral card and names its author in the text.',
    'The root sets the inset and the gap between sections; parts carry no outer padding.',
  ],
  category: 'card',
  pointer: [
    'Card is static: it takes no pointer action and no focus',
    'outline: the edge strengthens to border-strong on hover',
  ],
  a11y: {
    labelRequired: false,
    notes: [
      'Card is a static container, not a landmark. Give it a heading (title as="h3") only when it should appear in the outline.',
      'Do not put an onClick on Card. A card that is one target is an AppTile; one option of a set is a ChoiceGroup card item.',
      'The tile glyph is aria-hidden; state is never carried by colour alone.',
    ],
  },
  props: {
    flush:
      'No inset and no gap; children run to the inside line and the card clips them there (1px of padding keeps the rows off the edge line). A list card: rows with their own padding.',
    divided:
      'A 1px border-subtle hairline between the direct children. Use with flush for a card of rows.',
    badge:
      'CardHeader: one short Badge at the end of the header row (slot badge). Absent renders nothing; the header is unchanged.',
    variant: 'The emphasis. See the variant axis.',
    radius: 'Root corner radius (radius token).',
    shadow:
      'Root elevation (elevation token). An elevation replaces the resting line (one depth cue).',
    size: 'Inset and gap: xs 8 / 6, sm 12 / 8, md 16 / 10, lg 20 / 12. Parts read it from the root (data-size).',
    headerAlign: 'CardHeader alignment.',
    footer: 'CardFooter layout.',
    children: 'Parts: header, body, footer, or any other section.',
  },
  variants: {
    variant:
      'Emphasis, strongest first. surface (default) is the resting card: surface fill with the 1px inside line (shadow-edge). solid = ink (surface-inverse with text-inverse). subtle = the soft face (surface-muted) with a 1px edge (inset ring). soft = surface-muted, no edge. outline = no fill, a 1px edge (border, border-strong on hover); its text is the same as every other variant. ghost = transparent, no edge.',
    radius:
      'Root corner radius by radius token. md (14) is the card default. Cards take no full corner.',
    shadow:
      'Root elevation for a floating card. none keeps the resting line. An explicit elevation replaces the resting surface line (one depth cue); the subtle and outline edges still show.',
  },
});
