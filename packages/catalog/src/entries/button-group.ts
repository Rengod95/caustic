import { defineEntry, type CatalogEntryInput } from '../schema.ts';

export const entry: CatalogEntryInput = defineEntry({
  id: 'button-group',
  intent:
    'Keep a row of related plain actions together on a small inset track, like the align bar of an inspector.',
  roles: ['action.group'],
  alsoFits: ['property.editor', 'canvas.control'],
  placement: ['inspector', 'toolbar', 'card', 'overlay'],
  keywords: [
    'align bar',
    'alignment buttons',
    'attached buttons',
    'button bar',
    'action group',
    'distribute',
  ],
  pairs: ['icon-button', 'button', 'section-header', 'tooltip'],
  consider: [
    { id: 'toggle-group', when: 'items stay pressed to show a state' },
    { id: 'segmented-control', when: 'the row picks one mode among several' },
    { id: 'floating-bar', when: 'it is a full toolbar of tools with shortcuts over the canvas' },
  ],
  guidance: [
    'Nothing stays pressed: each item fires its own action.',
    'Only direct Button and IconButton children take the group size; a wrapped item keeps its own.',
  ],
  category: 'primitive',
  keyboard: {
    Tab: 'each item is a tab stop',
    Enter: 'activate the focused item',
    Space: 'activate the focused item',
  },
  pointer: [
    'hover lifts a ghost item: control.raised with the control edge (the segmented thumb look)',
    'pressing an item runs its action once; the group keeps no selected state',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'The group needs an aria-label ("Align"); every IconButton item needs its own label.',
      'Alignment icons are align-start-vertical / align-center-vertical / align-end-vertical (left, horizontal centers, right) and align-start-horizontal / align-center-horizontal / align-end-horizontal (top, vertical centers, bottom), 16px.',
    ],
  },
  props: {
    variant: 'Track emphasis.',
    radius: 'Track radius. Unset keeps lg.',
    size: 'Size of the items that set none of their own (IconButton and Button: 24, 28, 32, 40) and the separator height (16, 20, 24, 32).',
    'aria-label': 'Names the group ("Align", "Edit").',
    children: 'IconButton and Button elements, with ButtonGroupSeparator between runs.',
  },
  events: {
    onClick:
      'an item is pressed (the click bubbles from the item to the group; put the action in the item handler)',
  },
  variants: {
    variant:
      'The track: soft = neutral.track; solid = an opaque surface (surface.base); outline = a 1px border and no fill; ghost = no track. The items keep their own variant (ghost by default for IconButton).',
    radius: 'Track radius; default lg (the items keep md, concentric with the 2px padding).',
  },
});
