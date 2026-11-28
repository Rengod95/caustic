import { defineEntry, type CatalogEntryInput } from '../schema.ts';

export const entry: CatalogEntryInput = defineEntry({
  id: 'picker-trigger',
  intent:
    'A field-looking button that shows the current value and opens a picker, menu or popover.',
  roles: ['input.pick'],
  alsoFits: ['property.editor', 'overlay.anchored'],
  placement: ['inspector', 'form', 'toolbar'],
  keywords: [
    'dropdown button',
    'select trigger',
    'menu button',
    'dropdown field',
    'inspector select',
    'popup button',
  ],
  pairs: ['popover', 'menu', 'field', 'calendar'],
  consider: [
    { id: 'select', when: 'you need a list of values with the listbox built in' },
    { id: 'combobox', when: 'the list is long enough to search' },
    { id: 'button', when: 'pressing it runs an action rather than choosing a value' },
  ],
  guidance: [
    'It has no popup logic: pass aria-haspopup, aria-expanded and the open handler, or use asChild under a trigger.',
    'variant="soft" is the sunken well of an inspector row; the other variants are the form field look.',
  ],
  category: 'form',
  keyboard: {
    Enter: 'activate',
    Space: 'activate',
  },
  pointer: ['pressing anywhere in the box activates it; the box is a single hit target'],
  a11y: {
    labelRequired: true,
    notes: [
      'Wrap in Field so the label, hint and error are wired (aria-labelledby / aria-describedby).',
      'The trailing slot and a leading icon are aria-hidden.',
      'The focus ring is the standard one (--cs-focus) on the box, as Input and Textarea, with the edge the box rests on.',
    ],
  },
  props: {
    variant:
      'bare = no face or edge of its own (Select and Combobox bring the field look of Input). Field emphasis. outline (default) = the opaque surface fill with a border.default edge (a hue: its border 6); solid = surface.base with the edge; ghost = no fill or edge until hover (neutral.hover). soft = the inspector appearance:neutral.well, no edge, neutral.hover under the pointer, the same well while focused (focus never changes the fill), on the control scale (xs 24 / sm 28 / md 32 / lg 40, ui-sm type, ui at lg) with the size radius (md, md, lg, xl); a hue fills it with its soft 3 (hover soft-hover 4).',
    radius:
      'Corner radius of the field by radius token. xl (the default) keeps the box radius (xl, or the size radius for soft).',
    size: 'Height, inline padding and type: xs field-xs / 8 / ui-sm, sm field-sm / 10 / ui, md field-md / 12 / ui, lg field-lg / 14 / ui-md (32, 36, 40, 44; under data-density="desktop" 24, 28, 32, 40). soft (inspector) is on the control scale: xs 24 / 8 / ui-xs / 12px glyphs, sm 28 / 10 / ui-sm, md 32 / 10 / ui-sm (the inspector row), lg 40 / 12 / ui / 16px glyphs.',
    leading:
      'Slot before the value: any icon or chip. The box is one text line high and centres its content.',
    trailing:
      'Slot after the value: any icon, a quiet detail, or both. There is no built-in chevron; pass <PickerTriggerChevron kind="select | dropdown" /> for the usual chevron.',
    placeholder: 'Shown, in the placeholder color, when there are no children.',
    open: 'Mirrors the popup state; sets aria-expanded and data-state="open".',
    invalid:
      'Danger border-strong edge; also taken from an enclosing Field with an error. Dropped while disabled.',
    disabled: 'Native disabled.',
    asChild: 'Render the child element (a Radix Trigger) with trigger styling.',
    children: 'The value text.',
  },
  events: {
    onClick: 'activated by pointer, Enter or Space, and not disabled',
  },
  variants: {
    variant:
      'bare = no face or edge of its own: Select and Combobox pass it and bring the field look of Input themselves. Field emphasis. outline (default) = the opaque surface fill with a border.default edge (a hue: its border 6); solid = surface.base with the edge; ghost = no fill or edge until hover (neutral.hover). soft = the inspector appearance:neutral.well, no edge, neutral.hover under the pointer, the same well while focused (focus never changes the fill), on the control scale (xs 24 / sm 28 / md 32 / lg 40, ui-sm type, ui at lg) with the size radius (md, md, lg, xl); a hue fills it with its soft 3 (hover soft-hover 4).',
    radius:
      'Corner radius of the field by radius token. xl (the default) keeps the box radius: xl for the field variants, the size radius for soft; any other value replaces it.',
  },
});
