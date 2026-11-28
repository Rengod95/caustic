import { cva } from 'class-variance-authority';
import { radiusClass, subtleEdgeClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

export const paginationVariants: (props?: ClassProp | undefined) => string = cva('flex flex-wrap items-center gap-4 font-ui');

/**
 * Prev, Next and page-number buttons share one flat control look. The current page is the segment thumb (PROPOSAL §4 B2):
 * the raised control fill and the control edge, control-raised-hover under the pointer; focus keeps the edge. Disabled is colour.
 * Common props (Pagination passes them to every button), unset = today:
 *   variant ghost (default) no fill until hover; soft neutral.track; subtle soft plus a 1px border edge; outline a 1px border; solid ink.
 *   The current page keeps the
 *   thumb in every variant: its aria-current rules are (0,2,0) and win. size: xs 22, sm 24, md 28, lg 36.
 */
export const paginationButton: (props?: ({ variant?: "outline" | "soft" | "solid" | "subtle" | "ghost" | null | undefined; radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva([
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
      // Hover stays inside each emphasis: neutral.hover on ghost, outline and the neutral track; a filled hue steps its own slot.
    variant: {
      solid: 'bg-surface-inverse text-text-inverse hover:bg-surface-inverse hover:text-text-inverse',
      subtle: `bg-fill-pressed hover:bg-fill-hover ${subtleEdgeClass.neutral}`,
      soft: 'bg-fill-pressed hover:bg-fill-hover',
      outline: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] hover:bg-fill-hover',
      ghost: 'hover:bg-fill-hover',
    },
    radius: radiusClass,
    size: {
      xs: 'h-control-sm min-h-control-sm min-w-control-sm text-caption', sm: 'h-control-md min-h-control-md min-w-control-md text-small font-medium',
      md: 'h-control-lg min-h-control-lg min-w-control-lg text-body', lg: 'h-control-xl min-h-control-xl min-w-control-xl text-body font-medium',
    },
  },
  defaultVariants: { variant: 'ghost', radius: 'sm', size: 'md' },
});

/** Prev and Next (owner 2026-10-28, proposal A as an option): text (default) = chevron and word; icon = the chevron alone in a
 *  square button as tall as the page buttons (the aria-label keeps the name). */
export const paginationStepVariants: (props?: ({ stepLabel?: "text" | "icon" | null | undefined } & ClassProp) | undefined) => string = cva('', {
  variants: { stepLabel: { text: '', icon: 'aspect-square px-0' } },
  defaultVariants: { stepLabel: 'text' },
});

export const paginationGap: (props?: ClassProp | undefined) => string = cva('px-4 font-ui text-body text-text-tertiary');
