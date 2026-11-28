import { cva, type VariantProps } from 'class-variance-authority';
import { blockRadiusClass, shadowFlatClass, type BlockRadius } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// Common props (owner 2026-10-26). variant is the row emphasis: ghost = no fill until hover (today); soft = the muted
// row; outline = a 1px border edge; solid = a raised control row with the control edge. radius / shadow shape the row
// (null when unset keeps the base sm corner and no shadow). size steps the row height (field-compact sm / md / lg; control-lg at xs) and the
// label type (md = 36px / ui-sm, today).
export const stackRowVariants: (props?: ({ variant?: "outline" | "soft" | "solid" | "ghost" | null | undefined; radius?: BlockRadius | null | undefined; shadow?: "md" | "none" | "sm" | "lg" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined; pressable?: boolean | null | undefined } & ClassProp) | undefined) => string = cva(
  'animate-rise transition-control group/stack-row grid grid-cols-[auto_1fr_auto_auto] items-center gap-6 rounded-sm pl-4 pr-2 font-ui',
  {
    variants: {
      variant: {
        solid: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-border)] hover:bg-surface-raised',
        soft: 'bg-surface-muted hover:bg-surface-muted',
        outline: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] hover:bg-fill-hover',
        ghost: 'hover:bg-fill-hover',
      },
      radius: blockRadiusClass,
      shadow: shadowFlatClass,
      size: { xs: 'h-control-lg', sm: 'h-field-compact-sm', md: 'h-field-compact-md', lg: 'h-field-compact-lg' },
      // A row that acts as one target (it has an onClick, and is not disabled or readOnly) presses like a control.
      pressable: { true: 'press', false: '' },
    },
    defaultVariants: { variant: 'ghost', radius: 'sm', shadow: 'none', size: 'md' },
  },
);

// A hidden layer (data-state=hidden) takes the disabled colour (PROPOSAL A9): name, detail, meta and icon use
// disabled-text and the meta no longer brightens. The swatch is user paint (content), so it only steps back to 64 %.
export const stackRowLeadVariants: (props?: ({ lead?: "icon" | "swatch" | null | undefined } & ClassProp) | undefined) => string = cva('inline-flex shrink-0 transition-control', {
  variants: {
    lead: {
      swatch: 'group-data-[state=hidden]/stack-row:opacity-64',
      icon: 'size-control-xs place-items-center rounded-xs bg-fill-pressed text-text-secondary [&_svg]:size-icon-sm group-data-[state=hidden]/stack-row:text-text-disabled',
    },
  },
  defaultVariants: { lead: 'swatch' },
});

export const stackRowLabelVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('transition-control flex min-w-0 items-baseline gap-6 overflow-hidden whitespace-nowrap font-normal text-text group-data-[state=hidden]/stack-row:text-text-disabled', {
  variants: { size: { xs: 'text-caption', sm: 'text-small font-medium', md: 'text-small font-medium', lg: 'text-body font-medium' } },
  defaultVariants: { size: 'md' },
});

export const stackRowTitleVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('truncate font-normal text-text group-data-[state=hidden]/stack-row:text-text-disabled', {
  variants: {
    size: { xs: 'text-caption', sm: 'text-small font-medium', md: 'text-small font-medium', lg: 'text-body font-medium' },
  },
  defaultVariants: { size: 'md' },
});

// Tabular figures so values like "24 px" do not shift from row to row (owner 2026-10-28, C).
export const stackRowMetaVariants: (props?: ClassProp | undefined) => string = cva('shrink-0 text-caption tabular-nums text-text-tertiary group-data-[state=hidden]/stack-row:text-text-disabled');

/**
 * The field column: the field is one step smaller than the row and sits in the middle of it (owner 2026-11-28: the field
 * must be clearly smaller than the row). Row 32 (xs, sm) takes a 24 field, row 36 (md) a 28 field, row 40 (lg) a 32 field.
 * It applies to every Input and NumberField in the column; pass them the field size whose type matches (xs, xs, xs, sm).
 */
export const stackRowControlVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('inline-flex items-center', {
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
export const stackRowActionsVariants: (props?: ({ actions?: "hover" | "always" | null | undefined; pinned?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('flex transition-control', {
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
