import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'popover',
  intent: 'A floating panel anchored to an element, with an optional title and close button: compact controls on press.',
  roles: ['overlay.anchored'],
  alsoFits: ['property.editor'],
  placement: ['overlay', 'toolbar', 'inspector'],
  keywords: ['flyout', 'popup', 'callout', 'dropdown panel', 'peek'],
  pairs: ['button', 'icon-button', 'number-field', 'color-picker'],
  consider: [
    { id: 'dialog', when: 'the panel asks for a blocking decision' },
    { id: 'menu', when: 'the panel is a list of actions' },
    { id: 'tooltip', when: 'it only names an icon control or shows its shortcut' },
  ],
  guidance: [
    'Give it a title (and showClose with closeLabel) when it holds controls; a tooltip is the compact hint, a popover is a panel you can operate.',
    'Width comes from size, not content; lay out the inner grid or rows yourself.',
    'A hover preview is a Tooltip; a popover always opens on press.',
  ],
  category: 'overlay',
  keyboard: {
    Enter: 'on the anchor: open; Space likewise',
    Escape: 'close and return focus to the anchor',
    Tab: 'focus moves into the panel on open (the first control, else the panel), through the content, and closes when it leaves the panel (not trapped)',
  },
  pointer: [
    'pressing the anchor toggles the panel; pressing outside closes it',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'The anchor has aria-haspopup="dialog" and aria-expanded; the panel is role="dialog" labelled by its title (or aria-label).',
      'The arrow is aria-hidden and has no hit area.',
    ],
  },
  props: {
    tone: 'Status colour of the panel rim (solid, outline, ghost) or wash (soft).',
    variant: 'Panel emphasis. solid (default) = raised fill with the shadow; subtle = the tone wash with a 1px inside edge in the tone; soft = the tone wash (the arrow follows); outline = raised fill with a 1px rim; ghost = raised fill with no shadow (a floating panel is never see-through).',
    radius: 'Corner radius of the panel.',
    shadow: 'Elevation of the panel. Default md; a ghost panel defaults to none.',
    size: 'Width and inset: xs 240 with 10px padding and small type · sm 240 with 14px padding · md 280 with 14px padding · lg 320 with 20px padding. Max 100% of the container.',
    open: 'Controlled open state.',
    defaultOpen: 'Uncontrolled initial state.',
    anchor: 'The element the panel hangs from (rendered with asChild).',
    side: 'Side of the anchor. Flips when there is no room; the arrow follows.',
    align: 'Alignment against the anchor.',
    title: 'Header title: a semibold heading that names the panel (aria-labelledby), with the close button at its end.',
    showClose: 'Close button at the end of the header (click and inline panels).',
    closeLabel: 'aria-label of the close button; the button renders only when it is given.',
    arrow: 'Show the pointer arrow. Off by default: a panel floats clear of its anchor.',
    inline: 'Render the surface in place, open, in normal flow directly after the anchor (10px below it when the parent is a stack), without portal or positioning. For docs and specimens.',
  },
  events: {
    onOpenChange: 'the anchor opens it; Escape or an outside press closes it',
  },
  variants: {
    tone: 'Status colour of the panel rim (solid, outline, ghost) or wash (soft). Neutral draws no rim on solid and ghost; outline neutral draws the border colour.',
    variant: 'Panel emphasis. solid (default) = raised fill with the shadow (a hued tone adds a 1px rim in its edge colour); subtle = the tone wash with a 1px inside edge in the tone (neutral: border); soft = the tone wash (the arrow follows); outline = raised fill with a 1px rim; ghost = raised fill with no shadow (a floating panel is never see-through).',
    radius: 'Corner radius of the panel. Default md (14).',
    shadow: 'Elevation of the panel. Default md; none = flat. A ghost panel defaults to none.',
  },
});
