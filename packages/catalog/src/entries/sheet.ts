import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'sheet',
  intent: 'A panel that slides in at the right, left or bottom edge for settings, filters or a short sharing flow.',
  roles: ['overlay.modal'],
  alsoFits: ['layout.container'],
  placement: ['overlay'],
  keywords: ['drawer', 'bottom sheet', 'side sheet', 'slide-over', 'offcanvas', 'filters panel'],
  pairs: ['button', 'checkbox', 'switch', 'input'],
  consider: [
    { id: 'dialog', when: 'the task is a blocking decision that belongs in the centre' },
    { id: 'side-panel', when: 'the panel stays docked beside the stage instead of overlaying it' },
  ],
  guidance: [
    'Sheet is the edge-attached sibling of Dialog (right, left or bottom); Dialog itself is always centred.',
    'padding (sm, md, lg) sets the inset of the header, body and footer; the footer stays pinned to the bottom of a right or left sheet.',
    'The bottom-sheet grabber is decorative; it does not drag.',
  ],
  category: 'overlay',
  keyboard: {
    Escape: 'close',
    Tab: 'cycles inside while open (focus is trapped)',
  },
  pointer: [
    'pressing the overlay closes it',
    'slides in from its edge (Dialog placement motion)',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Title is always rendered. The grabber is decorative; it is not a drag handle in this version.',
      'Focus returns to the trigger on close.',
    ],
  },
  props: {
    placement: 'Edge the sheet attaches to: right or left (side sheet) or bottom (bottom sheet with the grabber).',
    padding: 'Inset of the header, body and footer: sm 12, md 16, lg 20. Unset follows size (xs 10, sm 12, md 14, lg 16). Without dividers the content starts 4px under the title (6 at lg).',
    radius: 'Corner radius. Unset = the placement radius (right lg; bottom xl on the top corners, lg below).',
    shadow: 'Height shadow of the surface.',
    size: 'Steps the band padding, the body gap and the title: xs for a short list, md (default) for forms, lg for a roomier sheet.',
    open: 'Controlled open state.',
    defaultOpen: 'Uncontrolled initial state. Inline defaults to open.',
    trigger: 'Element that opens the sheet (rendered with asChild).',
    title: 'Header title.',
    description: 'Header supporting text.',
    dividers: 'Hairlines under the header and above the footer (off by default: the bands are separated by space).',
    showClose: 'Close IconButton at the end of the header.',
    closeLabel: 'aria-label of the close button.',
    footer: 'Footer content, usually buttons.',
    children: 'Body content.',
    inline: 'Render the surface open, in place, without portal or overlay, positioned absolutely inside the nearest positioned ancestor (right: 56% of it wide). For docs and specimens.',
  },
  events: {
    onOpenChange: 'Escape, the close control, the overlay or a footer action closes it',
  },
  variants: {
    placement: 'Edge the sheet attaches to. right and left = the side sheet (the desktop drawer, slides in from its edge; the footer is pinned to the bottom of the sheet on both); bottom = the bottom sheet with the grabber (the narrow and touch layout, slides up).',
    radius: 'Corner radius of the surface. Unset = the placement radius: right lg on every corner; bottom xl on the top corners and lg below. Another key rounds every corner with that token.',
    shadow: 'Height shadow of the surface; none removes it. The surface is always the opaque surface-raised fill.',
  },
});
