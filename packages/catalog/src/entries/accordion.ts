import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'accordion',
  intent: 'Fold a long page, FAQ or settings group into titled sections that open in place.',
  roles: ['layout.container'],
  alsoFits: ['property.panel', 'navigation.local'],
  placement: ['page', 'form', 'inspector', 'end'],
  keywords: ['collapse', 'collapsible', 'expander', 'disclosure', 'faq', 'details'],
  pairs: ['badge', 'section-header'],
  consider: [
    { id: 'tabs', when: 'the sections are peers and people look at one view at a time' },
  ],
  guidance: [
    'type="single" suits FAQ-style reading; type="multiple" suits settings groups people compare.',
  ],
  category: 'structure',
  keyboard: {
    Enter: 'toggle the focused item',
    Space: 'toggle the focused item',
    ArrowDown: 'focus next trigger',
    ArrowUp: 'focus previous trigger',
    Home: 'focus first trigger',
    End: 'focus last trigger',
  },
  pointer: [
    'click anywhere on the header row toggles the item',
    'chevron rotates with duration-base ease-out',
    'the body opens and closes by height (motion Collapse preset); reduced motion switches at once',
  ],
  a11y: {
    labelRequired: false,
    notes: [
      'Each trigger sits in a heading (h3) so the sections are navigable; give the heading level that fits the page.',
      'Content is a region labelled by its trigger.',
    ],
  },
  props: {
    chevron: 'AccordionTrigger prop. end = trailing chevron-down that turns 180 degrees; start = a chevron-right before the label that turns 90 degrees (the Disclosure look).',
    title: 'Disclosure prop. The header text. Disclosure is one bare folding section: a ghost Accordion with a single item, the chevron before the title and a count after it (an export of the accordion folder).',
    count: 'Disclosure prop. A count or short value after the title, tertiary plain text (not a badge).',
    open: 'Disclosure prop. Controlled open state; defaultOpen is the uncontrolled start and onOpenChange(open) the change. Disclosure also takes icon, size (xs sm md lg, default sm), tone, radius (default sm), disabled and children (the folded content, with the Collapse motion).',
    type: 'single keeps at most one item open; multiple allows any number.',
    variant: 'Visual form: flush rows, separated cards, or cards in the solid, subtle, soft, outline or ghost emphasis.',
    tone: 'Status colour family of the card face and text in a card emphasis; on flush and separated it colours the icon and chevron (graphic step).',
    radius: 'Item corner radius. Unset keeps the own radius (none on flush rows, md on cards).',
    shadow: 'Item elevation. Unset keeps none.',
    size: 'Header row: xs 28 / small, sm 32 / body, md 44 / body medium, lg 48 / prose (15) medium with 8px block padding.',
    gap: 'Space between items: auto (8 on cards, none on flush rows) or a gap token.',
    value: 'Controlled open item value(s): string for single, string[] for multiple.',
    defaultValue: 'Uncontrolled initially open item value(s).',
    collapsible: 'In single mode, lets the open item be closed again.',
    disabled: 'Disables every item.',
    children: 'Items (item value, trigger, content).',
  },
  events: {
    onValueChange: 'an item is opened or closed',
  },
  variants: {
    variant: 'flush = hairline rows; separated = one card per item on the surface with a hairline edge. solid, subtle, soft, outline and ghost (the common emphasis values, strongest first) = cards with the separated geometry: solid = the tone solid face with its on text (neutral is ink); subtle = the soft face plus a 1px inside tone edge; soft = the tone wash; outline = no face, a 1px tone edge; ghost = no face or edge, tone text only.',
    tone: 'Status colour family. Card emphases: the face and text family (neutral solid is ink). flush and separated: the icon and chevron take the tone graphic colour.',
    radius: 'Item corner radius (BlockRadius2: items are containers, so no full). Cards default to md; flush rows are none unless set.',
    shadow: 'Item elevation (2.0 height shadows). Default none: the hairline is the only depth cue. An elevation replaces the separated hairline (both are box-shadow).',
    gap: 'Space between items (D8). auto keeps today’s spacing: 8 between cards, none between flush rows. A token sets it: none 0, xs 4, sm 8, md 12, lg 16, xl 24.',
  },
});
