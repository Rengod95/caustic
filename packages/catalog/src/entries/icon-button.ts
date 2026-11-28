import { defineEntry, type CatalogEntryInput } from '../schema.ts';

export const entry: CatalogEntryInput = defineEntry({
  id: 'icon-button',
  intent:
    'Run one action, or flip one option on and off, from an icon alone in toolbars, headers and rows.',
  roles: ['action.icon'],
  alsoFits: ['choice.toggle', 'canvas.control', 'action.secondary'],
  placement: ['toolbar', 'card', 'inspector', 'titlebar', 'overlay'],
  keywords: [
    'icon only button',
    'tool button',
    'toggle button',
    'icon toggle',
    'send button',
    'close button',
    'more button',
  ],
  pairs: ['tooltip', 'button-group', 'section-header', 'menu', 'kbd'],
  consider: [
    { id: 'button', when: 'a text label makes the action clearer' },
    { id: 'toggle-group', when: 'several related toggles sit together' },
    { id: 'button-group', when: 'a row of related actions belongs on one track' },
  ],
  guidance: [
    'Always give it a label, and wrap it in a Tooltip so the name and any shortcut can be found.',
    'variant="solid" radius="full" size="sm" is the send button of a text area or composer.',
  ],
  category: 'primitive',
  keyboard: {
    Enter: 'activate',
    Space: 'activate',
  },
  pointer: [
    'hover and press draw the fill-hover and fill-pressed overlays in every variant (120ms)',
    'no variant scales on hover',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Always gives aria-label; a tooltip is an addition, not the name.',
      'xs (24px) extends its pointer target 2px on every side with a transparent ::after (28px hit area, layout unchanged); neighbours closer than 4px share the overlap, the later one on top.',
      'The on state is exposed with aria-pressed, not only the fill.',
    ],
  },
  props: {
    label: 'Accessible name; rendered as aria-label.',
    tone: 'Status colour of the emphasis. Unset inside a coloured container (Alert, or any ToneScopeContext): the container tone (variant ghost unless set). An explicit tone always wins.',
    variant:
      'Emphasis: solid (neutral = ink action), subtle, soft, outline edge, or quiet ghost (default).',
    radius: 'Corner radius token; unset keeps the size radius.',
    size: 'Hit target 24, 28, 32, 40; icon 14, 16, 16, 20. Unset is md, or sm for a toggle (pressed or defaultPressed set).',
    pressed:
      'Controlled on state. Setting it (or defaultPressed) makes the button a toggle: aria-pressed and data-state="on" | "off".',
    defaultPressed: 'Uncontrolled initial on state. Also makes the button a toggle.',
    disabled: 'Native disabled.',
    children: 'The icon.',
  },
  events: {
    onClick: 'activated by pointer, Enter or Space, and not disabled',
    onPressedChange: 'a toggle button is activated; the argument is the new on state',
  },
  variants: {
    tone: 'Status colour of the emphasis. neutral is ink / text. There is no accent or agent tone.',
    variant:
      'Emphasis. ghost = quiet, fill-hover on hover; subtle = the soft face with a 1px tone edge (neutral border); soft = the kind-tile face: the category face of the tone with its ink (success green, warning yellow, danger coral, info blue; neutral surface-muted with text-secondary); outline = a 1px tone edge (neutral border-strong); solid = the category fill with its on colour (neutral = ink, the send button). Hover and pressed are the fill-hover and fill-pressed overlays. A toggle that is on inverts in every variant.',
    radius:
      'Corner radius token. Unset keeps the size radius (xs sm, the others md); full is the circle.',
  },
});
