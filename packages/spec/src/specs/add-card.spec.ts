import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'add-card',
  name: 'AddCard',
  category: 'card',
  status: 'ready',
  purpose: 'The create tile at the end of a grid of cards: a button with a dashed edge, a plus icon and a label.',
  description: 'AddCard is a transparent button with a 1px dashed edge, the icon and the label centred in a row, at least 76px tall and as wide as its grid cell. Hover lays the fill-hover overlay over the face and lifts a neutral label to text; pressing lays fill-pressed. The dashed edge and the box do not move. A status tone takes its text and its dashed edge.',
  role: 'button',
  slots: [
    { name: 'root', el: 'button', role: 'button', description: 'A button, type button, the width of its cell, min-height 76px (card-add), radius md, the card inset as padding, 6px between the icon and the label, content centred both ways. Outline 1px dashed border-strong, offset -1px (an outline, not a box-shadow). Secondary text, body type.' },
    { name: 'icon', el: 'span', parent: 'root', description: 'The glyph (14px, icon-sm, aria-hidden). A plus unless icon says otherwise.' },
  ],
  variants: {
    tone: { values: ['neutral', 'success', 'warning', 'danger', 'info'], default: 'neutral', description: 'Status colour. neutral is secondary text on a border-strong edge. A status tone takes its text and its dashed edge.' },
    radius: { values: ['none', 'xs', 'sm', 'md', 'lg', 'xl'], default: 'md', description: 'Corner radius by radius token. md matches the cards in the grid.' },
  },
  states: {
    hover: { pseudo: ['hover'] },
    'focus-visible': { pseudo: ['focus', 'focus-visible'] },
    disabled: { props: { disabled: true } },
  },
  props: {
    tone: { type: "'neutral' | 'success' | 'warning' | 'danger' | 'info'", default: 'neutral', description: 'Status colour (text and dashed edge).' },
    radius: { type: "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'md', description: 'Corner radius (radius token).' },
    icon: { type: 'ReactNode', description: 'The leading glyph. Default: a plus.' },
    disabled: { type: 'boolean', default: false, description: 'Blocks activation; the label and edge take the disabled colours.' },
    children: { type: 'ReactNode', required: true, description: 'The label: what is created ("Add axis").' },
  },
  events: {
    onClick: { payload: 'MouseEvent<HTMLButtonElement>', when: 'the tile is pressed' },
  },
  styles: [
    { slot: 'root', expect: { fg: 'text-secondary', radius: 'md', minHeight: 'card-add', cursor: 'pointer', gap: 6 }, note: 'Outline 1px dashed border-strong, offset -1px. Content centred both ways, 6px between the 14px icon and the label.' },
    { slot: 'root', when: { state: 'hover' }, expect: { fg: 'text' }, note: 'Hover lays fill-hover over its face and lifts the label to text (a toned tile keeps its tone text). The dashed edge does not change; no lift.' },
    { slot: 'root', when: { state: 'focus-visible' }, expect: { ring: 'focus' } },
    { slot: 'root', when: { tone: 'info' }, expect: { fg: 'info-text' }, note: 'A status tone takes its text and its dashed edge.' },
    { slot: 'root', when: { radius: 'lg' }, expect: { radius: 'lg' } },
    { slot: 'root', when: { state: 'disabled' }, expect: { fg: 'text-disabled' }, note: 'Disabled blocks the pointer and takes the disabled text and the subtle dashed edge.' },
    { slot: 'icon', expect: { height: 'icon-sm', width: 'icon-sm' } },
  ],
  behavior: {
    keyboard: { Enter: 'presses the tile', Space: 'presses the tile' },
    pointer: ['hover lays the fill-hover overlay over the face and pressing lays fill-pressed; the dashed edge does not change'],
    scenarios: [
      { name: 'click fires onClick', steps: [{ do: 'click', slot: 'root' }], expect: [{ event: 'onClick', calls: 1 }] },
    ],
  },
  a11y: {
    minHit: 24,
    notes: [
      'AddCard is a native button named by its label; name what it creates ("Add axis"), not just "Add".',
      'The icon is aria-hidden; the label carries the meaning.',
    ],
  },
  policies: ['P5', 'P6'],
  flags: { floating: false, agent: false, field: false, motionLoop: false, frost: false },
  composition: { uses: [], radix: [] },
  examples: [
    { id: 'add-card', title: 'Add cards', doc: 'add-card#add-card' },
  ],
  usage: [
    'Put one AddCard last in a grid of cards or tiles; it fills its cell and is at least 76px tall. Do not place it in a row of buttons: use Button there.',
    'Use it for an action that creates a new item of the grid ("Add axis", "New project"). For a whole-card link use LinkCard.',
    'Use tone only when the surrounding cards carry the same status.',
  ],
});
