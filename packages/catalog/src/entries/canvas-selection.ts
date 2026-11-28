import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'canvas-selection',
  intent: 'The rects a person puts on the canvas: selection with handles, hover ring, marquee and shape being drawn.',
  roles: ['canvas.annotation'],
  alsoFits: ['canvas.control'],
  placement: ['canvas'],
  keywords: ['bounding box', 'transform handles', 'marquee', 'rubber band', 'hover outline', 'resize handles', 'size chip'],
  pairs: ['floating-bar', 'canvas-guide', 'canvas-ruler'],
  consider: [
  ],
  guidance: [
    'Positions are px from a positioned host; give the host an explicit size, since every overlay is absolute.',
  ],
  category: 'canvas',
  keyboard: {
    Escape: 'cancel a marquee or draw drag (the canvas host handles it; see Kbd)',
    Shift: 'constrain to a square while drawing',
    Alt: 'draw from the center',
  },
  pointer: [
    'drag on empty canvas draws the marquee; release selects the objects it touches',
    'with a shape tool, drag draws the ghost (mode draw); release creates the shape',
    'pressing a corner or edge handle starts a resize; Shift keeps the aspect ratio and Alt resizes from the center (see Kbd)',
    'pressing the rotate handle starts a rotation; the box and size chip follow',
    'the outline, hover ring, marquee and ghost never take the pointer (pointer-events none)',
  ],
  a11y: {
    labelRequired: false,
    notes: [
      'Drawn by the canvas for pointer use: aria-hidden, not focusable. Keyboard equivalents (arrow nudge, resize, rotate) are canvas commands, not part of this overlay.',
      'The size chip is decorative: the same numbers are in the inspector.',
      'Contrast: canvas.selection on bg.canvas and canvas.artboard passes 3:1; canvas.handle against canvas.selection passes 3:1 (Foundation rules).',
      'Hit size: the handles are 7px, below the 24px default; minHit is lowered to 7 to match the specimen. The canvas host should enlarge the pointer target (transparent hit area) without changing the drawing.',
    ],
  },
  props: {
    mode: 'Selection, hover ring, marquee or draw ghost.',
    handles: 'Which resize handles (select only): all eight, the four corners (the selection page), or none (a locked object).',
    rotate: 'Show the rotate handle above the top edge (select only).',
    label: 'Size chip text, e.g. "180 × 44" (select, marquee, draw). Omit to hide it.',
    children: 'A custom label part (CanvasSelectionLabel with its own variant, radius or shadow), drawn in place of the chip. Not in hover.',
    tone: 'Colour of the outline, ring, handles and size chip. accent = canvas.selection (selected) / canvas.hover (hover); other tones use their graphic slot.',
    variant: 'outline = the line only (select and hover default; no tint for marquee and draw); soft = line plus the translucent canvas.marquee tint (marquee and draw default); solid = a 2px line; ghost = no line (handles only, or the tint only).',
    radius: 'Corner radius of the box by radius token (2xs keeps each mode its own: marquee square, the others 2xs). A number is the deprecated px form of objectRadius. On CanvasSelectionLabel: the chip radius (default full).',
    shadow: 'Root elevation (elevation token). Unset keeps its own shadow.',
    size: 'Scales the handles and the rotate handle about their centres (xs 0.7, sm 0.85, md 1, lg 1.3) and steps the size chip: height, padding and mono type together (xs 14 / mono-micro, sm 16 / mono-micro, md 18 / mono-sm, lg 22 / mono-md).',
    objectRadius: 'Corner radius of the hovered or selected object in px (the hover ring follows it; the specimen hovers a 14px object). Wins over radius.',
    rect: 'The object (or dragged rectangle) bounds in px from the canvas host origin. Applied as CSS custom properties.',
    dragging: 'A handle is being dragged: the size chip stays visible and the handles keep the pressed state.',
  },
  events: {
    onHandlePointerDown: 'a handle is pressed; the canvas host starts the resize or rotate gesture',
  },
  variants: {
    mode: 'select = outline, handles, label; hover = ring only; marquee = dashed selection rectangle; draw = dashed ghost of a shape being created.',
    tone: 'Line colour (and the chip): accent = canvas.selection / canvas.hover; other tones use their graphic slot. The marquee and draw tint stays canvas.marquee in every tone.',
    variant: 'outline = line only (the select and hover default); soft = line + canvas.marquee tint (the marquee and draw default); solid = 2px line; ghost = no line (handles only; the tint only for marquee and draw).',
    radius: 'Root corner radius by radius token; 2xs (the default) keeps each mode its own corners (marquee square, the others 2xs).',
    shadow: 'Root elevation by elevation token; none is its own.',
  },
});
