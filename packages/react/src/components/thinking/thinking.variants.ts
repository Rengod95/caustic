import { cva } from 'class-variance-authority';
import type { ClassProp } from '../../lib/cva-types.ts';

// The thinking block: a quiet 28px line, no card. The head is chevron (or the thinking orb
// while the agent thinks), the word "Thinking", and, while folded, the first line of the thought as a tertiary preview.
// Opened, the thought sits indented under a 2px rule in a scroll box 240px high at most, a step back from the answer (tertiary).
export const thinkingVariants: (props?: ClassProp | undefined) => string = cva('grid min-w-0');

/** The head: 28px, 13/18, a 6px inset that the row pulls back out of with the same negative margin so the glyph lines up with the text above. Hover fills; focus rings inside. */
export const thinkingHeadVariants: (props?: ClassProp | undefined) => string = cva(
  'relative -mx-6 flex min-h-28 w-[calc(100%+var(--spacing)*12)] min-w-0 items-center gap-6 rounded-sm px-6 text-left text-body text-text-secondary outline-none transition-control enabled:cursor-pointer enabled:hover:bg-fill-hover focus-visible:shadow-focus',
);

/** A 14px glyph box; the 20px orb sits inside it centred with a 3px overhang on every side so the line height and the text start do not move. */
export const thinkingGlyphVariants: (props?: ClassProp | undefined) => string = cva('relative inline-grid size-icon-sm shrink-0 place-items-center text-text-tertiary [&_svg]:size-icon-sm');

export const thinkingVerbVariants: (props?: ClassProp | undefined) => string = cva('shrink-0 font-medium text-text-secondary');
export const thinkingPreviewVariants: (props?: ClassProp | undefined) => string = cva('min-w-0 truncate text-text-tertiary');

/** The thought: the rule's centre lines up with the glyph column (6px in), the text starts where the verb does (20px). */
export const thinkingBodyVariants: (props?: ClassProp | undefined) => string = cva('ml-6 mt-2 max-h-stream-max-h min-w-0 overflow-y-auto whitespace-pre-wrap border-l-2 border-border-subtle py-2 pl-12 text-body text-text-tertiary [overflow-wrap:anywhere]');
