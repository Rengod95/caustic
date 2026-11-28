import { cva } from 'class-variance-authority';
import type { ClassProp, VariantFn } from '../../lib/cva-types.ts';

// The tool row: no card, one 28px line of 13/18 text. Glyph 14px, verb (medium,
// secondary), the target (a path chip, a command or plain text, tertiary, cut with an ellipsis), the end meta and the status. A row
// with a result is one button over the whole line: hover fills it, the chevron shows on hover, focus and when open.
export const toolCallVariants: (props?: ClassProp | undefined) => string = cva('grid min-w-0 grid-cols-[minmax(0,1fr)]');

type ToolCallRowVariantAxes = { toggle?: boolean };

export const toolCallRowVariants: VariantFn<ToolCallRowVariantAxes> = cva(
  'group/row -mx-6 flex min-h-28 w-[calc(100%+var(--spacing)*12)] min-w-0 items-center gap-6 rounded-sm px-6 text-left text-body text-text-secondary outline-none transition-control',
  {
    variants: { toggle: { true: 'cursor-pointer hover:bg-fill-hover focus-visible:shadow-focus', false: '' } },
    defaultVariants: { toggle: false },
  },
);

export const toolCallIconVariants: (props?: ClassProp | undefined) => string = cva('inline-grid size-icon-sm shrink-0 place-items-center text-text-tertiary [&_svg]:size-icon-sm');
export const toolCallVerbVariants: (props?: ClassProp | undefined) => string = cva('shrink-0 font-medium text-text-secondary');
export const toolCallTargetVariants: (props?: ClassProp | undefined) => string = cva('flex min-w-0 flex-1 items-center gap-6 overflow-hidden');
export const toolCallTextVariants: (props?: ClassProp | undefined) => string = cva('min-w-0 truncate text-text-tertiary');
/** A path: a 20px chip with 6px sides, set in the code size step. */
export const toolCallPathVariants: (props?: ClassProp | undefined) => string = cva('inline-flex h-control-xs min-w-0 items-center truncate rounded-xs bg-surface-muted px-6 text-code-sm text-text-secondary');
export const toolCallCommandVariants: (props?: ClassProp | undefined) => string = cva('min-w-0 truncate font-mono text-code-sm');
export const toolCallMetaVariants: (props?: ClassProp | undefined) => string = cva('max-w-1/3 shrink-0 truncate text-small tabular-nums text-text-tertiary');

/** The end of the row: status, then the 14px chevron cell (hidden until hover, focus or open; the cell stays so rows end on one line). */
export const toolCallEndVariants: (props?: ClassProp | undefined) => string = cva('ml-auto flex shrink-0 items-center gap-6');
export const toolCallChevronVariants: (props?: ClassProp | undefined) => string = cva('size-icon-sm shrink-0 text-text-tertiary opacity-0 transition-[opacity,rotate] duration-quick ease-out group-hover/row:opacity-100 group-focus-visible/row:opacity-100 group-aria-expanded/row:opacity-100 group-aria-expanded/row:rotate-90');

type ToolCallStatusVariantAxes = { status?: 'running' | 'waiting' | 'done' | 'failed' | 'blocked' };

/** The status: the icon alone, no chip, circle or fill. A 14px glyph in the status colour; an optional label (elapsed time, reason) sits beside it as bare small text. */
export const toolCallStatusVariants: VariantFn<ToolCallStatusVariantAxes> = cva('inline-flex h-icon-sm shrink-0 items-center gap-4 whitespace-nowrap text-small leading-none [&_svg]:size-icon-sm [&_svg]:shrink-0', {
  variants: {
    status: {
      running: 'text-text-tertiary',
      waiting: 'text-warning-text',
      done: 'text-success-text',
      failed: 'text-danger-text',
      blocked: 'text-warning-text',
    },
  },
  defaultVariants: { status: 'running' },
});

/** The result under the row: 20px in (under the verb), 8px between parts. */
export const toolCallDetailVariants: (props?: ClassProp | undefined) => string = cva('mb-6 ml-20 mt-2 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8 bg-transparent [overflow-wrap:anywhere]');

type ToolCallOutputVariantAxes = { failed?: boolean };

/** Raw output: no fill, the code size step, 320px high at most; long lines wrap (even unbroken ones) and a tall output scrolls inside. */
export const toolCallOutputVariants: VariantFn<ToolCallOutputVariantAxes> = cva(
  'm-0 max-h-tool-call-max-h min-w-0 max-w-full overflow-x-hidden overflow-y-auto whitespace-pre-wrap rounded-sm bg-transparent py-4 text-code-sm text-text-secondary [overflow-wrap:anywhere] focus-visible:shadow-focus focus-visible:outline-none',
  { variants: { failed: { true: 'text-danger-text', false: '' } }, defaultVariants: { failed: false } },
);
