import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'link-card',
  name: 'LinkCard',
  category: 'card',
  status: 'ready',
  purpose: 'A card that is one target: the whole card navigates (an anchor, or a router link through asChild) or, with as="button", runs one action in place. It has the skin axes of Card and its parts, plus an arrow-up-right at the end of the header.',
  description: 'LinkCard renders the Card root (the same inset, gap, emphases, tones, radius and elevation) and makes all of it one target. Hover lays the fill-hover overlay over the face and pressing lays fill-pressed; the card never lifts or scales. The CardHeader, CardIcon, CardHeading, CardTitle, CardDescription, CardBody, CardFooter, CardMeta and CardSpacer parts of Card go inside, and a LinkCardArrow ends the header. Nothing interactive goes inside a link card.',
  role: 'link',
  slots: [
    { name: 'root', el: 'a', role: 'link', description: 'An anchor (or a button with as="button", or the child with asChild). Flex column with the Card root metrics: radius md, the inset on all sides, 10px between sections. data-variant and data-size carry the state. Left-aligned text, no underline, pointer cursor.' },
    { name: 'arrow', el: 'span', parent: 'root', required: false, description: 'LinkCardArrow: arrow-up-right (14px, aria-hidden) at the trailing end of the header; text-tertiary, text on hover; moves 2px up and right while the card is hovered.' },
  ],
  variants: {
    variant: {
      values: ['surface', 'solid', 'subtle', 'soft', 'outline', 'ghost'],
      default: 'surface',
      description: 'Emphasis, as on Card. surface (default): surface fill with the 1px inside line. solid = the tone solid fill (neutral is ink). subtle = the soft face with a 1px tone edge. soft = the tone wash. outline = no fill, a 1px edge. ghost = transparent, no edge.',
    },
    tone: { values: ['neutral', 'success', 'warning', 'danger', 'info'], default: 'neutral', description: 'Status colour of the card, as on Card.' },
    radius: { values: ['none', 'xs', 'sm', 'md', 'lg', 'xl'], default: 'md', description: 'Root corner radius by radius token.' },
    shadow: { values: ['none', 'sm', 'md', 'lg'], default: 'none', description: 'Root elevation for a floating card. An elevation replaces the resting line (one depth cue).' },
  },
  sizes: { values: ['xs', 'sm', 'md', 'lg'], default: 'md' },
  states: {
    hover: { pseudo: ['hover'] },
    'focus-visible': { pseudo: ['focus', 'focus-visible'] },
  },
  props: {
    href: { type: 'string', description: 'Destination. The whole card is one link.' },
    asChild: { type: 'boolean', default: false, description: 'Render the child element (a router link) as the card.' },
    as: { type: "'a' | 'button'", default: 'a', description: 'a navigates; button is an in-place action.' },
    variant: { type: "'surface' | 'solid' | 'subtle' | 'soft' | 'outline' | 'ghost'", default: 'surface', description: 'The emphasis. See the variant axis.' },
    tone: { type: "'neutral' | 'success' | 'warning' | 'danger' | 'info'", default: 'neutral', description: 'Status colour of the card.' },
    radius: { type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'md', description: 'Root corner radius (radius token).' },
    shadow: { type: "'none' | 'sm' | 'md' | 'lg'", default: 'none', description: 'Root elevation (elevation token).' },
    size: { type: "'xs' | 'sm' | 'md' | 'lg'", default: 'md', description: 'Inset and gap: xs 8 / 6, sm 12 / 8, md 15 x 14 / 10, lg 20 / 12.' },
    flush: { type: 'boolean', default: false, description: 'No inset and no gap; children run to the edge and the card clips them.' },
    divided: { type: 'boolean', default: false, description: 'A 1px border-subtle hairline between the direct children.' },
    children: { type: 'ReactNode', description: 'Card parts: header (ending in a LinkCardArrow), body, footer.' },
  },
  events: {
    onClick: { payload: 'MouseEvent<HTMLElement>', when: 'the card is pressed (a button card runs its action; an anchor card also navigates)' },
  },
  styles: [
    { slot: 'root', expect: { bg: 'surface', edge: 'border-subtle', radius: 'md', padX: 'inset-regular-x', padY: 'inset-regular-y', gap: 10, cursor: 'pointer' }, note: 'A link card is a target, not a reading card: its body stays text-secondary.' },
    { slot: 'root', when: { size: 'sm' }, expect: { padX: 'inset-compact-x', padY: 'inset-compact-y', gap: 8 } },
    { slot: 'root', when: { size: 'lg' }, expect: { padX: 20, padY: 20, gap: 12 } },
    { slot: 'root', when: { variant: 'outline' }, expect: { bg: 'transparent', edge: 'border' } },
    { slot: 'root', when: { variant: 'solid' }, expect: { bg: 'surface-inverse', fg: 'text-inverse' }, note: 'A solid link card turns its text parts and its arrow to the on colour.' },
    { slot: 'root', when: { tone: 'danger' }, expect: { bg: 'surface', edge: 'danger-edge' } },
    { slot: 'root', when: { shadow: 'md' }, expect: { shadow: 'md' } },
    { slot: 'root', when: { state: 'hover' }, expect: { bg: 'surface' }, note: 'Hover lays the fill-hover overlay over the face (a background image, as on Button). Pressed lays fill-pressed. The card does not move and does not lift: no elevation change.' },
    { slot: 'root', when: { state: 'focus-visible' }, expect: { ring: 'focus' } },
    { slot: 'arrow', expect: { fg: 'text-tertiary', height: 'icon-sm', width: 'icon-sm' } },
    { slot: 'arrow', when: { state: 'hover' }, expect: { fg: 'text' }, note: 'The arrow takes text and moves 2px up and right while the card is hovered (spring).' },
  ],
  behavior: {
    keyboard: { Enter: 'follows the link, or presses the button card', Space: 'presses the button card (as="button")' },
    pointer: ['the whole card is the target; hover lays the fill-hover overlay over the face and pressing lays fill-pressed; the card does not move'],
    scenarios: [
      { name: 'button card fires onClick', props: { as: 'button' }, steps: [{ do: 'click', slot: 'root' }], expect: [{ event: 'onClick', calls: 1 }] },
    ],
  },
  a11y: {
    minHit: 24,
    notes: [
      'LinkCard is a native anchor (or a button with as="button") named by its content; give the title the text that says where the link goes.',
      'Do not nest interactive controls (buttons, links, switches) inside a link card; a Badge or a CardMeta without href is fine.',
      'The arrow is aria-hidden.',
    ],
  },
  policies: ['P5', 'P6'],
  flags: { floating: false, agent: false, field: false, motionLoop: false, frost: false },
  composition: { uses: ['card'], radix: ['@radix-ui/react-slot'] },
  examples: [
    { id: 'link-card', title: 'Link cards', doc: 'link-card#link-card' },
  ],
  usage: [
    'Use LinkCard when the whole card navigates or runs one action. Use Card for read-only content, and Button or CardMeta href for a card that has a small link of its own.',
    'End the header with a LinkCardArrow so the card reads as a link; use asChild with a router link instead of an anchor with href.',
    'as="button" is an in-place action (open a panel, start a flow). For the dashed create tile use AddCard.',
    'A shadow replaces the resting line, so set it only for a card that floats above the page.',
  ],
});
