import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'tag-input',
  intent: 'Enter a list of short free values as removable tags, such as keywords or email addresses.',
  roles: ['input.text', 'choice.multi'],
  alsoFits: ['input.pick'],
  placement: ['form', 'inspector', 'overlay'],
  keywords: ['tags', 'token input', 'chips input', 'multi-value', 'recipients', 'labels', 'keywords field'],
  pairs: ['field', 'chip', 'button'],
  consider: [
    { id: 'combobox', when: 'values come from a fixed list rather than free text' },
    { id: 'badge', when: 'the tags are only shown, not edited' },
  ],
  guidance: [
    'Say in the Field hint what the tags are used for.',
  ],
  category: 'form',
  keyboard: {
    Enter: 'commit the trimmed text as a tag; ignored when empty or a duplicate',
    ',': 'same as Enter; the comma is not inserted',
    Backspace: 'with an empty control, remove the last tag',
  },
  pointer: [
    'pressing anywhere in the container focuses the control',
    'pressing a tag x removes that tag and keeps focus in the control',
    'pasting comma- or newline-separated text adds one tag per piece',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Wrap in Field; the Field label targets the control (htmlFor).',
      'The Chip remove button is 16px (below 24px); Backspace gives an equivalent keyboard path.',
      'Announce additions and removals politely (aria-live region), for example "pricing added".',
    ],
  },
  props: {
    value: 'Controlled tags.',
    defaultValue: 'Uncontrolled initial tags.',
    placeholder: 'Placeholder of the control; shown only while it is empty (text-placeholder).',
    delimiters: 'Keys that commit the typed text as a tag.',
    allowDuplicates: 'When false, adding an existing tag is ignored.',
    invalid: 'Danger edge (danger-edge); also taken from an enclosing Field with an error. Dropped while disabled.',
    disabled: 'Disables the control and the remove buttons; disabled face, edge and text. The tags take text-disabled and a border-subtle edge, the remove glyph included.',
    tone: 'Colour family of the field (see variants).',
    variant: 'Field face (see variants).',
    radius: 'Field corner by radius token.',
    gap: 'Space between the tags (see variants).',
    size: 'Minimum height xs 32 (field-xs) / sm 36 (field-sm) / md 40 (field-md) / lg 44 (field-lg), with padding 4·6 / 4·8 (tag-input-pad-sm) / 6·8 (tag-input-pad-md) / 8·10 and caption-to-body type. The text control is tag-input-row (26) tall.',
  },
  events: {
    onValueChange: 'a tag is added or removed',
  },
  variants: {
    tone: 'Colour family of the field: the edge in outline and subtle, the fill in subtle and soft (the tone wash). Focus, invalid and disabled never change with it; the tags keep the Chip look.',
    variant: 'The field face (D8 2-1). outline (default) = surface face and a 1px border edge; subtle = the soft face plus a 1px inside border; soft = the surface-muted face, no edge. Focus is a fill change in every variant (outline turns bg-sunken, subtle and soft surface-raised).',
    radius: 'Field corner by radius token. The field is one input, so full is a pill; the tags sit one step under it.',
    gap: 'Space between the tags (D8). auto is 4 (gap-xs); a token sets it: none 0, xs 4, sm 8, md 12, lg 16, xl 24.',
  },
});
