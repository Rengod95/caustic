import { cva, type VariantProps } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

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
 * The root surface (FOUNDATION 깊이, 색). Two looks and two structural props; none of the structure is a variant.
 *   variant solid   the surface fill (bg-surface, the outline fill of the former docked column); a status tone adds a 1px
 *                   inset ring in its edge colour
 *   variant subtle  the same fill with a 1px inside edge in the tone (neutral: border); a status tone washes the fill
 *   attached        false (default): the panel floats inset from the stage, radius md and shadow md. true: the panel is flush
 *                   with the wall, no radius, no shadow, one 1px hairline (border, or the tone edge) on the edge facing the stage.
 *   shadow          none, sm, md or lg; an explicit value wins over the attached/floating default.
 * An explicit radius overrides the default: tailwind-merge in cn keeps the later class. Focus rings inside take the panel
 * fill (--cs-focus-offset).
 */
export const sidePanelVariants = cva(
  [
    'relative flex min-h-0 flex-none flex-col self-stretch bg-surface font-ui text-text [--cs-focus-offset:var(--color-surface)]',
    // The width eases on open and close only: a drag or a key step (data-resizing) moves it at once.
    'transition-[width,visibility,opacity] duration-base ease-standard data-[resizing]:transition-none',
  ],
  {
    variants: {
      placement: { start: '', end: '' },
      variant: { solid: '', subtle: '' },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      attached: { true: 'rounded-none', false: 'rounded-md' },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' },
      shadow: { none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
    },
    compoundVariants: [
      // Floating: a 1px inset ring (solid: hued tones only; subtle: every tone) and a washed fill for a hued subtle.
      { variant: 'solid', attached: false, tone: 'success', className: subtleEdgeClass.success },
      { variant: 'solid', attached: false, tone: 'warning', className: subtleEdgeClass.warning },
      { variant: 'solid', attached: false, tone: 'danger', className: subtleEdgeClass.danger },
      { variant: 'solid', attached: false, tone: 'info', className: subtleEdgeClass.info },
      { variant: 'subtle', attached: false, tone: 'neutral', className: subtleEdgeClass.neutral },
      { variant: 'subtle', attached: false, tone: 'success', className: subtleEdgeClass.success },
      { variant: 'subtle', attached: false, tone: 'warning', className: subtleEdgeClass.warning },
      { variant: 'subtle', attached: false, tone: 'danger', className: subtleEdgeClass.danger },
      { variant: 'subtle', attached: false, tone: 'info', className: subtleEdgeClass.info },
      { variant: 'subtle', tone: 'success', className: 'bg-success-wash [--cs-focus-offset:var(--color-success-wash)]' },
      { variant: 'subtle', tone: 'warning', className: 'bg-warning-wash [--cs-focus-offset:var(--color-warning-wash)]' },
      { variant: 'subtle', tone: 'danger', className: 'bg-danger-wash [--cs-focus-offset:var(--color-danger-wash)]' },
      { variant: 'subtle', tone: 'info', className: 'bg-info-wash [--cs-focus-offset:var(--color-info-wash)]' },
      // Attached: the hairline on the edge that faces the stage, in the tone.
      { attached: true, placement: 'start', className: 'border-r' },
      { attached: true, placement: 'end', className: 'border-l' },
      { attached: true, tone: 'neutral', className: 'border-border' },
      { attached: true, tone: 'success', className: 'border-success-edge' },
      { attached: true, tone: 'warning', className: 'border-warning-edge' },
      { attached: true, tone: 'danger', className: 'border-danger-edge' },
      { attached: true, tone: 'info', className: 'border-info-edge' },
    ],
    defaultVariants: { placement: 'start', variant: 'solid', tone: 'neutral', attached: false },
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
