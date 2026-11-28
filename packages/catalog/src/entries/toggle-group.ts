import { defineEntry, type CatalogEntryInput } from '../schema.ts';

export const entry: CatalogEntryInput = defineEntry({
  id: 'toggle-group',
  intent:
    'A row of icon toggles that keep state: several on at once, like formatting, or one of a few, like alignment.',
  roles: ['choice.multi', 'choice.single'],
  alsoFits: ['property.editor', 'action.group'],
  placement: ['toolbar', 'inspector', 'overlay'],
  keywords: [
    'toggle buttons',
    'formatting bar',
    'text style',
    'bold italic',
    'alignment toggles',
    'pressed buttons',
  ],
  pairs: ['floating-bar', 'tooltip', 'text-properties', 'separator'],
  consider: [
    { id: 'button-group', when: 'the items are actions and nothing stays pressed' },
    { id: 'segmented-control', when: 'the options are text labels for a view or mode' },
    { id: 'icon-button', when: 'there is a single toggle on its own' },
  ],
  guidance: ['Give every item a label; it becomes the aria-label and a tooltip.'],
  category: 'form',
  keyboard: {
    ArrowRight: 'move focus to the next item',
    ArrowLeft: 'move focus to the previous item',
    Space: 'toggle the focused item',
    Enter: 'toggle the focused item',
    Tab: 'enter / leave the group (roving focus)',
  },
  pointer: ['click toggles an item', 'in single mode, clicking the on item keeps it on'],
  a11y: {
    labelRequired: true,
    notes: [
      'Root needs aria-label (e.g. "Text style"); every icon item needs aria-label.',
      'multiple: items are buttons with aria-pressed. single: items have role="radio" with aria-checked, and the root stays role="group".',
      'Roving tabindex: one tab stop for the whole group.',
    ],
  },
  parts: {
    ToggleGroupItem: 'One icon toggle; give it a name with label or aria-label.',
  },
  props: {
    type: 'single keeps exactly one item on (never deselects); multiple lets any combination be on.',
    variant: 'Track look (see variants).',
    radius: 'Track corner by radius token.',
    size: 'Item size: 24 / 28 / 32 / 40px (control-sm … control-xl) for xs / sm / md / lg; icons stay 14px.',
    value: 'Controlled value: the on item (single) or items (multiple).',
    defaultValue: 'Uncontrolled initial value.',
    disabled: 'Disables every item.',
    orientation: 'Arrow-key axis and layout.',
    children: 'ToggleGroupItem elements, each with a value and a name (label or aria-label).',
    label:
      'On ToggleGroupItem: the name of an icon-only item, rendered as aria-label and shown in a Tooltip on hover and focus. aria-label alone names the item without a tooltip.',
  },
  events: {
    onValueChange: 'an item is toggled (single: only when the selection changes to another item)',
  },
  variants: {
    variant:
      'Track: soft = inset fill with a border.subtle hairline (the default); outline = transparent with a border.default hairline; solid = neutral.track fill, no edge; ghost = no fill, no edge.',
    radius: 'Track corner; xl is the built-in radius (the items keep md, track minus padding).',
  },
});
