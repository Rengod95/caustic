import { cva } from 'class-variance-authority';

// Disabled is a colour, not opacity: every control draws its own disabled colours; the quiet labels take disabled text.
// Four common props (lib/common-props.ts); each axis' default is the block's own look and adds no class:
//   variant  ghost = the bare block (own); solid / soft / outline box it (12px padding): solid = an opaque surface
//            (surface.base), soft = the muted surface, outline = a 1px border, no fill.
//   radius / shadow the box (xl, flat). size: the spacing between and inside the columns (md = the own 16 / 12).
export const autoLayoutVariants = cva('group/auto-layout grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--cs-size-popover-md)),1fr))] font-ui', {
  variants: {
    variant: {
      solid: 'rounded-md bg-surface p-12',
      soft: 'rounded-md bg-surface-muted p-12',
      outline: 'rounded-md bg-transparent p-12 shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
      ghost: '',
    },
    radius: {
      none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md',
      xl: '', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full',
    },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
    size: { xs: 'gap-8', sm: 'gap-12', md: 'gap-16', lg: 'gap-20' },
  },
  defaultVariants: { variant: 'ghost', radius: 'xl', shadow: 'none', size: 'md' },
});

/** The two columns: their stack gap follows the size (md = 12). */
export const autoLayoutColumn = cva('grid', {
  variants: { size: { xs: 'gap-6', sm: 'gap-8', md: 'gap-12', lg: 'gap-16' } },
  defaultVariants: { size: 'md' },
});

export const autoLayoutHeading = cva('text-caption font-semibold text-text-tertiary group-aria-disabled/auto-layout:text-text-disabled');

export const autoLayoutRow = cva('flex items-center justify-between text-small text-text group-aria-disabled/auto-layout:text-text-disabled');

// A live illustration: flow, alignment and gap come from the value (--gap is data). Disabled swaps the outline colour:
// the dashed outline takes disabled-border; the items are neutral and keep their fill and edge.
// The gap moves on the spring; the outline colour is its own quick colour change (a spring must not fade a colour).
// While a NumberField of this block is scrubbing (data-scrubbing), nothing transitions: the preview follows the pointer.
export const autoLayoutPreview = cva(
  '[transition:gap_var(--cs-duration-spring)_var(--cs-ease-spring),outline-color_var(--cs-duration-quick)_var(--cs-ease-standard)] group-has-[[data-scrubbing]]/auto-layout:transition-none relative flex h-layout-preview gap-(--gap) rounded-md bg-bg-sunken p-10 outline outline-1 outline-dashed outline-border-strong -outline-offset-1 group-aria-disabled/auto-layout:outline-border-subtle',
  {
    variants: {
      flow: { row: 'flex-row', column: 'flex-col', grid: 'flex-row flex-wrap content-start', free: '' },
      justify: { start: 'justify-start', center: 'justify-center', end: 'justify-end', between: 'justify-between' },
      align: { start: 'items-start', center: 'items-center', end: 'items-end' },
    },
    defaultVariants: { flow: 'row', justify: 'start', align: 'center' },
  },
);

export const autoLayoutPreviewItem = cva(
  'w-toolbar-item flex-none rounded-sm bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border)] transition-[left,top] duration-spring ease-spring',
  {
    variants: {
      // The three sample heights (not the common size axis).
      height: { a: 'h-control-inline', b: 'h-40', c: 'h-18' },
      free: { true: 'absolute top-(--y) left-(--x)', false: '' },
    },
    defaultVariants: { height: 'a', free: false },
  },
);
