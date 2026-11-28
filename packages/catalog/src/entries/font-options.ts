import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'font-options',
  intent: 'Tune a font\'s variable axes, with a live sample set in the current face.',
  roles: ['property.editor'],
  alsoFits: [],
  placement: ['inspector', 'overlay'],
  keywords: ['variable font', 'font axes', 'weight axis', 'optical size', 'typography'],
  pairs: ['text-properties', 'side-panel', 'combobox'],
  consider: [
    { id: 'text-properties', when: 'editing weight, size, spacing and alignment of the text layer' },
  ],
  guidance: [
    'Axes come from your font data; list only those the face actually supports. OpenType feature toggles are not part of it: compose Switch yourself.',
  ],
});
