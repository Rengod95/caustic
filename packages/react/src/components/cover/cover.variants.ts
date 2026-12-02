import { cva } from 'class-variance-authority';
import type { StaticVariantFn, VariantFn } from '../../lib/cva-types.ts';

/** Minimum block height preset of Cover: viewport (100dvh), contained (100%), or dialog (640px). */
export type CoverMinHeight = 'viewport' | 'contained' | 'dialog';

/** Outer container inset on the canonical spacing ladder: none (0px), md (16px), lg (24px), or xl (32px). */
export type CoverPadding = 'none' | 'md' | 'lg' | 'xl';

/** Vertical space separating CoverTop, CoverCenter and CoverBottom: md (16px), lg (24px), or xl (32px). */
export type CoverGap = 'md' | 'lg' | 'xl';

/** Opaque semantic background surface of Cover. */
export type CoverSurface = 'bg' | 'sunken' | 'surface';

type CoverVariantAxes = {
  minHeight?: CoverMinHeight;
  padding?: CoverPadding;
  gap?: CoverGap;
  surface?: CoverSurface;
};

/**
 * Full-height vertical centering layout container. Keeps CoverCenter optically centered via `my-auto`
 * while optional CoverTop and CoverBottom bands stay pinned to the start and end edges.
 */
export const coverVariants: VariantFn<CoverVariantAxes> = cva(
  'flex w-full min-w-0 flex-col font-ui text-text',
  {
    variants: {
      minHeight: {
        viewport: 'min-h-dvh',
        contained: 'min-h-full',
        dialog: 'min-h-dialog-lg',
      },
      padding: {
        none: 'p-0',
        md: 'p-16',
        lg: 'p-24',
        xl: 'p-32',
      },
      gap: {
        md: 'gap-16',
        lg: 'gap-24',
        xl: 'gap-32',
      },
      surface: {
        bg: 'bg-bg [--cs-focus-offset:var(--color-bg)]',
        sunken: 'bg-bg-sunken [--cs-focus-offset:var(--color-bg-sunken)]',
        surface: 'bg-surface [--cs-focus-offset:var(--color-surface)]',
      },
    },
    defaultVariants: {
      minHeight: 'contained',
      padding: 'lg',
      gap: 'lg',
      surface: 'bg',
    },
  },
);

/** Optional top band pinned to the block-start edge of Cover. */
export const coverTopVariants: StaticVariantFn = cva('w-full min-w-0 shrink-0');

/** Primary centered focal region of Cover, vertically centered with `my-auto`. */
export const coverCenterVariants: StaticVariantFn = cva('my-auto w-full min-w-0');

/** Optional bottom band pinned to the block-end edge of Cover. */
export const coverBottomVariants: StaticVariantFn = cva('w-full min-w-0 shrink-0');
