import { cva, type VariantProps } from 'class-variance-authority';
import { radiusClass, shadowClass, subtleEdgeClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

/** Density of the header and footer. */
export type SidePanelSize = 'xs' | 'sm' | 'md' | 'lg';

/** The default width as the --side-panel-w token (studio.pane-w, 352). An explicit width (resized or given) overrides it inline. */
export const sidePanelWidthClass = '[--side-panel-w:var(--cs-studio-pane-w)]';

/**
 * The root surface (elevation, colour). Two looks and two structural props; none of the structure is a variant.
 *   variant solid   the plain surface fill (bg-surface)
 *   variant subtle  the same fill with a 1px inside edge (border)
 *   attached        false (default): the panel floats inset from the stage, radius md and shadow md. true: the panel is flush
 *                   with the wall, no radius, no shadow, one 1px hairline (border) on the edge facing the stage.
 *   shadow          none, sm, md or lg; an explicit value wins over the attached/floating default.
 * An explicit radius overrides the default: tailwind-merge in cn keeps the later class. Focus rings inside take the panel
 * fill (--cs-focus-offset).
 */
export const sidePanelVariants: (props?: ({ placement?: "start" | "end" | null | undefined; variant?: "solid" | "subtle" | null | undefined; attached?: boolean | null | undefined; radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined; shadow?: "md" | "none" | "sm" | "lg" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'relative flex min-h-0 flex-none flex-col self-stretch bg-surface font-ui text-text [--cs-focus-offset:var(--color-surface)]',
    // The width eases on open and close only: a drag or a key step (data-resizing) moves it at once.
    'transition-[width,visibility,opacity] duration-base ease-standard data-[resizing]:transition-none',
  ],
  {
    variants: {
      placement: { start: '', end: '' },
      variant: { solid: '', subtle: '' },
      attached: { true: 'rounded-none', false: 'rounded-md' },
      radius: radiusClass,
      shadow: shadowClass,
    },
    compoundVariants: [
      // Floating subtle: a 1px inside edge (neutral: border).
      { variant: 'subtle', attached: false, className: subtleEdgeClass.neutral },
      // Attached: the hairline on the edge that faces the stage.
      { attached: true, placement: 'start', className: 'border-r border-border' },
      { attached: true, placement: 'end', className: 'border-l border-border' },
    ],
    defaultVariants: { placement: 'start', variant: 'solid', attached: false },
  },
);

/**
 * Header row. size steps its height and the title (md = control-2xl 48 / title-sm, the former default). The component passes
 * dividers only once the body has scrolled, so the hairline never doubles a first row's own line at rest.
 */
export const sidePanelHeaderVariants: (props?: ({ dividers?: boolean | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('group/side-panel-header flex flex-none items-center gap-8 border-b px-inset-regular-x transition-colors duration-quick ease-standard', {
  variants: {
    dividers: { true: 'border-border-subtle', false: 'border-transparent' },
    size: { xs: 'min-h-control-lg py-4', sm: 'min-h-control-xl py-6', md: 'min-h-control-2xl py-8', lg: 'min-h-control-2xl py-10' },
  },
  defaultVariants: { dividers: true, size: 'md' },
});

export const sidePanelTitleVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('min-w-0 flex-1 truncate font-ui text-text', {
  variants: { size: { xs: 'text-body font-medium', sm: 'text-body font-medium', md: 'text-title-sm', lg: 'text-title-sm' } },
  defaultVariants: { size: 'md' },
});

export const sidePanelFooterVariants: (props?: ({ dividers?: boolean | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('flex flex-none items-center gap-8 border-t px-inset-regular-x', {
  variants: {
    dividers: { true: 'border-border-subtle', false: 'border-transparent' },
    size: { xs: 'py-6', sm: 'py-8', md: 'py-12', lg: 'py-14' },
  },
  defaultVariants: { dividers: true, size: 'md' },
});

export type SidePanelVariantProps = VariantProps<typeof sidePanelVariants>;
