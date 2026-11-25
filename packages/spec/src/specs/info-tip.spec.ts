import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'info-tip',
  name: 'InfoTip',
  category: 'overlay',
  status: 'ready',
  purpose: 'Shows a short help text behind a small info icon beside a label or title.',
  description: 'A 14px info icon (16px at md) whose help text opens in a small Popover panel on hover, keyboard focus, or a touch press. The icon has a 24px hit area without changing its layout size. A visually hidden copy of the text is always read by screen readers, so the panel itself is aria-hidden. For a longer explanation use Popover; for a hint on an icon-only button use Tooltip.',
  role: 'button',
  slots: [
    { name: 'root', el: 'button', description: 'The info icon as a button (type="button"), named by label and described by the hidden text. Its size is the icon size; an ::after pseudo-element extends the hit area to 24 px (inset -5px at sm, -4px at md).' },
    { name: 'icon', el: 'svg', parent: 'root', description: 'The info glyph, filling the button: 14px at sm, 16px at md.' },
    { name: 'panel', el: 'div', parent: 'root', required: false, description: 'The Popover panel (data-slot popover) at size xs: solid, no glass, 240 px wide. It is portalled and rendered only while the tip is open; one line per text string. aria-hidden.' },
  ],
  variants: {},
  sizes: { values: ['sm', 'md'], default: 'sm' },
  states: {
    hover: { pseudo: ['hover'] },
    'focus-visible': { pseudo: ['focus', 'focus-visible'] },
  },
  props: {
    text: { type: 'string | readonly string[]', required: true, description: 'The help text. Several strings are several lines in the panel, one each. Blank strings are dropped; when none is left, nothing renders.' },
    label: { type: 'string', default: 'More info', description: 'Accessible name of the icon button (aria-label). Set it when the tip explains one thing, e.g. "About sync scope".' },
    side: { type: "'top' | 'bottom' | 'left' | 'right'", default: 'top', description: 'Side of the icon the panel opens on. Flips when there is no room.' },
    align: { type: "'start' | 'center' | 'end'", default: 'center', description: 'Alignment of the panel against the icon.' },
    size: { type: "'sm' | 'md'", default: 'sm', description: 'Icon size: sm 14 (default) or md 16. The hit area is 24 in both.' },
  },
  styles: [
    { slot: 'root', expect: { fg: 'text-tertiary', height: 'icon-sm', width: 'icon-sm' }, note: 'The icon button is the icon box: no padding, no fill, no edge. The ::after inset of -5px widens the hit area to 24 px without moving layout.' },
    { slot: 'root', when: { size: 'md' }, expect: { height: 'icon-md', width: 'icon-md' }, note: 'At md the ::after inset is -4px, so the hit area stays 24 px.' },
    { slot: 'root', when: { state: 'hover' }, expect: { fg: 'text-secondary' } },
    { slot: 'root', when: { state: 'focus-visible' }, expect: { ring: 'focus' } },
    { slot: 'icon', expect: { height: 'icon-sm', width: 'icon-sm' } },
    { slot: 'icon', when: { size: 'md' }, expect: { height: 'icon-md', width: 'icon-md' } },
    { slot: 'panel', expect: { bg: 'surface-raised', radius: 'md', shadow: 'md', padX: 10, padY: 10, text: 'small', weight: 500 }, note: 'Popover size xs: a solid raised panel with the md shadow and no glass.' },
  ],
  behavior: {
    keyboard: {
      Enter: 'opens the panel (a keyboard activation, click with detail 0)',
      Space: 'opens the panel',
      Escape: 'closes this tip only; the key does not bubble to an enclosing panel',
    },
    pointer: [
      'hover opens the panel after the Popover open delay; leaving the icon closes it',
      'touch press toggles the panel; a mouse press is left to hover',
    ],
    scenarios: [
      { name: 'hover opens the panel', steps: [{ do: 'hover', slot: 'root' }], expect: [{ visible: 'panel' }] },
      { name: 'Escape closes the panel', steps: [{ do: 'focus', slot: 'root' }, { do: 'press', key: 'Escape' }], expect: [{ hidden: 'panel' }] },
    ],
  },
  a11y: {
    labelRequired: false,
    minHit: 24,
    attrs: { root: ['aria-label', 'aria-describedby'] },
    notes: [
      'The icon is named by label (default "More info"). aria-describedby points at a visually hidden copy of the text, so a screen reader hears it without hover.',
      'The panel is aria-hidden: its text is read once, from the description.',
      'Keyboard focus and touch press open the tip too, so hover is not the only way to reach the text.',
    ],
  },
  policies: ['P1', 'P6'],
  composition: { uses: ['popover'] },
  examples: [{ id: 'info-tips', title: 'Info tip beside a label', doc: 'info-tip#info-tips' }],
  usage: [
    'Use InfoTip beside a label or title for one or two sentences of extra help the reader may want, not for a rule they must know.',
    'Keep the text to one or two sentences. Pass several strings for several short lines, never a paragraph.',
    'For a long explanation, or one with buttons or links in it, use Popover with a click trigger.',
    'For a hint on an icon-only button, use Tooltip. It names the action and its shortcut.',
    'For help that must always be visible, use Caption instead of hiding it behind an icon.',
    'Field and settings rows may pass an InfoTip in their label, so the help sits beside the name it explains.',
  ],
});
