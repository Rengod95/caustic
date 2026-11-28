import { defineEntry, type CatalogEntryInput } from '../schema.ts';

const entry: CatalogEntryInput = defineEntry({
  id: 'switch',
  intent: 'Turn a setting on or off with an effect that applies at once, with no save step.',
  roles: ['choice.toggle'],
  alsoFits: ['property.editor'],
  placement: ['form', 'inspector', 'card', 'overlay', 'end'],
  keywords: ['toggle', 'toggle switch', 'on/off', 'light switch', 'preference', 'enable'],
  pairs: ['field', 'list', 'card', 'section-header'],
  consider: [
    { id: 'checkbox', when: 'the change waits for the form to be saved' },
    { id: 'icon-button', when: 'the toggle lives in a toolbar or row as an icon' },
  ],
  category: 'form',
  keyboard: {
    Space: 'toggle',
    Enter: 'toggle',
  },
  pointer: [
    'the capsule thumb widens to the press width (48 / 32px) while held',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Label it with aria-label or a visible label element.',
    ],
  },
  props: {
    tone: 'Colour of the on state.',
    variant: 'Look of the track (see variants).',
    size: 'Track and capsule thumb: xs 28×16 (thumb 16×12), sm 34×20 (20×16), md 40×24 (24×20, default), lg 48×28 (28×24).',
    checked: 'Controlled state.',
    defaultChecked: 'Uncontrolled initial state.',
    disabled: 'Disables the switch.',
  },
  events: {
    onCheckedChange: 'the user toggles it',
  },
  variants: {
    tone: 'Colour family of the on state (track and thumb). neutral is ink, the default; the status tones colour the on state only.',
    variant: 'solid = tone solid track when on; the thumb is the same light control thumb on every status tone (neutral: surface-inverse track, text-inverse thumb, so the ink track inverts in both themes); subtle = off: a darker track with a border-strong edge, on: tone wash track with a tone solid thumb and no edge; outline = transparent track with a border-strong edge, tone edge when on, tone solid thumb.',
  },
});
export default entry;
