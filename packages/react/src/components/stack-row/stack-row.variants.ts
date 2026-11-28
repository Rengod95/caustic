import { cva, type VariantProps } from 'class-variance-authority';

// Common props (owner 2026-10-26). variant is the row emphasis: ghost = no fill until hover (today); soft = the tone soft
// row; outline = a 1px tone border edge; solid = a raised control row with the control edge. tone colours the soft /
// outline row. radius / shadow shape the row (null when unset keeps md and flat). size steps the row height (field-
// compact sm / md / lg; control-lg at xs) and the label type (md = 36px / ui-sm, today).
export const stackRowVariants = cva(
  'animate-rise transition-control group/stack-row grid grid-cols-[auto_1fr_auto_auto] items-center gap-6 rounded-sm pl-4 pr-2 font-ui',
  {
    variants: {
      tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
      variant: {
        solid: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-border)] hover:bg-surface-raised',
        soft: '',
        outline: 'hover:bg-fill-hover',
        ghost: 'hover:bg-fill-hover',
      },
      radius: {
        none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md',
        xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full',
      },
      shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
      size: { xs: 'h-control-lg', sm: 'h-field-compact-sm', md: 'h-field-compact-md', lg: 'h-field-compact-lg' },
      // A row that acts as one target (it has an onClick, and is not disabled or reserved) presses like a control.
      pressable: { true: 'press', false: '' },
    },
    compoundVariants: [
      { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted hover:bg-surface-muted' },
      { variant: 'soft', tone: 'accent', className: 'bg-surface-muted hover:bg-surface-muted' },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash hover:bg-success-wash' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash hover:bg-warning-wash' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash hover:bg-danger-wash' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash hover:bg-info-wash' },
      { variant: 'soft', tone: 'agent', className: 'bg-surface-muted hover:bg-surface-muted' },
      { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { variant: 'outline', tone: 'accent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
      { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
      { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
      { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
      { variant: 'outline', tone: 'agent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'ghost', radius: 'md', shadow: 'none', size: 'md' },
  },
);

// A hidden layer (data-state=hidden) takes the disabled colour (PROPOSAL A9): name, detail, meta and icon use
// disabled-text and the meta no longer brightens. The swatch is user paint (content), so it only steps back to 64 %.
export const stackRowLeadVariants = cva('inline-flex shrink-0 transition-control', {
  variants: {
    lead: {
      swatch: 'group-data-[state=hidden]/stack-row:opacity-64',
      icon: 'size-control-xs place-items-center rounded-xs bg-fill-pressed text-text-secondary [&_svg]:size-icon-sm group-data-[state=hidden]/stack-row:text-text-disabled',
    },
  },
  defaultVariants: { lead: 'swatch' },
});

export const stackRowLabelVariants = cva('transition-control flex min-w-0 items-baseline gap-6 overflow-hidden whitespace-nowrap font-normal text-text group-data-[state=hidden]/stack-row:text-text-disabled', {
  variants: { size: { xs: 'text-caption', sm: 'text-small font-medium', md: 'text-small font-medium', lg: 'text-body font-medium' } },
  defaultVariants: { size: 'md' },
});

export const stackRowTitleVariants = cva('truncate font-normal text-text group-data-[state=hidden]/stack-row:text-text-disabled', {
  variants: {
    size: { xs: 'text-caption', sm: 'text-small font-medium', md: 'text-small font-medium', lg: 'text-body font-medium' },
  },
  defaultVariants: { size: 'md' },
});

// Tabular figures so values like "24 px" do not shift from row to row (owner 2026-10-28, C).
export const stackRowMetaVariants = cva('shrink-0 text-caption tabular-nums text-text-tertiary group-data-[state=hidden]/stack-row:text-text-disabled');

/**
 * The field column: the field is one step smaller than the row and sits in the middle of it (owner 2026-11-28: the field
 * must be clearly smaller than the row). Row 32 (xs, sm) takes a 24 field, row 36 (md) a 28 field, row 40 (lg) a 32 field.
 * It applies to every Input and NumberField in the column; pass them the field size whose type matches (xs, xs, xs, sm).
 */
export const stackRowControlVariants = cva('inline-flex items-center', {
  variants: {
    size: {
      xs: '[&_[data-slot=input]]:h-control-sm [&_[data-slot=number-field]]:h-control-sm',
      sm: '[&_[data-slot=input]]:h-control-sm [&_[data-slot=number-field]]:h-control-sm',
      md: '[&_[data-slot=input]]:h-control-md [&_[data-slot=number-field]]:h-control-md',
      lg: '[&_[data-slot=input]]:h-control-lg [&_[data-slot=number-field]]:h-control-lg',
    },
  },
  defaultVariants: { size: 'md' },
});

// A hidden layer pins the actions (pinned: always visible), so it can be shown again. A touch screen has no hover, so on a
// coarse pointer the actions are always shown (owner 2026-10-28, B).
export const stackRowActionsVariants = cva('flex transition-control', {
  variants: {
    actions: {
      hover: 'opacity-0 group-hover/stack-row:opacity-100 group-focus-within/stack-row:opacity-100 pointer-coarse:opacity-100',
      always: 'opacity-100',
    },
    // cn() in the component resolves the opacity conflict with the hover mode (last wins).
    pinned: { true: 'opacity-100', false: '' },
  },
  defaultVariants: { actions: 'hover', pinned: false },
});

export type StackRowVariantProps = VariantProps<typeof stackRowVariants>;
