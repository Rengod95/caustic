import { defineEntry, type CatalogEntryInput } from '../schema.ts';

const entry: CatalogEntryInput = defineEntry({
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
      'The marker and icon are decorative, and the label is aria-hidden because the frame name is also the layer name.',
    ],
  },
  props: {
    variant: 'ghost = text only. solid = tone solid fill with on text; soft = tone soft fill with tone text; outline = 1px tone border edge. The three tag variants add 4px inline padding; the marker and size take the label colour.',
    radius: 'Corner radius of the label box (visible on the tag variants). Unset = none.',
    size: 'Type step of the label: xs micro, sm hint, md ui-xs (the canvas label), lg ui-sm.',
    padding: 'Padding of the label box (inline / block: xs 4/2, sm 6/3, md 8/4, lg 12/6). Unset keeps its own padding.',
    kind: 'Which label.',
    name: 'Frame name.',
    selected: 'The frame is selected: the label takes canvas.selection, the token of the selection outline (artboard only).',
    dimensions: 'Dimensions text, e.g. "960 × 600" (renders the size slot).',
    rect: 'Position in px from the canvas host origin. Applied as CSS custom properties.',
  },
  variants: {
    variant: 'ghost = text only. solid = tone solid fill with on text; soft = tone soft fill with tone text; outline = 1px tone border edge. The three tag variants add 4px inline padding; the marker and size take the label colour.',
    radius: 'Corner radius of the label box (visible on the tag variants). Unset = none.',
    kind: 'artboard = canvas label with a diamond and mono size; frame = quiet label with a frame icon and sans size.',
  },
});
export default entry;
