import { cva } from 'class-variance-authority';

// Notice card: a surface card for one notice: a strong title, one sentence, an optional dismiss and an optional action row.
// Built on the card surface tokens (surface fill, 1px inside line, md radius, compact inset), not on the Card component.
// A tone other than neutral replaces the line with its edge ring, as the surface card does.
export const noticeCardVariants = cva('grid min-w-0 gap-4 rounded-md bg-surface px-inset-compact-x py-inset-compact-y font-ui text-text', {
  variants: {
    tone: {
      neutral: 'shadow-edge',
      info: 'inset-ring inset-ring-info-edge',
      success: 'inset-ring inset-ring-success-edge',
      warning: 'inset-ring inset-ring-warning-edge',
      danger: 'inset-ring inset-ring-danger-edge',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

/** The first row: title and dismiss. The dismiss sits at the top right on the title's vertical centre. */
export const noticeHead = 'flex min-w-0 items-start gap-8';

export const noticeTitle = 'm-0 min-w-0 flex-1 text-body font-semibold text-text';

/**
 * The dismiss box is one title line high (h-lh), so the xs button, taller than the line, is centred on the title and never
 * pushes it: the title stays at the card's top inset.
 */
export const noticeDismissBox = 'flex h-lh flex-none items-center';

/** The second row: the sentence and the actions. Actions beside the sentence when they fit, below it, left aligned, when not. */
export const noticeMain = 'flex min-w-0 flex-wrap items-center gap-x-12 gap-y-8';

/** The sentence column. Its basis is one line wide (flex-auto), so the sentence never folds to keep actions beside it. */
export const noticeText = 'flex min-w-0 flex-auto items-center gap-4';

export const noticeDescription = 'm-0 text-body text-text-secondary';

export const noticeActions = cva('flex min-w-0 max-w-full flex-wrap items-center gap-8', {
  variants: { align: { start: '', end: 'w-full justify-end' } },
  defaultVariants: { align: 'start' },
});
