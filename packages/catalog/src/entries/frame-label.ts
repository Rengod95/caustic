import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'frame-label',
  intent: 'Write a frame name and its dimensions just above the frame on the canvas.',
  roles: ['canvas.annotation'],
  alsoFits: ['display.status'],
  placement: ['canvas'],
  keywords: ['frame name', 'artboard title', 'dimensions', 'size label', 'frame header'],
  pairs: ['canvas-selection', 'canvas-comment'],
  consider: [
  ],
  guidance: [
    'Use kind="frame" for the quieter label of a frame referenced in comments or review.',
  ],
  category: 'canvas',
  a11y: {
    labelRequired: false,
    notes: [
      'The marker and icon are decorative; the label is text. In the product the name is also the layer name, so the label itself is aria-hidden over the canvas.',
    ],
  },
  props: {
    tone: 'Common prop. Colour family of the label: ghost colours the text, solid / soft / outline colour the tag fill or edge. neutral keeps the kind colour (canvas.label or text.tertiary).',
    variant: 'Common prop. ghost = today: text only. solid = tone solid fill with on text; soft = tone soft fill with tone text; outline = 1px tone border edge. The three tag variants add 4px inline padding and the marker and size take the label colour.',
    radius: 'Common prop. Corner radius of the label box (visible on the tag variants). Unset = none.',
    shadow: 'Common prop. Elevation of the label box. Unset = none.',
    size: 'Common prop. Type step of the label: xs micro, sm hint, md ui-xs (the canvas label), lg ui-sm.',
    padding: 'Padding of the label box (inline / block: xs 4/2, sm 6/3, md 8/4, lg 12/6). Unset keeps the own padding.',
    kind: 'Which label.',
    name: 'Frame name.',
    selected: 'The frame is selected: the label takes canvas.selection, the token of the selection outline (artboard only).',
    dimensions: 'Dimensions text, e.g. "960 × 600" (renders the size slot).',
    rect: 'Position in px from the canvas host origin. Applied as CSS custom properties.',
  },
  variants: {
    tone: 'Colour family of the label: ghost colours the text, solid / soft / outline colour the tag fill or edge. neutral keeps the kind colour (canvas.label or text.tertiary).',
    variant: 'ghost = today: text only. solid = tone solid fill with on text; soft = tone soft fill with tone text; outline = 1px tone border edge. The three tag variants add 4px inline padding and the marker and size take the label colour.',
    radius: 'Corner radius of the label box (visible on the tag variants). Unset = none.',
    shadow: 'Elevation of the label box. Unset = none.',
    kind: 'artboard = canvas label with a diamond and mono size; frame = quiet label with a frame icon and sans size.',
  },
});
