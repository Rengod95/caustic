import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'app-tile',
  name: 'AppTile',
  category: 'card',
  status: 'ready',
  purpose: 'The tile card: one target with a glyph, a name and a two-line description, for an app, a plugin or a link in a grid. It has two free slots (trailing at the top right beside the tile, meta under the description). The whole tile is one target; a Menu put in trailing is a separate control that owns its own open state.',
  description: 'One tile per target. It replaces the former link card: the glyph row is spaced 16 from the text, the name and the description sit 2 apart. The tile draws no mark or status of its own: the caller puts what it needs in the trailing and meta slots.',
  role: null,
  slots: [
    { name: 'root', el: 'div', description: 'Wrapper, position relative. Holds the face and the trailing box as siblings, so no button is nested in a button.' },
    { name: 'face', el: 'button', parent: 'root', description: 'The tile target: a button (or the single child with asChild). Grid of glyph row, text block and meta line, 16px between them; surface fill with the 1px inside line, lg radius, 16px inset, minimum height 132. Hover and press lay the fill overlays; focus draws the focus ring.' },
    { name: 'head', el: 'span', parent: 'face', description: 'The glyph row holding the glyph. Absent when there is no glyph.' },
    { name: 'glyph', el: 'span', parent: 'head', required: false, description: 'The icon slot: a 36px rounded square on surface-muted with the 18px glyph centred. aria-hidden. A muted tile takes text-tertiary.' },
    { name: 'trailing', el: 'div', parent: 'root', required: false, description: 'Box at the top right (right 12, top 16) as high as the glyph box (36), 8px gap, outside the face. Free content: a Menu (its own open state), a mark, a status dot, a Badge. The box passes clicks through and its children take them, so a menu choice never reaches the tile click. The tile draws nothing here by itself.' },
    { name: 'text', el: 'span', parent: 'face', description: 'Grid with a 2px gap holding the name and the description.' },
    { name: 'title', el: 'span', parent: 'text', description: 'The name: title-sm, one line, truncated. text-secondary when muted.' },
    { name: 'description', el: 'span', parent: 'text', required: false, description: 'The description: body in text-secondary, clamped to two lines.' },
    { name: 'meta', el: 'span', parent: 'face', required: false, description: 'Free line under the text, small in text-tertiary, 6px gap. The tile draws nothing here by itself.' },
    { name: 'menu', el: 'div', parent: 'root', required: false, description: 'Box at the top right (right 12, top 16) as high as the glyph box (36), holding the Menu whose trigger is an IconButton xs ghost with an ellipsis. Outside the face, so a menu choice never reaches the tile click.' },
  ],
  variants: {},
  props: {
    icon: { type: 'ReactNode', description: 'The glyph: an icon, a monogram or an image, centred in the 36px box.' },
    title: { type: 'ReactNode', required: true, description: 'The name, one line.' },
    description: { type: 'ReactNode', description: 'The description, two lines then clamped.' },
    muted: { type: 'boolean', default: false, description: 'Dims the glyph and the name (an app that is off).' },
    trailing: { type: 'ReactNode', description: 'Free content at the top right beside the tile (slot trailing): a Menu that owns its open state, a mark or a Badge.' },
    meta: { type: 'ReactNode', description: 'Free content on its own line under the description (slot meta).' },
    asChild: { type: 'boolean', default: false, description: 'Renders the tile as its single child (for example an a with href); the tile content is placed inside it.' },
    onClick: { type: 'MouseEventHandler<HTMLButtonElement>', description: 'Activates the tile.' },
  },
  events: {
    onClick: { payload: 'MouseEvent', when: 'the tile is activated by pointer, Enter or Space' },
  },
  styles: [
    { slot: 'face', expect: { bg: 'surface', radius: 'lg', minHeight: 132, padX: 16, padY: 16, gap: 16 } },
    { slot: 'text', expect: { gap: 2 } },
    { slot: 'title', expect: { text: 'title-sm', fg: 'text' } },
    { slot: 'title', when: { muted: true }, expect: { fg: 'text-secondary' } },
    { slot: 'description', expect: { text: 'body', fg: 'text-secondary' } },
  ],
  behavior: {
    keyboard: { Tab: 'the tile and a Menu trigger in trailing are two separate tab stops', Enter: 'activates the focused tile or opens the focused Menu trigger', Space: 'activates the focused tile or opens the focused Menu trigger', Escape: 'closes an open Menu' },
    pointer: ['clicking the tile calls onClick', 'a Menu in trailing opens from its own trigger without calling onClick'],
    scenarios: [
      { name: 'activate', props: {}, steps: [{ do: 'click', slot: 'face' }], expect: [{ event: 'onClick', calls: 1 }] },
    ],
  },
  a11y: {
    labelRequired: true,
    attrs: {},
    notes: [
      'The tile is a button whose name is its title and description. A Menu in trailing is a separate sibling with its own labelled trigger, so no interactive element is nested.',
      'Focus draws the focus ring on the face and on a trigger in trailing; the ring is never the only state cue. Whatever the caller puts in trailing or meta must carry its state in text as well as colour.',
    ],
  },
  policies: ['P5'],
  composition: { uses: ['icon-button', 'menu'] },
  examples: [
    { id: 'app-tile-slots', title: 'Slots and muted', doc: 'react#app-tile-slots' },
    { id: 'app-tile-menu', title: 'Menu in trailing', doc: 'react#app-tile-menu' },
    { id: 'app-tile-link', title: 'As a link or an action', doc: 'react#app-tile-link' },
    { id: 'app-tile-plain', title: 'Without a trailing slot, clamped text', doc: 'react#app-tile-plain' },
  ],
  usage: [
    'One tile per app or plugin in a grid; wrap each in a list item and give the grid a fixed minimum column width.',
    'For actions, put a Menu with an IconButton trigger in trailing. The Menu owns its open state; the tile has no menu props.',
    'Put a mark, a status dot or a Badge in trailing and a status line in meta. Say the state in text as well as colour.',
    'Use muted for an app that is switched off.',
    'A tile that only navigates can be an anchor with asChild; keep a Menu in trailing for the actions beyond opening it.',
  ],
});
