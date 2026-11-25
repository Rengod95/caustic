// The five props every component supports (owner 2026-10-26): tone, variant, radius, shadow, size.
// Each component maps them onto its root, and tone / variant onto the slot that carries its emphasis. Unset means the
// component's own default (its spec states the defaults and what each value changes). The value sets are shared so the
// same word means the same thing everywhere; a component may extend `variant` with its own named variants.

/** Meaning: which semantic colour family the emphasis takes. */
export const TONES = ['neutral', 'accent', 'success', 'warning', 'danger', 'info', 'agent'] as const;
export type Tone = (typeof TONES)[number];

/** Emphasis: solid fill, soft tint, outline edge, or ghost (no fill or edge until hover). */
export const VARIANTS = ['solid', 'soft', 'outline', 'ghost'] as const;
export type Variant = (typeof VARIANTS)[number];

/** Corner radius of the root, by radius token. */
export const RADII = ['none', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', 'full'] as const;
export type Radius = (typeof RADII)[number];

/** Elevation of the root, by elevation token (none = flat). */
export const SHADOWS = ['none', '1', '2', '3', '4', '5'] as const;
export type Shadow = (typeof SHADOWS)[number];

/** Control scale: height, padding, type and icon size step together. */
export const SIZES = ['xs', 'sm', 'md', 'lg'] as const;
export type Size = (typeof SIZES)[number];

export interface CommonProps {
  tone?: Tone;
  variant?: Variant;
  radius?: Radius;
  shadow?: Shadow;
  size?: Size;
}

/** Root classes for an explicit radius; unset keeps the component's own radius. */
export const radiusClass: Record<Radius, string> = {
  none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md',
  xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full',
};

/** Root classes for an explicit elevation; unset keeps the component's own shadow. */
export const shadowClass: Record<Shadow, string> = {
  none: 'shadow-none', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5',
};

// ───────────────────────── 2.0 (FOUNDATION "Style props 규격", D8)
// Active components move to these sets as they are rebuilt on foundation 2.0 (phase 3). A component keeps only the axes
// that change how it looks, and only the values it supports. The 1.0 sets above stay for reserve components until phase 5.

/** Status colour only. No accent (emphasis is ink: variant solid + neutral) and no agent tone (D7). */
export const TONES_2 = ['neutral', 'success', 'warning', 'danger', 'info'] as const;
export type Tone2 = (typeof TONES_2)[number];

/** Radius token names (FOUNDATION 모서리). */
export const RADII_2 = ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'full'] as const;
export type Radius2 = (typeof RADII_2)[number];

/** Height shadows (FOUNDATION 깊이). Floating components only. */
export const SHADOWS_2 = ['none', 'sm', 'md', 'lg'] as const;
export type Shadow2 = (typeof SHADOWS_2)[number];

/** Control heights 20 / 24 / 28 / 32 / 40 (control-xs … control-xl). */
export const SIZES_2 = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
export type Size2 = (typeof SIZES_2)[number];

export const radius2Class: Record<Radius2, string> = {
  none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full',
};

export const shadow2Class: Record<Shadow2, string> = {
  none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg',
};

/** Containers and composites (dialog, menu, list, table, tabs …) take no full corner: full is for single-piece
 *  components only (button, icon button, badge, chip, input, skeleton). FOUNDATION D8. */
export type BlockRadius2 = Exclude<Radius2, 'full'>;

/** Space between the items of a list-like component (radio group, tabs, list, choice group …), by semantic gap token:
 *  none 0, xs 4, sm 8, md 12, lg 16, xl 24. auto (unset) keeps the component's own gap for its size and orientation. D8. */
export const GAPS_2 = ['auto', 'none', 'xs', 'sm', 'md', 'lg', 'xl'] as const;
export type Gap2 = (typeof GAPS_2)[number];

export const gap2Class: Record<Gap2, string> = {
  auto: '', none: 'gap-0', xs: 'gap-gap-xs', sm: 'gap-gap-sm', md: 'gap-gap-md', lg: 'gap-gap-lg', xl: 'gap-gap-xl',
};

/** The common emphasis values, strongest first (D8). A component that has soft also has subtle. */
export const VARIANTS_2 = ['solid', 'subtle', 'soft', 'outline', 'ghost'] as const;
export type Variant2 = (typeof VARIANTS_2)[number];

/** subtle = the soft face plus a 1px inside edge in the tone (neutral = border). Drawn with inset-ring so it composes with
 *  a component's elevation shadow and never changes its size. Put it next to the component's own soft classes. D8. */
export const subtleEdgeClass: Record<Tone2, string> = {
  neutral: 'inset-ring inset-ring-border',
  success: 'inset-ring inset-ring-success-edge',
  warning: 'inset-ring inset-ring-warning-edge',
  danger: 'inset-ring inset-ring-danger-edge',
  info: 'inset-ring inset-ring-info-edge',
};
