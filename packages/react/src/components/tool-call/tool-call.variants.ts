import { cva } from 'class-variance-authority';

// The Fresnel tool row (convo/tool-line.tsx, call-chip.tsx): no card, one 28px line of 13/18 text. Glyph 14px, verb (medium,
// secondary), the target (a path chip, a command or plain text, tertiary, cut with an ellipsis), the end meta and the status. A row
// with a result is one button over the whole line: hover fills it, the chevron shows on hover, focus and when open.
export const toolCallVariants = cva('grid min-w-0');

export const toolCallRowVariants = cva(
  'group/row -mx-6 flex min-h-28 w-[calc(100%+12px)] min-w-0 items-center gap-6 rounded-sm px-6 text-left text-body text-text-secondary outline-none transition-control',
  {
    variants: { toggle: { true: 'cursor-pointer hover:bg-fill-hover focus-visible:shadow-focus', false: '' } },
    defaultVariants: { toggle: false },
  },
);

export const toolCallIconVariants = cva('inline-grid size-icon-sm shrink-0 place-items-center text-text-tertiary [&_svg]:size-icon-sm');
export const toolCallVerbVariants = cva('shrink-0 font-medium text-text-secondary');
export const toolCallTargetVariants = cva('flex min-w-0 flex-1 items-center gap-6 overflow-hidden');
export const toolCallTextVariants = cva('min-w-0 truncate text-text-tertiary');
/** A path: a 20px chip, 6px sides, the code face. */
export const toolCallPathVariants = cva('inline-flex h-control-xs min-w-0 items-center truncate rounded-xs bg-surface-muted px-6 font-mono text-code-sm text-text-secondary');
export const toolCallCommandVariants = cva('min-w-0 truncate font-mono text-code-sm');
export const toolCallMetaVariants = cva('shrink-0 text-small tabular-nums text-text-tertiary');

/** The end of the row: status, then the 14px chevron cell (hidden until hover, focus or open; the cell stays so rows end on one line). */
export const toolCallEndVariants = cva('ml-auto flex shrink-0 items-center gap-6');
export const toolCallChevronVariants = cva('size-icon-sm shrink-0 text-text-tertiary opacity-0 transition-[opacity,rotate] duration-quick ease-out group-hover/row:opacity-100 group-focus-visible/row:opacity-100 group-aria-expanded/row:opacity-100 group-aria-expanded/row:rotate-90');

/** The status: running and waiting are a 24px outline pill with the elapsed time; failed and blocked a pill in the danger or warning colour with a glyph and the reason; done is the bare success check. */
export const toolCallStatusVariants = cva('inline-flex h-control-sm shrink-0 items-center gap-6 whitespace-nowrap rounded-full px-8 text-small leading-none [&_svg]:size-12', {
  variants: {
    status: {
      running: 'text-text-tertiary shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
      waiting: 'text-text-secondary shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]',
      failed: 'bg-danger-wash px-6 text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]',
      blocked: 'bg-warning-wash px-6 text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]',
    },
  },
  defaultVariants: { status: 'running' },
});

/** The result under the row: 20px in (under the verb), 8px between parts. */
export const toolCallDetailVariants = cva('mb-6 ml-20 mt-2 grid min-w-0 gap-8');

/** Raw output: a sunken well, code face, 320px high at most, scrolls inside. */
export const toolCallOutputVariants = cva(
  'm-0 max-h-320 overflow-auto whitespace-pre-wrap rounded-sm bg-surface-muted px-12 py-10 font-mono text-code-sm text-text-secondary [overflow-wrap:anywhere] focus-visible:shadow-focus focus-visible:outline-none',
  { variants: { failed: { true: 'text-danger-text', false: '' } }, defaultVariants: { failed: false } },
);
