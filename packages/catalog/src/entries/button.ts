import { defineEntry, type CatalogEntryInput } from '../schema.ts';

export const entry: CatalogEntryInput = defineEntry({
  id: 'button',
  intent:
    'Run one action with a text label, from the main submit of a form to quiet commands in a row.',
  roles: ['action.primary', 'action.secondary'],
  alsoFits: ['agent.request', 'action.group'],
  placement: ['form', 'overlay', 'toolbar', 'card', 'page'],
  keywords: ['CTA', 'call to action', 'submit', 'primary button', 'command', 'save', 'confirm'],
  pairs: ['icon-button', 'button-group', 'dialog', 'field', 'tooltip', 'kbd'],
  consider: [
    { id: 'icon-button', when: 'the action is clear from an icon alone' },
    { id: 'button-group', when: 'several related actions sit together in a row' },
    { id: 'chip', when: 'it is a quick option or filter rather than a command' },
  ],
  guidance: [
    'The main action is a neutral solid button (ink); keep to one per view.',
    'An agent action is an ordinary button; the agent shows its presence with its own light.',
  ],
  category: 'primitive',
  keyboard: {
    Enter: 'activate',
    Space: 'activate',
  },
  pointer: [
    'press scales the button for quick feedback',
    'hover and press draw the fill-hover and fill-pressed overlays over the face in every variant',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Icon-only buttons need aria-label (use IconButton).',
      'Loading keeps the label and adds aria-busy.',
    ],
  },
  props: {
    tone: 'Status colour. Unset inside a coloured container (Alert, or any ToneScopeContext): the container tone, variant soft unless set. An explicit tone always wins.',
    variant: 'Emphasis.',
    radius: 'Corner radius. Unset keeps the size radius (xs sm, the others md).',
    size: 'Control height: 24, 28, 32, 40.',
    fieldHeight:
      'Opt-in: the button takes the height of the Input of the same size name (xs 32, sm 36, md 40, lg 44 = field-xs, field-sm, field-md, field-lg; under data-density="desktop" the fields are the control heights, so it changes nothing) so a button beside a field lines up without stepping size. Off keeps the control heights above.',
    loading: 'Shows a spinner, sets aria-busy and blocks activation.',
    disabled: 'Native disabled.',
    asChild: 'Render the child element (e.g. a link) with button styling.',
    children: 'Label, optionally with icons.',
  },
  events: {
    onClick: 'activated by pointer, Enter or Space, and not disabled or loading',
  },
  variants: {
    tone: 'Status colour only. neutral solid = ink (surface-inverse, text-inverse), the primary action; danger solid = the confirming action of a destructive decision; danger soft or outline = a quiet destructive option. There is no accent or agent tone: emphasis is the ink button.',
    variant:
      'solid = the tone solid face with its on text (neutral = ink); subtle = the soft face plus a 1px inside tone edge (neutral = border); soft = the tone wash (neutral = surface-muted); outline = a 1px tone edge and no fill (neutral = border-strong); ghost = no fill until hover. Hover and pressed are the fill-hover and fill-pressed overlays on every variant.',
    radius:
      'Corner radius token. Unset keeps the size radius (xs sm, the other sizes md). full is the pill.',
  },
});
