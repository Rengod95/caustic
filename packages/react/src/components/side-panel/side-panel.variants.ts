import { cva, type VariantProps } from 'class-variance-authority';
import { subtleEdgeClass, type BlockRadius2, type Shadow2, type Tone2 } from '../../lib/common-props.ts';

// ───────────────────────── 1.0 values still accepted (deprecated, removed in phase 5)
// The spec lists only 2.0 values. These mappers run before the cva call, so the cva only sees 2.0 keys.

/** @deprecated 1.0 values, removed in phase 5. accent and agent have no 2.0 name: they read as ink (neutral). */
export type LegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 values, removed in phase 5. Mapped to the nearest 2.0 radius: 2xs to xs, 2xl to md, 3xl to lg, 4xl to xl, full to xl. */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';
/** @deprecated 1.0 values, removed in phase 5. Mapped to the nearest 2.0 height shadow: 1 to sm, 2 and 3 to md, 4 and 5 to lg. */
export type LegacyShadow = '1' | '2' | '3' | '4' | '5';

export function toTone2(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  switch (tone) {
    case 'accent':
    case 'agent':
      return 'neutral';
    default:
      return tone;
  }
}

export function toRadius2(radius: BlockRadius2 | LegacyRadius | undefined): BlockRadius2 | undefined {
  switch (radius) {
    case '2xs':
      return 'xs';
    case '2xl':
      return 'md';
    case '3xl':
      return 'lg';
    case '4xl':
    case 'full':
      return 'xl';
    default:
      return radius;
  }
}

export function toShadow2(shadow: Shadow2 | LegacyShadow | undefined): Shadow2 | undefined {
  switch (shadow) {
    case '1':
      return 'sm';
    case '2':
    case '3':
      return 'md';
    case '4':
    case '5':
      return 'lg';
    default:
      return shadow;
  }
}

/** Width presets: inspector 272 (240–360), pane 352 (320–480), wide 480 (fixed). The preset prop picks one. */
export type SidePanelPreset = 'inspector' | 'pane' | 'wide';
/** Density of the header and footer. */
export type SidePanelSize = 'xs' | 'sm' | 'md' | 'lg';

/**
 * The width of each preset, as the --side-panel-w token. Behaviour, not a style axis: the preset prop picks the class, and an
 * explicit width (resized or given) overrides it inline.
 */
export const sidePanelPresetClass: Record<SidePanelPreset, string> = {
  inspector: '[--side-panel-w:var(--cs-studio-inspector-w)]',
  pane: '[--side-panel-w:var(--cs-studio-pane-w)]',
  wide: '[--side-panel-w:var(--cs-studio-pane-max)]',
};

/**
 * The root surface (FOUNDATION 깊이, 색). Floating variants are opaque cards; docked variants are flat columns.
 *   solid   floating, raised fill, shadow md, radius md (default); a status tone adds a 1px inset ring in its edge colour
 *   subtle  floating, the tone wash (neutral: surface-muted) with a 1px inset edge in the tone (neutral: border)
 *   soft    floating, the tone wash alone
 *   outline docked, flat surface column, no radius, no shadow, one 1px hairline on the edge facing the stage (border, or the
 *           tone edge)
 *   ghost   docked, the same column without the hairline
 * An explicit radius or shadow overrides the variant default: tailwind-merge in cn keeps the later class. A docked panel
 * ignores shadow (the component passes none). Focus rings inside a floating panel take the panel fill (--cs-focus-offset).
 */
export const sidePanelVariants = cva(
  [
    'relative flex min-h-0 flex-none flex-col self-stretch font-ui text-text',
    // The width eases on open and close only: a drag or a key step (data-resizing) moves it at once.
    'transition-[width,visibility,opacity] duration-base ease-standard data-[resizing]:transition-none',
  ],
  {
    variants: {
      placement: { start: '', end: '' },
      variant: {
        solid: 'rounded-md bg-surface-raised shadow-md [--cs-focus-offset:var(--color-surface-raised)]',
        subtle: 'rounded-md shadow-md',
        soft: 'rounded-md shadow-md',
        outline: 'rounded-none bg-surface shadow-none',
        ghost: 'rounded-none bg-surface shadow-none',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' },
      shadow: { none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
    },
    compoundVariants: [
      // Docked hairline: one edge, the one that faces the stage.
      { variant: 'outline', placement: 'start', className: 'border-r' },
      { variant: 'outline', placement: 'end', className: 'border-l' },
      { variant: 'outline', tone: 'neutral', className: 'border-border' },
      { variant: 'outline', tone: 'success', className: 'border-success-edge' },
      { variant: 'outline', tone: 'warning', className: 'border-warning-edge' },
      { variant: 'outline', tone: 'danger', className: 'border-danger-edge' },
      { variant: 'outline', tone: 'info', className: 'border-info-edge' },
      // Solid: a 1px inset ring in the tone edge; neutral draws none.
      { variant: 'solid', tone: 'success', className: subtleEdgeClass.success },
      { variant: 'solid', tone: 'warning', className: subtleEdgeClass.warning },
      { variant: 'solid', tone: 'danger', className: subtleEdgeClass.danger },
      { variant: 'solid', tone: 'info', className: subtleEdgeClass.info },
      // Soft: the tone wash. Subtle: the same wash plus the edge.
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
    ],
    defaultVariants: { placement: 'start', variant: 'solid', tone: 'neutral' },
  },
);

/**
 * Header row. size steps its height and the title (md = control-2xl 48 / title-sm, the former default). The component passes
 * dividers only once the body has scrolled, so the hairline never doubles a first row's own line at rest.
 */
export const sidePanelHeaderVariants = cva('group/side-panel-header flex flex-none items-center gap-8 border-b px-inset-regular-x transition-colors duration-quick ease-standard', {
  variants: {
    dividers: { true: 'border-border-subtle', false: 'border-transparent' },
    size: { xs: 'min-h-control-lg py-4', sm: 'min-h-control-xl py-6', md: 'min-h-control-2xl py-8', lg: 'min-h-control-2xl py-10' },
  },
  defaultVariants: { dividers: true, size: 'md' },
});

/**
 * The collapse button shows on header hover or when focus is in the header; it stays visible on touch (no hover) and
 * keeps its hit area and focus ring while hidden.
 */
export const sidePanelCollapseClass = 'transition-control opacity-0 group-hover/side-panel-header:opacity-100 group-focus-within/side-panel-header:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100';

export const sidePanelTitleVariants = cva('min-w-0 flex-1 truncate font-ui text-text', {
  variants: { size: { xs: 'text-body font-medium', sm: 'text-body font-medium', md: 'text-title-sm', lg: 'text-title-sm' } },
  defaultVariants: { size: 'md' },
});

export const sidePanelFooterVariants = cva('flex flex-none items-center gap-8 border-t px-inset-regular-x', {
  variants: {
    dividers: { true: 'border-border-subtle', false: 'border-transparent' },
    size: { xs: 'py-6', sm: 'py-8', md: 'py-12', lg: 'py-14' },
  },
  defaultVariants: { dividers: true, size: 'md' },
});

export type SidePanelVariantProps = VariantProps<typeof sidePanelVariants>;
