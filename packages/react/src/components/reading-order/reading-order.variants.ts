import { cva } from 'class-variance-authority';

/** The sequence: an ordered list with a 2px gap and no list styling. */
export const readingOrderVariants = cva('m-0 grid list-none gap-2 p-0 font-ui');

/** The li wrapper carries no styling. */
export const readingOrderItemVariants = cva('');

/**
 * The control: a row of 20px / 1fr / auto with an 8px gap, a grab cursor and no text selection.
 * data-dragging dims it on a pressed fill; data-drop="above" or "below" draws the 2px landing line in the tone solid
 * (accent by default; canvas.selection is reserved for the canvas).
 * Common props (owner 2026-10-26), set on the list and read by every row: variant is the row emphasis (ghost = today:
 * no fill until hover; soft = tone soft rows; outline = a 1px tone border edge; solid = raised control rows with the
 * control edge); tone colours the soft / outline rows and the landing line; radius / shadow shape the rows (null when
 * unset keeps rounded-sm and no shadow); size steps the row height and type (md = menu-item 30 / ui-dense, today).
 */
export const readingOrderRowVariants = cva(
  [
    'group grid w-full cursor-grab touch-none select-none grid-cols-[var(--cs-icon-lg)_1fr_auto] items-center gap-8 rounded-sm border-0 px-8 text-left font-ui text-text outline-none',
    'transition-[background-color,opacity] duration-quick ease-out focus-visible:shadow-focus',
    'data-[dragging]:bg-fill-pressed data-[dragging]:opacity-64',
  ],
  {
    variants: {
      tone: {
        neutral: 'data-[drop=above]:shadow-[inset_0_2px_0_var(--cs-color-text-secondary)] data-[drop=below]:shadow-[inset_0_-2px_0_var(--cs-color-text-secondary)]',
        accent: 'data-[drop=above]:shadow-[inset_0_2px_0_var(--cs-color-surface-inverse)] data-[drop=below]:shadow-[inset_0_-2px_0_var(--cs-color-surface-inverse)]',
        success: 'data-[drop=above]:shadow-[inset_0_2px_0_var(--cs-color-success-solid)] data-[drop=below]:shadow-[inset_0_-2px_0_var(--cs-color-success-solid)]',
        warning: 'data-[drop=above]:shadow-[inset_0_2px_0_var(--cs-color-warning-solid)] data-[drop=below]:shadow-[inset_0_-2px_0_var(--cs-color-warning-solid)]',
        danger: 'data-[drop=above]:shadow-[inset_0_2px_0_var(--cs-color-danger-solid)] data-[drop=below]:shadow-[inset_0_-2px_0_var(--cs-color-danger-solid)]',
        info: 'data-[drop=above]:shadow-[inset_0_2px_0_var(--cs-color-info-solid)] data-[drop=below]:shadow-[inset_0_-2px_0_var(--cs-color-info-solid)]',
        agent: 'data-[drop=above]:shadow-[inset_0_2px_0_var(--cs-color-surface-inverse)] data-[drop=below]:shadow-[inset_0_-2px_0_var(--cs-color-surface-inverse)]',
      },
      variant: {
        solid: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-border)] hover:bg-surface-raised',
        soft: '',
        outline: 'bg-transparent hover:bg-fill-hover',
        ghost: 'bg-transparent hover:bg-fill-hover',
      },
      radius: {
        none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md',
        xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full',
      },
      shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
      size: { xs: 'h-control-sm text-caption', sm: 'h-control-md text-body', md: 'h-menu-item text-body', lg: 'h-control-xl text-body' },
    },
    compoundVariants: [
      { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted hover:bg-surface-muted' },
      { variant: 'soft', tone: 'accent', className: 'bg-surface-muted hover:bg-surface-muted' },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash hover:bg-success-wash' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash hover:bg-warning-wash' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash hover:bg-danger-wash' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash hover:bg-info-wash' },
      { variant: 'soft', tone: 'agent', className: 'bg-surface-muted hover:bg-surface-muted' },
      { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { variant: 'outline', tone: 'accent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
      { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
      { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
      { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
      { variant: 'outline', tone: 'agent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    ],
    defaultVariants: { tone: 'accent', variant: 'ghost', radius: 'md', shadow: 'none', size: 'md' },
  },
);

/** Position badge: an 18px circle in mono; the warning tint flags a row that reads out of visual order. */
export const readingOrderIndexVariants = cva(
  'grid size-18 place-items-center rounded-full bg-fill-pressed font-mono text-code-sm font-semibold text-text group-data-[warning]:bg-warning-wash group-data-[warning]:text-warning-text',
);

export const readingOrderLabelVariants = cva('min-w-0 truncate text-text');

/** Grip glyph: 14px, tertiary, decorative. */
export const readingOrderHandleVariants = cva('size-icon-sm flex-none justify-self-end stroke-[1.75] text-text-tertiary');
