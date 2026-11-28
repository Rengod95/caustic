import { defineEntry, type CatalogEntryInput } from '../schema.ts';

const entry: CatalogEntryInput = defineEntry({
  id: 'kbd',
  intent: 'Show a keyboard key or shortcut chord inline with text, menus or tooltips.',
  roles: ['display.status'],
  placement: ['inline', 'overlay', 'toolbar'],
  keywords: ['keyboard shortcut', 'hotkey', 'keycap', 'key binding', 'accelerator', 'key'],
  pairs: ['tooltip', 'menu', 'button', 'input'],
  consider: [
    { id: 'badge', when: 'it shows a status, a count or a token name' },
  ],
  guidance: [
    'Use one Kbd per chord, as in <Kbd>⌘K</Kbd>, rather than one per key.',
  ],
  category: 'primitive',
  a11y: {
    labelRequired: false,
  },
  props: {
    children: 'Key label, e.g. ⌘K.',
    tone: 'Colour of the cap.',
    variant: 'Emphasis: ink or tone solid fill, soft face with an edge (subtle), soft face, the resting key (outline), or text only.',
    radius: 'Corner radius token; unset is sm.',
    size: 'Cap height on the tag scale: xs 20 / caption, sm 24 / small, md 28 / body, lg 32 / prose. An svg icon is the same px as the text of its size (11, 12, 13, 15). Every size adds the 0.06em chord tracking.',
  },
  variants: {
    tone: 'Colour of the cap. neutral is ink (solid) or the resting key (outline); a status tone colours the face, text and edge per variant.',
    variant: 'Emphasis, strongest first. solid = ink (neutral: surface-inverse with text-inverse) or the tone solid face with its on text; subtle = the soft face plus a 1px inside edge in the tone (neutral: border); soft = surface-muted (neutral) or the tone wash with its text; outline (default) = the resting key: surface-muted face, a border hairline and a 1px bottom lip in border (a tone: no face, a 1px tone edge and lip, tone text); ghost = text only.',
    radius: 'Corner radius token of the cap. Default sm. full is allowed because a key is one piece.',
  },
});
export default entry;
