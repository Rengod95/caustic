import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'separator',
  name: 'Separator',
  category: 'structure',
  status: 'ready',
  purpose: 'A 1px divider that always fills its container: a horizontal rule (the full width), a vertical rule between inline items (the full height of the row) or a rule with a centered label. The space around it is set with spacing.',
  role: 'separator',
  slots: [
    { name: 'root', el: 'div', role: 'separator', description: 'Plain rule (Radix Separator): the 1px line itself. With a label it becomes a flex row that holds the two lines and the label.' },
    { name: 'line', el: 'span', parent: 'root', required: false, description: 'Labeled only: two flexible 1px lines either side of the label.' },
    { name: 'label', el: 'span', parent: 'root', required: false, description: 'Labeled only: short centered text, uppercase with the caption tracking (0.06em) like a section eyebrow (owner 2026-10-28).' },
  ],
  variants: {
    variant: { values: ['solid', 'soft', 'outline'], default: 'solid', description: 'Line strength: solid = the default line (border.default); soft = lighter (border.subtle); outline = stronger (border.strong).' },
    orientation: { values: ['horizontal', 'vertical'], default: 'horizontal', description: 'vertical stretches to the height of its flex row (align-self: stretch).' },
    spacing: { values: ['none', 'xs', 'sm', 'md', 'lg', 'xl'], default: 'none', description: 'Space kept on both sides across the line: above and below a horizontal rule, left and right of a vertical one. none 0, xs 4, sm 8, md 12, lg 16, xl 24 px.' },
  },
  sizes: { values: ['xs', 'sm', 'md', 'lg'], default: 'md' },
  props: {
    variant: { type: "'solid' | 'soft' | 'outline'", default: 'solid', description: 'Line strength: solid = the default line (border.default); soft = lighter (border.subtle); outline = stronger (border.strong).' },
    spacing: { type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'none', description: 'Space kept on both sides across the line (margin above and below a horizontal rule, left and right of a vertical one): none 0, xs 4, sm 8, md 12, lg 16, xl 24 px.' },
    size: { type: "'xs' | 'sm' | 'md' | 'lg'", default: 'md', description: 'Line thickness and label scale: xs 0.5px / caption, gap 6; sm 1px / ui-xs, gap 8; md 1px / ui-sm, gap 12 (default); lg 2px / ui, gap 16.' },
    orientation: { type: "'horizontal' | 'vertical'", default: 'horizontal', description: 'Direction of the rule.' },
    decorative: { type: 'boolean', default: true, description: 'true removes the separator role (purely visual); false keeps role="separator" with aria-orientation.' },
    label: { type: 'ReactNode', description: 'Centered label; horizontal only.' },
  },
  styles: [
    { slot: 'root', when: { orientation: 'horizontal' }, expect: { bg: 'border', height: 1 } },
    { slot: 'root', when: { orientation: 'vertical' }, expect: { bg: 'border', width: 1 } },
    { slot: 'root', when: { label: 'or continue with' }, expect: { bg: 'transparent', fg: 'text.tertiary', gap: 12, text: 'small', weight: 400 } },
    { slot: 'line', when: { label: 'or continue with' }, expect: { bg: 'border', height: 1 } },
    { slot: 'label', when: { label: 'or continue with' }, expect: { fg: 'text.tertiary' }, note: 'A heading, not body copy floating on the line (owner 2026-10-28, proposal A): text-transform uppercase and letter-spacing var(--cs-text-caption-tracking); the size keeps its type step.' },
    { slot: 'root', when: { variant: 'soft' }, expect: { bg: 'border.subtle' } },
    { slot: 'root', when: { size: 'lg' }, expect: { height: 2 } },
  ],
  a11y: { notes: ['Decorative by default. Use decorative={false} only when the divider separates distinct regions that assistive tech should announce.', 'A label is read as normal text; do not put actions inside.'] },
  policies: ['P6'],
  composition: { uses: ['progress', 'button'], radix: [] },
  examples: [{ id: 'spacing', title: 'Spacing', doc: 'separator#spacing' }, { id: 'separator-and-spinner', title: 'Separator & spinner', doc: 'separator#separator-and-spinner' }],
  usage: [
    'Use a rule to divide, not to decorate; prefer spacing when grouping is already clear.',
    'The vertical rule takes its height from the row it sits in.',
    '`uses: progress, button` is for the example fixture only (the Saving button is Button loading).',
  ],
});
