// Shared style-prop vocabulary and class maps (FOUNDATION "Style props specification", decision D8).
// A component keeps only the axes that change how it looks, and only the values it supports. The value names are the
// token names, so the same word means the same thing everywhere. A component imports the shared map and adds only what
// differs from it.

/** Status colour only. Emphasis is ink (variant solid + neutral). Only status components and a few controls take it. */
export const TONES = ['neutral', 'success', 'warning', 'danger', 'info'] as const;
export type Tone = (typeof TONES)[number];

/** Radius token names. */
export const RADII = ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'full'] as const;
export type Radius = (typeof RADII)[number];

/** Containers and composites take no full corner: full is for single-piece components only. */
export type BlockRadius = Exclude<Radius, 'full'>;
/** The radius token names a container takes (RADII without full). */
export const BLOCK_RADII: readonly ["none", "xs", "sm", "md", "lg", "xl"] = ['none', 'xs', 'sm', 'md', 'lg', 'xl'] as const satisfies readonly BlockRadius[];

/** Height shadows. Floating and card components only. */
export const SHADOWS = ['none', 'sm', 'md', 'lg'] as const;
export type Shadow = (typeof SHADOWS)[number];

/** Control heights 20 / 24 / 28 / 32 / 40 (control-xs ... control-xl). */
export const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
export type Size = (typeof SIZES)[number];

/** Space between the items of a list-like component, by semantic gap token. auto (unset) keeps the component's own gap. */
export const GAPS = ['auto', 'none', 'xs', 'sm', 'md', 'lg', 'xl'] as const;
export type Gap = (typeof GAPS)[number];

/** The common emphasis values, strongest first. A component that has soft also has subtle. */
export const VARIANTS = ['solid', 'subtle', 'soft', 'outline', 'ghost'] as const;
export type Variant = (typeof VARIANTS)[number];

export const radiusClass: Record<Radius, string> = {
  none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full',
};

/** The radius of a container or composite: the token names without full. */
export const blockRadiusClass: Record<BlockRadius, string> = {
  none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl',
};

/** Explicit elevation; `none` removes the component's own shadow. */
export const shadowClass: Record<Shadow, string> = {
  none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg',
};

/** Elevation for a surface that rests flat: `none` adds no class. */
export const shadowFlatClass: Record<Shadow, string> = {
  none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg',
};

export const gapClass: Record<Gap, string> = {
  auto: '', none: 'gap-0', xs: 'gap-gap-xs', sm: 'gap-gap-sm', md: 'gap-gap-md', lg: 'gap-gap-lg', xl: 'gap-gap-xl',
};

/** A size axis that only carries the value (the component reads it elsewhere) and adds no class. */
export const sizeNoneClass: Record<Size, string> = { xs: '', sm: '', md: '', lg: '', xl: '' };

/** Control height by size. */
export const controlHeightClass: Record<Size, string> = {
  xs: 'h-control-xs', sm: 'h-control-sm', md: 'h-control-md', lg: 'h-control-lg', xl: 'h-control-xl',
};

/** Square control box by size. */
export const controlBoxClass: Record<Size, string> = {
  xs: 'size-control-xs', sm: 'size-control-sm', md: 'size-control-md', lg: 'size-control-lg', xl: 'size-control-xl',
};

/** subtle = the soft face plus a 1px inside edge in the tone (neutral = border). Drawn with inset-ring so it composes with
 *  a component's elevation shadow and never changes its size. Put it next to the component's own soft classes. */
export const subtleEdgeClass: Record<Tone, string> = {
  neutral: 'inset-ring inset-ring-border',
  success: 'inset-ring inset-ring-success-edge',
  warning: 'inset-ring inset-ring-warning-edge',
  danger: 'inset-ring inset-ring-danger-edge',
  info: 'inset-ring inset-ring-info-edge',
};
