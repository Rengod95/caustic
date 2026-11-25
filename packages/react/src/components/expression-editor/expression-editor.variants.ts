import { cva } from 'class-variance-authority';

// Common props (lib/common-props.ts): radius, shadow and size on the root (size steps the stack gap; the fields keep
// their own control size); tone and variant on the raw-expression disclosure trigger, the part's one button.
export const expressionEditorVariants = cva('grid min-w-0 gap-12 font-ui', {
  variants: {
    radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
    size: { xs: 'gap-8', sm: 'gap-10', md: '', lg: 'gap-16' },
  },
  defaultVariants: { radius: 'none', shadow: 'none', size: 'md' },
});

export const expressionEditorHintVariants = cva('text-caption text-text-tertiary');

/**
 * One reference: a neutral.well block (12px padding, lg radius) so several references read apart (owner 2026-10-27, A);
 * no hairline. Inside, the field labels are the small secondary step and the select values primary (typography
 * hierarchy, owner memo): label < value.
 */
export const expressionEditorBindingVariants = cva('grid min-w-0 animate-rise gap-8 rounded-md bg-bg-sunken p-12');

/** The path is a neutral Badge (owner 2026-10-27, B + memo: a tag, as a badge): sm radius, mono, left-aligned. */
export const expressionEditorPathVariants = cva('justify-self-start font-mono');

// ghost (default) is today's quiet trigger: secondary text, neutral hover. The other variants follow the button emphasis.
export const expressionEditorToggleVariants = cva([
  'inline-flex h-control-md w-fit cursor-pointer items-center gap-4 rounded-sm px-8 text-left font-ui text-small font-medium text-text-secondary outline-none',
  'transition-control focus-visible:shadow-focus',
  'disabled:pointer-events-none disabled:text-text-disabled',
], {
  variants: {
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    // The neutral hover lives on the quiet variants only, so a solid trigger never hovers out of its emphasis.
    variant: { solid: '', soft: '', outline: 'hover:bg-fill-hover hover:text-text', ghost: 'hover:bg-fill-hover hover:text-text' },
  },
  compoundVariants: [
    { variant: 'solid', tone: 'neutral', className: 'bg-surface-inverse text-text-inverse hover:bg-surface-inverse hover:text-text-inverse disabled:bg-surface-muted' },
    { variant: 'solid', tone: 'accent', className: 'bg-surface-inverse text-text-inverse hover:bg-surface-inverse hover:text-text-inverse disabled:bg-surface-muted' },
    { variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on hover:bg-success-solid hover:text-success-on disabled:bg-surface-muted' },
    { variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on hover:bg-warning-solid hover:text-warning-on disabled:bg-surface-muted' },
    { variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on hover:bg-danger-solid hover:text-danger-on disabled:bg-surface-muted' },
    { variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on hover:bg-info-solid hover:text-info-on disabled:bg-surface-muted' },
    { variant: 'solid', tone: 'agent', className: 'bg-surface-inverse text-text-inverse hover:bg-surface-inverse hover:text-text-inverse disabled:bg-surface-muted' },
    { variant: 'soft', tone: 'neutral', className: 'bg-fill-pressed text-text hover:bg-fill-hover disabled:bg-surface-muted' },
    { variant: 'soft', tone: 'accent', className: 'bg-surface-muted text-text hover:bg-surface-muted hover:text-text disabled:bg-surface-muted' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash text-success-text hover:bg-success-wash hover:text-success-text disabled:bg-surface-muted' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash text-warning-text hover:bg-warning-wash hover:text-warning-text disabled:bg-surface-muted' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash text-danger-text hover:bg-danger-wash hover:text-danger-text disabled:bg-surface-muted' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash text-info-text hover:bg-info-wash hover:text-info-text disabled:bg-surface-muted' },
    { variant: 'soft', tone: 'agent', className: 'bg-surface-muted text-text-secondary hover:bg-surface-muted hover:text-text-secondary disabled:bg-surface-muted' },
    { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]' },
    { variant: 'outline', tone: 'accent', className: 'text-text shadow-[inset_0_0_0_1px_var(--cs-color-border)] hover:bg-surface-muted hover:text-text disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]' },
    { variant: 'outline', tone: 'success', className: 'text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] hover:bg-success-wash hover:text-success-text disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]' },
    { variant: 'outline', tone: 'warning', className: 'text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] hover:bg-warning-wash hover:text-warning-text disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]' },
    { variant: 'outline', tone: 'danger', className: 'text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] hover:bg-danger-wash hover:text-danger-text disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]' },
    { variant: 'outline', tone: 'info', className: 'text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] hover:bg-info-wash hover:text-info-text disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]' },
    { variant: 'outline', tone: 'agent', className: 'text-text-secondary shadow-[inset_0_0_0_1px_var(--cs-color-border)] hover:bg-surface-muted hover:text-text-secondary disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]' },
    { variant: 'ghost', tone: 'accent', className: 'text-text hover:bg-surface-muted hover:text-text' },
    { variant: 'ghost', tone: 'success', className: 'text-success-text hover:bg-success-wash hover:text-success-text' },
    { variant: 'ghost', tone: 'warning', className: 'text-warning-text hover:bg-warning-wash hover:text-warning-text' },
    { variant: 'ghost', tone: 'danger', className: 'text-danger-text hover:bg-danger-wash hover:text-danger-text' },
    { variant: 'ghost', tone: 'info', className: 'text-info-text hover:bg-info-wash hover:text-info-text' },
    { variant: 'ghost', tone: 'agent', className: 'text-text-secondary hover:bg-surface-muted hover:text-text-secondary' },
  ],
  defaultVariants: { tone: 'neutral', variant: 'ghost' },
});

export const expressionEditorChevronVariants = cva('size-icon-sm shrink-0 transition-[rotate] duration-base ease-out', {
  variants: { open: { true: 'rotate-90', false: '' } },
  defaultVariants: { open: false },
});

export const expressionEditorErrorVariants = cva('inline-flex animate-rise items-center gap-6 text-caption text-danger-text');

/** The raw panel's inner box: the 6px lead above the textarea (inside the reveal clip, so it opens with the panel). */
export const expressionEditorPanelVariants = cva('mt-6 grid gap-6');
