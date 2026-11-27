import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'canvas-hint',
  name: 'CanvasHint',
  category: 'canvas',
  status: 'ready',
  purpose: 'The key hints that appear at the bottom of the canvas while a gesture is running: an opaque raised strip listing the modifier keys and what they do ("⇧ constrain", "⌥ from center", "esc cancel").',
  role: null,
  slots: [
    { name: 'root', el: 'div', description: 'Opaque raised strip (surface-raised, the md height shadow), 28px tall (size md), md radius, 10px inline padding, 12px gap between hints. Centered horizontally 14px above the canvas bottom by the host.' },
    { name: 'item', el: 'span', parent: 'root', description: 'One hint: key cap, a word space (about 3px, no flex gap in the specimen), then the text.' },
    { name: 'key', el: 'kbd', parent: 'item', description: 'The key cap: a Kbd at 14px height and 10.5px type, raised like a control: control.raised fill with a 1px control.edge ring.' },
    { name: 'label', el: 'span', parent: 'item', description: 'What the key does.' },
  ],
  variants: {
    variant: { values: ['solid', 'subtle', 'soft', 'outline', 'ghost'], default: 'solid', description: 'solid = the opaque raised strip with the md height shadow (default); subtle = the soft face with a 1px inside edge (border); soft = the soft face (surface-muted); outline = no fill and a 1px edge; ghost = no strip and no shadow, so the hints float on the canvas.' },
    radius: { values: ['none', 'xs', 'sm', 'md', 'lg', 'xl'], default: 'md', description: 'Strip radius; default md.' },
    shadow: { values: ['none', 'sm', 'md', 'lg'], default: 'md', description: 'Strip height shadow; default md.' },
  },
  sizes: { values: ['xs', 'sm', 'md', 'lg'], default: 'md' },
  props: {
    variant: { type: "'solid' | 'subtle' | 'soft' | 'outline' | 'ghost'", default: 'solid', description: 'Strip emphasis (solid = the opaque raised strip).' },
    radius: { type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'", description: 'Strip radius. Unset keeps md.' },
    shadow: { type: "'none' | 'sm' | 'md' | 'lg'", description: 'Strip height shadow. Unset keeps md.' },
    size: { type: "'xs' | 'sm' | 'md' | 'lg'", default: 'md', description: 'Height, gap between hints and type: xs 20 / 8 / caption, sm 24 / 10 / small, md 28 / 12 / small (default), lg 32 / 16 / body.' },
    children: { type: 'ReactNode', required: true, description: 'CanvasHintItem elements.' },
    keys: { type: 'string', description: 'CanvasHintItem prop. The key text (⇧, ⌥, esc).' },
  },
  styles: [
    { slot: 'root', expect: { bg: 'surface-raised', radius: 'md', height: 'control-md', padX: 10, gap: 12, shadow: 'md', fg: 'text.secondary', text: 'small' } },
    { slot: 'root', when: { variant: 'outline' }, expect: { bg: 'transparent', edge: 'border' } },
    { slot: 'root', when: { radius: 'xl' }, expect: { radius: 'xl' } },
    { slot: 'root', when: { shadow: 'lg' }, expect: { shadow: 'lg' } },
    { slot: 'root', when: { size: 'lg' }, expect: { height: 'control-lg', padX: 12, gap: 16, text: 'body' } },
    { slot: 'key', expect: { bg: 'surface-raised', edge: 'border', fg: 'text.tertiary', radius: 'xs', height: 'icon-sm', weight: 500 }, note: 'Type is ui-xs with the Kbd glyph tracking (caption tracking, owner 2026-10-27 kbd proposal B), so the role check is a note, not a probe. The Kbd cap with a 16px height (Kbd default 18) and 10.5px type (ui-xs is 11). Raised like a control (owner 2026-10-27): control.raised with an inset 1px control.edge ring and no bottom lip, so the cap holds its edge on the raised strip.' },
  ],
  a11y: { notes: ['Hints are text next to key caps; the strip is aria-hidden when it only repeats the shortcut list, and role="status" is not used (it appears with the gesture, not as news).', 'Keys use words as well as glyphs where the glyph is ambiguous ("esc").'] },
  policies: ['P1', 'P5', 'P6'],
  flags: { floating: true },
  composition: { uses: ['kbd'] },
  examples: [],
  usage: [
    'Fixture convention: render(props) renders the three hints “⇧ constrain”, “⌥ from center”, “esc cancel”.',
    'The specimen overrides the Kbd height and font (.cv-hint .kbd: 16px, 10.5px); the key slot reproduces that, so CanvasHintItem must not reuse the Kbd component unmodified. Open question: add a size="sm" to Kbd instead of a local key cap.',
    'Used by the canvas-overlays example (see CanvasSelection).',
  ],
});
