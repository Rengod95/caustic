import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'kind-glyph',
  name: 'KindGlyph',
  category: 'primitive',
  status: 'ready',
  purpose: 'A plugin kind as a small line glyph: inject, hook, drive, tool or block. It sits inside text or beside a kind name.',
  description: 'A 12-unit line drawing scaled to the icon size (12, 14, 16 or 20px). Each kind takes its category hue: inject cobalt, hook yellow, drive purple, tool green; block is neutral. The stroke is 1px on screen at every size. The glyph has no face; use KindTile for a coloured square.',
  role: null,
  slots: [
    { name: 'root', el: 'svg', description: 'The glyph: viewBox 0 0 12 12, fill none, stroke currentColor, round caps and joins, 1px non-scaling strokes. aria-hidden unless a title is given; then role img with aria-label.' },
  ],
  variants: {
    kind: { values: ['inject', 'hook', 'drive', 'tool', 'block'], default: 'inject', description: 'Content kind of the plugin (D8 axis kind). inject = an arrow into a bar (cobalt), hook = a diamond door (yellow), drive = a double chevron (purple), tool = a plug (green), block = a square split in two (neutral, text-secondary). The colour comes from the kind unless colored is false.' },
  },
  sizes: { values: ['xs', 'sm', 'md', 'lg'], default: 'xs' },
  props: {
    kind: { type: "'inject' | 'hook' | 'drive' | 'tool' | 'block'", required: true, description: 'Content kind of the plugin. Picks the drawing and the category hue.' },
    size: { type: "'xs' | 'sm' | 'md' | 'lg'", default: 'xs', description: 'Icon size on the icon scale: xs 12, sm 14, md 16, lg 20 px.' },
    colored: { type: 'boolean', default: true, description: 'true takes the kind colour (the mark tone of its category). false inherits the text colour (currentColor), for use on a coloured face or in a tinted row.' },
    title: { type: 'string', description: 'Accessible name. Given: role img with this label. Unset: the glyph is decorative (aria-hidden).' },
  },
  styles: [
    { slot: 'root', expect: { fg: 'category-cobalt', height: 'icon-xs', width: 'icon-xs' }, note: 'Default kind inject: the cobalt mark colour at the xs icon size (12px).' },
    { slot: 'root', when: { kind: 'hook' }, expect: { fg: 'category-yellow' } },
    { slot: 'root', when: { kind: 'drive' }, expect: { fg: 'category-purple' } },
    { slot: 'root', when: { kind: 'tool' }, expect: { fg: 'category-green' } },
    { slot: 'root', when: { kind: 'block' }, expect: { fg: 'text-secondary' }, note: 'block has no hue: it takes the neutral secondary text colour.' },
    { slot: 'root', when: { size: 'sm' }, expect: { height: 'icon-sm', width: 'icon-sm' } },
    { slot: 'root', when: { size: 'md' }, expect: { height: 'icon-md', width: 'icon-md' } },
    { slot: 'root', when: { size: 'lg' }, expect: { height: 'icon-lg', width: 'icon-lg' } },
    { slot: 'root', when: { colored: false }, expect: { height: 'icon-xs', width: 'icon-xs' }, note: 'No colour class: the glyph takes the text colour around it (currentColor). The stroke stays 1px.' },
  ],
  behavior: {
    scenarios: [
      { name: 'decorative without a title', steps: [], expect: [{ slot: 'root', attr: { 'aria-hidden': 'true' } }] },
      { name: 'named with a title', props: { title: 'Inject' }, steps: [], expect: [{ slot: 'root', attr: { role: 'img', 'aria-label': 'Inject', 'aria-hidden': null } }] },
      { name: 'kind is reflected', props: { kind: 'tool' }, steps: [], expect: [{ slot: 'root', attr: { 'data-kind': 'tool' } }] },
    ],
  },
  a11y: {
    labelRequired: false,
    minHit: 12,
    notes: [
      'Decorative by default (aria-hidden), so the kind name must be written beside the glyph.',
      'With a title the glyph is role img named by the title.',
      'minHit is the glyph size, not a hit area: the glyph is never a target.',
    ],
  },
  policies: ['P6'],
  examples: [{ id: 'kind-glyphs', title: 'Kind glyphs', doc: 'kind-glyph#kind-glyphs' }],
  usage: [
    'Use KindGlyph for a plugin kind inside text or beside its name, where the name carries the meaning.',
    'Use KindTile instead when the kind needs its own coloured square, such as a list row or a card header.',
    'Keep the default size xs (12) beside caption and body text in rows. Step up to sm, md or lg only where the glyph sits beside larger text.',
    'Set colored to false on a coloured face so the glyph takes that face\'s text colour.',
    'Give title only when the glyph is the only thing that names the kind. Otherwise leave it decorative.',
  ],
});
