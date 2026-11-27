import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'caption',
  name: 'Caption',
  category: 'primitive',
  status: 'ready',
  purpose: 'A short description paragraph under a section title or beside a control: one or two sentences of body text.',
  description: 'A paragraph with no margin of its own; the parent spaces it with gap. Secondary colour by default (the description of a control); muted for meta and hints (tertiary). It is the one description primitive, so section, row and field descriptions share its size and colour.',
  role: null,
  slots: [
    { name: 'root', el: 'p', description: 'The paragraph: m-0, font-ui, 13 / 18 (md) or 12 / 18 (sm), text-secondary (muted: text-tertiary). as changes the element. role passes through; role="alert" is for error text that appears after an action.' },
  ],
  variants: {},
  sizes: { values: ['sm', 'md'], default: 'md' },
  props: {
    children: { type: 'ReactNode', required: true, description: 'The text: one or two sentences.' },
    size: { type: "'sm' | 'md'", default: 'md', description: 'Type size: md 13 / 18 (body), sm 12 / 18 (small).' },
    muted: { type: 'boolean', default: false, description: 'Colour: false is text-secondary, the description of a control; true is text-tertiary, for meta and hints.' },
    maxWidth: { type: 'boolean', default: false, description: 'Caps the line length at 60 characters, the measure SectionHeader uses. Use it on a long description.' },
    as: { type: "'p' | 'div' | 'span'", default: 'p', description: 'Element to render.' },
    role: { type: 'string', description: 'Passes through to the element. role="alert" for error text that appears after an action; it follows the same colour rule.' },
  },
  styles: [
    { slot: 'root', expect: { fg: 'text-secondary', text: 'body' }, note: 'The default caption: secondary text at body size, 13 / 18, with no margin.' },
    { slot: 'root', when: { size: 'sm' }, expect: { text: 'small' } },
    { slot: 'root', when: { muted: true }, expect: { fg: 'text-tertiary' } },
  ],
  policies: ['P6'],
  examples: [{ id: 'captions', title: 'Captions under a title', doc: 'caption#captions' }],
  usage: [
    'Use Caption for one or two sentences under a section title or beside a control.',
    'Keep the default secondary colour for the description of what a control does. Set muted for meta and hints: a count, a timestamp, a format note.',
    'Use size sm (12 / 18) for dense rows and meta. Keep md (13 / 18) for section and form text.',
    'Set maxWidth on a long description so the line stays near 60 characters. Leave it off a one-line label.',
    'Pass role="alert" for error text that appears after an action fails. It follows the same colour rule as other captions.',
    'Use Alert for a result or problem that needs a box and an icon, an IconButton with a Tooltip or Popover for help behind an icon, SectionHeader for a section title, and the Field description slot for a field\'s own help.',
  ],
});
