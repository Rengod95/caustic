import { cva } from 'class-variance-authority';
import type { Radius2, Shadow2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { subtleEdgeClass } from '../../lib/common-props.ts';
import { menuRadius, menuShadow, menuTone, type LegacyRadius, type LegacyShadow, type LegacyTone } from '../menu/menu.variants.ts';

/** Panel width and inset: xs 240 with 10px padding and small type · sm 240 · md 280 · lg 320 (dialog-sm). */
export type PopoverSize = 'xs' | 'sm' | 'md' | 'lg';

// The raised fill and its focus gap: a focus ring inside the panel gets the panel colour (see menu.variants.ts).
const raised = 'bg-surface-raised [--cs-focus-offset:var(--color-surface-raised)]';

/**
 * The anchored panel: a raised solid fill with one shadow (FOUNDATION 깊이). Each axis value is one class, so no two
 * classes set the same property. variant solid (default) is the raised fill; subtle is the soft wash plus a 1px inside edge in the tone (neutral: border); soft fills with the tone's wash (neutral:
 * surface-muted); outline draws a 1px rim in the tone's edge colour (neutral: border); ghost is the raised fill without
 * shadow (Popover passes shadow none). A hued solid or ghost panel draws the same rim. The arrow takes the panel background.
 */
const popoverCva = cva(
  'group relative z-40 grid grid-rows-[minmax(0,1fr)] max-w-full gap-10 text-text outline-none data-[state=open]:animate-enter data-[state=closed]:animate-exit enter-scale enter-from-side',
  {
    variants: {
      size: {
        xs: 'w-popover-sm px-10 py-10 text-small font-medium',
        sm: 'w-popover-sm px-14 py-14 text-body',
        md: 'w-popover-md px-14 py-14 text-body',
        lg: 'w-dialog-sm px-20 py-20 text-body',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: { solid: raised, subtle: '', soft: '', outline: raised, ghost: raised },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full' },
      shadow: { none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
    },
    compoundVariants: [
      { variant: 'solid', tone: 'success', className: 'outline outline-1 -outline-offset-1 outline-success-edge' },
      { variant: 'solid', tone: 'warning', className: 'outline outline-1 -outline-offset-1 outline-warning-edge' },
      { variant: 'solid', tone: 'danger', className: 'outline outline-1 -outline-offset-1 outline-danger-edge' },
      { variant: 'solid', tone: 'info', className: 'outline outline-1 -outline-offset-1 outline-info-edge' },
      { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted [--cs-focus-offset:var(--color-surface-muted)]' },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash [--cs-focus-offset:var(--color-success-wash)]' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash [--cs-focus-offset:var(--color-warning-wash)]' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash [--cs-focus-offset:var(--color-danger-wash)]' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash [--cs-focus-offset:var(--color-info-wash)]' },
      { variant: 'subtle', tone: 'neutral', className: `bg-surface-muted [--cs-focus-offset:var(--color-surface-muted)] ${subtleEdgeClass.neutral}` },
      { variant: 'subtle', tone: 'success', className: `bg-success-wash [--cs-focus-offset:var(--color-success-wash)] ${subtleEdgeClass.success}` },
      { variant: 'subtle', tone: 'warning', className: `bg-warning-wash [--cs-focus-offset:var(--color-warning-wash)] ${subtleEdgeClass.warning}` },
      { variant: 'subtle', tone: 'danger', className: `bg-danger-wash [--cs-focus-offset:var(--color-danger-wash)] ${subtleEdgeClass.danger}` },
      { variant: 'subtle', tone: 'info', className: `bg-info-wash [--cs-focus-offset:var(--color-info-wash)] ${subtleEdgeClass.info}` },
      { variant: 'outline', tone: 'neutral', className: 'outline outline-1 -outline-offset-1 outline-border' },
      { variant: 'outline', tone: 'success', className: 'outline outline-1 -outline-offset-1 outline-success-edge' },
      { variant: 'outline', tone: 'warning', className: 'outline outline-1 -outline-offset-1 outline-warning-edge' },
      { variant: 'outline', tone: 'danger', className: 'outline outline-1 -outline-offset-1 outline-danger-edge' },
      { variant: 'outline', tone: 'info', className: 'outline outline-1 -outline-offset-1 outline-info-edge' },
      { variant: 'ghost', tone: 'success', className: 'outline outline-1 -outline-offset-1 outline-success-edge' },
      { variant: 'ghost', tone: 'warning', className: 'outline outline-1 -outline-offset-1 outline-warning-edge' },
      { variant: 'ghost', tone: 'danger', className: 'outline outline-1 -outline-offset-1 outline-danger-edge' },
      { variant: 'ghost', tone: 'info', className: 'outline outline-1 -outline-offset-1 outline-info-edge' },
    ],
    defaultVariants: { size: 'md', tone: 'neutral', variant: 'solid', radius: 'md', shadow: 'md' },
  },
);

export interface PopoverSurfaceProps {
  size?: PopoverSize;
  tone?: Tone2 | LegacyTone;
  variant?: Variant2;
  radius?: Radius2 | LegacyRadius;
  shadow?: Shadow2 | LegacyShadow;
}

/** Classes for the anchored panel. Accepts the 1.0 values of its callers and maps them at runtime. */
export function popoverVariants(props: PopoverSurfaceProps = {}): string {
  return popoverCva({ size: props.size, tone: menuTone(props.tone), variant: props.variant, radius: menuRadius(props.radius), shadow: menuShadow(props.shadow) });
}

/**
 * How the panel grows from its trigger: the height bound and transform origin of the Radix primitive that opened it.
 * This is behaviour, not a style axis, so it is a plain map keyed by the `trigger` prop.
 */
export const popoverTriggerClass: Record<'click' | 'hover', string> = {
  click: 'max-h-(--radix-popover-content-available-height) origin-(--radix-popover-content-transform-origin)',
  hover: 'max-h-(--radix-hover-card-content-available-height) origin-(--radix-hover-card-content-transform-origin)',
};

/**
 * The pointer: an 8px (space-2) box clipped to a diamond, centered on the panel edge (owner 2026-10-28, proposal B: the
 * 12px diamond read as a separate shape next to a 280px panel). Clipping (not rotating) keeps the box 8px. The arrow has no
 * rim; it takes the panel's background (bg-inherit), so every variant and tone is matched without a separate axis.
 */
export const popoverArrow = cva([
  'pointer-events-none absolute size-8 rounded-xs bg-inherit [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]',
  'group-data-[side=bottom]:-top-4 group-data-[side=top]:-bottom-4 group-data-[side=right]:-left-4 group-data-[side=left]:-right-4',
  'group-data-[side=bottom]:group-data-[align=start]:left-24 group-data-[side=top]:group-data-[align=start]:left-24',
  'group-data-[side=bottom]:group-data-[align=end]:right-24 group-data-[side=top]:group-data-[align=end]:right-24',
  'group-data-[side=bottom]:group-data-[align=center]:left-[calc(50%-var(--spacing) * 4)] group-data-[side=top]:group-data-[align=center]:left-[calc(50%-var(--spacing) * 4)]',
  'group-data-[side=left]:group-data-[align=start]:top-24 group-data-[side=right]:group-data-[align=start]:top-24',
  'group-data-[side=left]:group-data-[align=end]:bottom-24 group-data-[side=right]:group-data-[align=end]:bottom-24',
  'group-data-[side=left]:group-data-[align=center]:top-[calc(50%-var(--spacing) * 4)] group-data-[side=right]:group-data-[align=center]:top-[calc(50%-var(--spacing) * 4)]',
]);
