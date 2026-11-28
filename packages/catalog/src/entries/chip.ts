import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'chip',
  intent: 'A compact token for a filter, a quick option, a toggle or a removable reference to a frame or file.',
  roles: ['choice.multi', 'display.status'],
  alsoFits: ['choice.toggle', 'action.secondary', 'agent.request'],
  placement: ['inline', 'toolbar', 'transcript', 'form', 'card'],
  keywords: ['filter chip', 'tag', 'pill', 'token', 'quick reply', 'suggestion chip', 'attachment', 'reference'],
  pairs: ['tag-input', 'composer', 'calendar', 'badge'],
  consider: [
    { id: 'badge', when: 'the label is read-only status or a count' },
    { id: 'tag-input', when: 'the user types the values in' },
    { id: 'segmented-control', when: 'exactly one of a few options is chosen' },
  ],
  guidance: [
    'Make a chip either a toggle or removable; a remove control inside a pressable chip is nested interaction.',
    'The rounded surface form suits removable references; the pill form suits filters, quick options and toggles.',
  ],
  category: 'primitive',
  keyboard: {
    Enter: 'activate an interactive chip, or the × button when it has focus',
    Space: 'activate an interactive chip, or the × button when it has focus',
  },
  pointer: [
    'clicking a toggle chip flips pressed',
    'clicking × calls onRemove',
  ],
  a11y: {
    labelRequired: false,
    notes: [
      'The × is a real button named "Remove <label>"; its icon is aria-hidden.',
      'Toggle chips expose aria-pressed; the on state is carried by aria-pressed and the leading check, not by fill alone.',
      'Specimen targets are 20px (xs) to 32px (lg) high, and the xs × is 16px, below the 24px default; minHit is lowered to 16 to match.',
    ],
  },
  props: {
    variant: 'Emphasis: fill and edge style (common axis).',
    tone: 'Status hue of the chosen variant (common axis). category takes one of the nine category hues, chosen with category, for a plugin kind or group; never for a status.',
    category: 'Hue of tone category: 1 green, 2 yellow, 3 coral, 4 blue, 5 purple, 6 cobalt, 7 teal, 8 orange, 9 pink, or a kind: inject cobalt, hook yellow, drive purple, tool green, block neutral. Unset is blue. Ignored unless tone is category.',
    radius: 'Corner radius (common axis); full is the pill, any smaller value is the token form.',
    size: 'Tag scale: height 20 / 24 / 28 / 32, text caption / small / body / body, padding 6 / 8 / 10 / 12, icon 12 / 12 / 14 / 16.',
    icon: 'Leading icon.',
    dot: 'Leading status dot. With live it is the live orb of a running item.',
    mono: 'Token or file name: the label is in the mono face (the tag-scale size stays) and the leading icon dims like the token form.',
    live: 'A running item: the label shimmers, the root is aria-busy with data-live, and a dot becomes the live orb (DotOrb working). Reduced motion keeps the still gradient.',
    count: 'Trailing count inside the chip (a filter with a number). A count beside a title is text, not a chip.',
    pressed: 'Controlled on state. Makes the chip a toggle button (aria-pressed). On = the variant\'s on cell plus a leading check: neutral chips (and surface) invert to ink; hued chips keep their tone\'s wash.',
    defaultPressed: 'Uncontrolled initial on state. Also makes the chip a toggle.',
    onRemove: 'Shows the × button.',
    removeLabel: 'aria-label of the × button; the chip label is appended: "Remove Button.tsx".',
    children: 'Label.',
  },
  events: {
    onClick: 'an interactive chip is activated',
    onPressedChange: 'a toggle chip is activated; the argument is the new on state',
    onRemove: 'the × button is activated',
  },
  variants: {
    variant: 'The emphasis (common axis). solid = ink fill (surface-inverse, text-inverse); subtle = muted fill plus a 1px inside edge in the tone (border when neutral); soft = muted fill; outline = 1px inner edge; ghost = no fill or edge until hover. dashed and surface are the chip\'s own: dashed is the add-new affordance, a dashed edge in text-tertiary that reads quieter than the outline; surface is the token form\'s face, an opaque surface with a hairline edge. A neutral on chip inverts to ink; surface inverts in every status tone. A category chip never inverts: on, it keeps its hue.',
    tone: 'Status hue (common axis). neutral is ink and carries no status. category is one of the nine category hues, chosen with category, for a plugin kind or group, never for a status. A hued chip keeps its hue in every state: soft and ghost on take the wash, outline on takes the wash and a 1.5px mark edge, dashed on takes the wash and mark dashes.',
    radius: 'Corner radius (common axis). full is the pill. Any smaller radius is the token form, sm (8px) for removable references: it also sets the × radius.',
  },
});
