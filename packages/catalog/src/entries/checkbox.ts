import { defineEntry, type CatalogEntryInput } from '../schema.ts';

const entry: CatalogEntryInput = defineEntry({
  id: 'checkbox',
  intent: 'Mark options on or off in a form that is saved, with a mixed state for a partly checked set.',
  roles: ['choice.multi', 'choice.toggle'],
  alsoFits: ['collection.list', 'property.editor'],
  placement: ['form', 'card', 'inspector', 'overlay', 'inline'],
  keywords: ['tick box', 'check mark', 'select all', 'indeterminate', 'tri-state', 'opt in'],
  pairs: ['field', 'button', 'table', 'list'],
  consider: [
    { id: 'switch', when: 'the setting takes effect at once, with no save step' },
    { id: 'choice-group', when: 'each option needs a description, a price or a larger target' },
  ],
  guidance: [
    'Use the mixed state on a parent checkbox when only some of its children are checked.',
  ],
  category: 'form',
  keyboard: {
    Space: 'toggle',
  },
  a11y: {
    labelRequired: true,
    notes: [
      'Boundary is 3:1 against the surface (border-strong).',
    ],
  },
  props: {
    checked: 'Controlled state.',
    defaultChecked: 'Uncontrolled initial state.',
    tone: 'Colour of the checked and mixed box. neutral is ink.',
    variant: 'Emphasis of the checked and mixed box.',
    size: 'Box and mark: xs 14 / 10, sm 16 / 12, md 18 / 14 (size-check, the radio size), lg 20 / 16 (default).',
    disabled: 'Disables the box.',
    invalid: 'Danger edge, shown together with the focus ring; sets aria-invalid.',
  },
  events: {
    onCheckedChange: 'the user toggles it; mixed becomes checked',
  },
  variants: {
    tone: 'Colour of the checked and mixed box. neutral is ink, the default; the status tones colour the box only. The unchecked box is the same in every tone.',
    variant: 'Checked / mixed emphasis: solid = tone solid fill with the tone on mark (default; neutral is surface-inverse with a text-inverse mark); subtle = soft plus a 1px tone edge (neutral: border); soft = tone wash fill, tone text mark; outline = 1.5px tone edge (border-strong for neutral), tone text mark; ghost = the mark alone in tone text.',
  },
});
export default entry;
