import { cva, type VariantProps } from 'class-variance-authority';

export const paginationVariants = cva('items-center font-ui', {
  variants: {
    layout: {
      numbered: 'flex flex-wrap gap-4',
      compact: 'flex w-full justify-between gap-8',
    },
  },
  defaultVariants: { layout: 'numbered' },
});

/**
 * Prev, Next and page-number buttons share one flat control look. The current page is the segment thumb (PROPOSAL §4 B2):
 * the raised control fill and the control edge, control-raised-hover under the pointer; focus keeps the edge. Disabled is colour.
 * Common props (owner 2026-10-26; Pagination passes them to every button), unset = today:
 *   variant ghost (default) no fill until hover (a hue colours the text) · soft neutral.track (a hue: its soft 3 and text) ·
 *   outline the tone's border 6 edge · solid ink (neutral) or the tone's solid 9 with its on text. The current page keeps the
 *   thumb in every variant: its aria-current rules are (0,2,0) and win. size: xs 22 · sm 24 · md 28 · lg 36 (compact steps).
 */
export const paginationButton = cva([
  'inline-flex items-center justify-center gap-4 px-8',
  'font-ui tabular-nums text-text-secondary outline-none select-none',
  'transition-control press',
  'hover:text-text focus-visible:shadow-focus',
  'disabled:pointer-events-none disabled:bg-transparent disabled:text-text-disabled disabled:shadow-none',
  'aria-[current=page]:bg-surface-raised aria-[current=page]:font-semibold aria-[current=page]:text-text',
  'aria-[current=page]:shadow-[inset_0_0_0_1px_var(--cs-color-border)] aria-[current=page]:hover:bg-surface-raised',
  'aria-[current=page]:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]',
], {
  variants: {
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
      // Hover stays inside each emphasis: neutral.hover on ghost, outline and the neutral track; a filled hue steps its own slot.
    variant: { solid: '', soft: '', outline: 'hover:bg-fill-hover', ghost: 'hover:bg-fill-hover' },
    radius: { none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
    size: {
      xs: 'h-control-sm min-h-control-sm min-w-control-sm text-caption', sm: 'h-control-md min-h-control-md min-w-control-md text-small font-medium',
      md: 'h-control-lg min-h-control-lg min-w-control-lg text-body', lg: 'h-control-xl min-h-control-xl min-w-control-xl text-body font-medium',
    },
  },
  compoundVariants: [
      { variant: 'solid', tone: 'neutral', className: 'bg-surface-inverse text-text-inverse hover:bg-surface-inverse hover:text-text-inverse' },
      { variant: 'solid', tone: 'accent', className: 'bg-surface-inverse text-text-inverse hover:bg-surface-inverse hover:text-text-inverse' },
      { variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on hover:bg-success-solid hover:text-success-on' },
      { variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on hover:bg-warning-solid hover:text-warning-on' },
      { variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on hover:bg-danger-solid hover:text-danger-on' },
      { variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on hover:bg-info-solid hover:text-info-on' },
      { variant: 'solid', tone: 'agent', className: 'bg-surface-inverse text-text-inverse hover:bg-surface-inverse hover:text-text-inverse' },
      { variant: 'soft', tone: 'neutral', className: 'bg-fill-pressed hover:bg-fill-hover' },
      { variant: 'soft', tone: 'accent', className: 'bg-surface-muted text-text hover:bg-surface-muted hover:text-text' },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash text-success-text hover:bg-success-wash hover:text-success-text' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash text-warning-text hover:bg-warning-wash hover:text-warning-text' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash text-danger-text hover:bg-danger-wash hover:text-danger-text' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash text-info-text hover:bg-info-wash hover:text-info-text' },
      { variant: 'soft', tone: 'agent', className: 'bg-surface-muted text-text-secondary hover:bg-surface-muted hover:text-text-secondary' },
      { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { variant: 'outline', tone: 'accent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] text-text hover:bg-surface-muted hover:text-text' },
      { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] text-success-text hover:bg-success-wash hover:text-success-text' },
      { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] text-warning-text hover:bg-warning-wash hover:text-warning-text' },
      { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] text-danger-text hover:bg-danger-wash hover:text-danger-text' },
      { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] text-info-text hover:bg-info-wash hover:text-info-text' },
      { variant: 'outline', tone: 'agent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] text-text-secondary hover:bg-surface-muted hover:text-text-secondary' },
      { variant: 'ghost', tone: 'accent', className: 'text-text hover:text-text' },
      { variant: 'ghost', tone: 'success', className: 'text-success-text hover:text-success-text' },
      { variant: 'ghost', tone: 'warning', className: 'text-warning-text hover:text-warning-text' },
      { variant: 'ghost', tone: 'danger', className: 'text-danger-text hover:text-danger-text' },
      { variant: 'ghost', tone: 'info', className: 'text-info-text hover:text-info-text' },
      { variant: 'ghost', tone: 'agent', className: 'text-text-secondary hover:text-text-secondary' },
  ],
  defaultVariants: { tone: 'neutral', variant: 'ghost', radius: 'md', shadow: 'none', size: 'md' },
});

/** Prev and Next (owner 2026-10-28, proposal A as an option): text (default) = chevron and word; icon = the chevron alone in a
 *  square button as tall as the page buttons (the aria-label keeps the name). */
export const paginationStepVariants = cva('', {
  variants: { stepLabel: { text: '', icon: 'aspect-square px-0' } },
  defaultVariants: { stepLabel: 'text' },
});

export const paginationGap = cva('px-4 font-ui text-body text-text-tertiary');

export type PaginationVariantProps = VariantProps<typeof paginationVariants>;
