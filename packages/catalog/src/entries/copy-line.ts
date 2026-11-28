import { defineEntry, type CatalogEntryInput } from '../schema.ts';

export const entry: CatalogEntryInput = defineEntry({
  id: 'copy-line',
  intent:
    'Text the person copies in one go: a command, a URL or a key name on one line, or a block of code.',
  roles: ['display.code'],
  alsoFits: ['display.data'],
  placement: ['form', 'card', 'transcript', 'inline'],
  keywords: [
    'clipboard',
    'copy button',
    'code block',
    'snippet',
    'monospace',
    'copy to clipboard',
    'code well',
    'terminal line',
    'config block',
    'copy text',
  ],
  pairs: ['list-description', 'field', 'button', 'alert', 'card'],
  consider: [
    { id: 'input', when: 'the value is edited or selected around, not only copied in one go' },
    { id: 'kbd', when: 'the text is a key or a shortcut the person presses, not text to copy' },
    { id: 'code-diff', when: 'the lines show a change to review rather than text to copy' },
  ],
  guidance: [
    'Use CodeBlock for config or several lines of output; it scrolls past maxHeight and keeps the copy button in view.',
    'onCopy runs with the text on every copy, and the text also goes to the clipboard where the API is available.',
    'Pass a translated copiedLabel: it names the button after a copy and is the text the status region announces.',
  ],
  category: 'form',
  keyboard: {
    Tab: 'moves to the copy button; a scrollable text or code area is also a tab stop, so its content can be scrolled with the arrow keys',
    'Enter / Space': 'activates the focused copy button and reports onCopy',
  },
  pointer: [
    'pressing the copy button copies the text and reports onCopy; the icon turns to Check and the label to copiedLabel for 1.5 seconds',
  ],
  a11y: {
    labelRequired: false,
    notes: [
      'The copy button is an IconButton with aria-label copyLabel; after a copy it reads copiedLabel. Its icon is aria-hidden.',
      'The status span is a role status live region. It holds copiedLabel while the copied state lasts, so a screen reader announces the copy once.',
      'A scrollable text or code area takes focus (tabIndex 0). CodeBlock names its scroll region with aria-label (default Code), because role region needs a name.',
      'The copy button is 24px (IconButton xs), which meets minHit. The well is at least 32px high.',
    ],
  },
  props: {
    text: 'The text shown and copied. CopyLine: one line that never wraps. CodeBlock: several lines.',
    copyLabel: 'Accessible name of the copy button before a copy.',
    copiedLabel:
      'Accessible name of the copy button after a copy, and the text the live region announces. The copied state lasts 1.5 seconds.',
    size: 'CopyLine: minimum height 32, 36, 40 or 44 (the field family), mono text-code-sm at xs and sm. CodeBlock: padding 8, 10, 12 or 16 and the same type steps.',
    variant: 'Well emphasis (see the variant axis). No solid.',
    radius: 'Well corner. CopyLine also takes full (a pill). CodeBlock takes the block set only.',
    wrap: 'CodeBlock prop. false keeps each line whole and scrolls it sideways; true wraps the lines (whitespace pre-wrap, break-words).',
    maxHeight: 'CodeBlock prop. Maximum height in px, default 240. Taller code scrolls vertically.',
    'aria-label': 'CodeBlock prop. Accessible name of the scroll region that holds the code.',
  },
  events: {
    onCopy:
      'the copy button is activated; the argument is the text. The component also writes the text to the clipboard when the API is available.',
  },
  variants: {
    variant:
      'Well emphasis, strongest first. subtle = the sunken well with a 1px inside border (neutral: border). soft (default) = the sunken well, no edge. outline = the surface with a 1px inside border. ghost = no face and no edge, the text sits on the page. There is no solid: an ink well would hide the mono text. Both components take it.',
    radius:
      'Corner radius of the well (a container takes no full corner). CopyLine also accepts full, because it is a single piece: a pill. CodeBlock takes the block set only.',
  },
});
