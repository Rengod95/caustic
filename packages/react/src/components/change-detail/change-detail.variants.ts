import { cva, type VariantProps } from 'class-variance-authority';

/** The list. tone, variant and size are set here and reach every item (tone: the row dividers and arrows; variant: the kind tags; size: type and row height). */
export const changeDetailVariants = cva('m-0 grid list-none p-0', {
  variants: {
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    variant: { soft: '', solid: '', outline: '', ghost: '' },
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  defaultVariants: { tone: 'neutral', variant: 'soft', size: 'md' },
});

/** Explicit radius and elevation of the list, applied after it so an explicit value wins. */
export const changeDetailShapeVariants = cva('', {
  variants: {
    radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { 'none': '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  defaultVariants: { radius: 'none', shadow: 'none' },
});

/** One change: 1px divider above every row but the first (border.subtle, or the tone border slot). */
export const changeDetailItemVariants = cva('grid grid-cols-[auto_1fr] gap-4 border-t border-border-subtle first:border-t-0', {
  variants: {
    tone: { neutral: '', accent: 'border-border', success: 'border-success-edge', warning: 'border-warning-edge', danger: 'border-danger-edge', info: 'border-info-edge', agent: 'border-border' },
    size: { xs: 'py-4', sm: 'py-6', md: 'py-8', lg: 'py-10' },
  },
  defaultVariants: { tone: 'neutral', size: 'md' },
});

/** Change tag: soft status tint by kind (mod info, add success, del danger); variant changes its emphasis, never its tone.
 *  A 32px (space-8) minimum width, not a fixed one: MOD, ADD and DEL centre in the same column so every path starts on one
 *  line, and a longer label can still grow. */
export const changeDetailKindVariants = cva('mr-4 inline-grid min-w-32 place-items-center self-start rounded-xs px-6 text-caption font-semibold', {
  variants: {
    kind: {
      mod: 'bg-info-wash text-info-text',
      add: 'bg-success-wash text-success-text',
      del: 'bg-danger-wash text-danger-text',
    },
    variant: { soft: '', solid: '', outline: '', ghost: '' },
    size: { xs: 'h-16', sm: 'h-16', md: 'h-control-compact-xs', lg: 'h-control-compact-sm' },
  },
  compoundVariants: [
    { kind: 'mod', variant: 'solid', class: 'bg-info-solid text-info-on' },
    { kind: 'mod', variant: 'outline', class: 'bg-transparent text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
    { kind: 'mod', variant: 'ghost', class: 'bg-transparent text-info-text' },
    { kind: 'add', variant: 'solid', class: 'bg-success-solid text-success-on' },
    { kind: 'add', variant: 'outline', class: 'bg-transparent text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { kind: 'add', variant: 'ghost', class: 'bg-transparent text-success-text' },
    { kind: 'del', variant: 'solid', class: 'bg-danger-solid text-danger-on' },
    { kind: 'del', variant: 'outline', class: 'bg-transparent text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { kind: 'del', variant: 'ghost', class: 'bg-transparent text-danger-text' },
  ],
  defaultVariants: { kind: 'mod', variant: 'soft', size: 'md' },
});
export type ChangeDetailKindProps = VariantProps<typeof changeDetailKindVariants>;

/** Machine values are mono; size steps the mono role (xs mono-micro, sm mono-sm, md mono-md, lg mono-lg). */
export const changeDetailPathVariants = cva('font-normal text-text', {
  variants: { size: { xs: 'font-mono text-code-sm', sm: 'font-mono text-code-sm', md: 'font-mono text-code-sm', lg: 'font-mono text-title-lg' } },
  defaultVariants: { size: 'md' },
});
export const changeDetailValuesVariants = cva('col-start-2 flex flex-wrap items-center gap-6 font-normal', {
  variants: { size: { xs: 'font-mono text-code-sm', sm: 'font-mono text-code-sm', md: 'font-mono text-code-sm', lg: 'font-mono text-title-lg' } },
  defaultVariants: { size: 'md' },
});
export const changeDetailFromVariants = cva('inline-flex items-center gap-4 rounded-xs bg-danger-wash px-6 py-px text-danger-text');
export const changeDetailToVariants = cva('inline-flex items-center gap-4 rounded-xs bg-success-wash px-6 py-px text-success-text no-underline');
export const changeDetailArrowVariants = cva('inline-flex size-icon-sm shrink-0 text-text-tertiary [&_svg]:size-full', {
  variants: { tone: { neutral: '', accent: 'text-text', success: 'text-success', warning: 'text-warning', danger: 'text-danger', info: 'text-info', agent: 'text-text-tertiary' } },
  defaultVariants: { tone: 'neutral' },
});
export const changeDetailSwatchVariants = cva('size-10 shrink-0 rounded-xs bg-(--swatch) shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)]');
