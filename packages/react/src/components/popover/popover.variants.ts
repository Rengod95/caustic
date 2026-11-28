import { cva } from 'class-variance-authority';
import type { Radius2, Shadow2, Variant2 } from '../../lib/common-props.ts';
import { subtleEdgeClass } from '../../lib/common-props.ts';

/** Panel width and inset: xs 240 with 10px padding and small type, sm 240, md 280 with 16px padding, lg 320 (dialog-sm). */
export type PopoverSize = 'xs' | 'sm' | 'md' | 'lg';

// The raised fill and its focus gap: a focus ring inside the panel gets the panel colour (see menu.variants.ts).
const raised = 'bg-surface-raised [--cs-focus-offset:var(--color-surface-raised)]';

/**
 * The anchored panel: a raised solid fill with one shadow. Each axis value is one class, so no two classes set the same
 * property. variant solid (default) is the raised fill; subtle is the soft wash plus a 1px inside edge (border); soft
 * fills with surface-muted; outline draws a 1px rim (border); ghost is the raised fill without a rim (Popover passes
 * shadow none for it). The arrow takes the panel background.
 */
const popoverCva = cva(
  'group relative z-40 grid grid-rows-[minmax(0,1fr)] max-w-full gap-10 text-text outline-none data-[state=open]:animate-enter data-[state=closed]:animate-exit enter-scale enter-from-side',
  {
    variants: {
      size: {
        xs: 'w-popover-sm px-10 py-10 text-small font-medium',
        sm: 'w-popover-sm px-14 py-14 text-body',
        md: 'w-popover-md px-16 py-16 text-body',
        lg: 'w-dialog-sm px-20 py-20 text-body',
      },
      variant: {
        solid: raised,
        subtle: `bg-surface-muted [--cs-focus-offset:var(--color-surface-muted)] ${subtleEdgeClass.neutral}`,
        soft: 'bg-surface-muted [--cs-focus-offset:var(--color-surface-muted)]',
        outline: `${raised} outline outline-1 -outline-offset-1 outline-border`,
        ghost: raised,
      },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full' },
      shadow: { none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
    },
    defaultVariants: { size: 'md', variant: 'solid', radius: 'md', shadow: 'md' },
  },
);

export interface PopoverSurfaceProps {
  size?: PopoverSize;
  variant?: Variant2;
  radius?: Radius2;
  shadow?: Shadow2;
}

/** Classes for the anchored panel. */
export function popoverVariants(props: PopoverSurfaceProps = {}): string {
  return popoverCva({ size: props.size, variant: props.variant, radius: props.radius, shadow: props.shadow });
}

/** The height bound and transform origin that Radix Popover exposes: the panel grows from its anchor and never runs past the viewport. */
export const popoverPanelBound = 'max-h-(--radix-popover-content-available-height) origin-(--radix-popover-content-transform-origin)';

/**
 * The pointer: an 8px (space-2) box clipped to a diamond, centered on the panel edge. The 12px diamond read as a separate
 * shape next to a 280px panel. Clipping (not rotating) keeps the box 8px. The arrow has no rim; it takes the panel's
 * background (bg-inherit), so every variant is matched without a separate axis.
 */
export const popoverArrow = cva([
  'pointer-events-none absolute size-8 rounded-xs bg-inherit [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]',
  'group-data-[side=bottom]:-top-4 group-data-[side=top]:-bottom-4 group-data-[side=right]:-left-4 group-data-[side=left]:-right-4',
  'group-data-[side=bottom]:group-data-[align=start]:left-24 group-data-[side=top]:group-data-[align=start]:left-24',
  'group-data-[side=bottom]:group-data-[align=end]:right-24 group-data-[side=top]:group-data-[align=end]:right-24',
  'group-data-[side=bottom]:group-data-[align=center]:left-[calc(50%-var(--spacing)*4)] group-data-[side=top]:group-data-[align=center]:left-[calc(50%-var(--spacing)*4)]',
  'group-data-[side=left]:group-data-[align=start]:top-24 group-data-[side=right]:group-data-[align=start]:top-24',
  'group-data-[side=left]:group-data-[align=end]:bottom-24 group-data-[side=right]:group-data-[align=end]:bottom-24',
  'group-data-[side=left]:group-data-[align=center]:top-[calc(50%-var(--spacing)*4)] group-data-[side=right]:group-data-[align=center]:top-[calc(50%-var(--spacing)*4)]',
]);
