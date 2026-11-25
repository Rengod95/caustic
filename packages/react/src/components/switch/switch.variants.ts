import { cva, type VariantProps } from 'class-variance-authority';

// tone sets the --tone-* slots the on state reads. neutral is ink (the default); the status tones colour the on state only.
// variant picks how the on track carries it:
//   solid   on track tone solid, thumb tone on (default)
//   subtle  on track tone wash with a 1px tone edge (neutral: border), thumb tone solid
//   soft    on track tone wash, thumb tone solid
//   outline track transparent with a border-strong edge; on: tone edge, thumb tone solid
//   ghost   track transparent, no edge; on: thumb tone solid
export const switchVariants = cva(
  [
    'group relative inline-flex shrink-0 items-center rounded-full bg-text-disabled p-2 transition-control',
    'outline-none focus-visible:shadow-focus',
    // Disabled is a colour, not opacity: the track drops to surface-muted on and off; the thumb position still says which.
    'disabled:pointer-events-none disabled:bg-surface-muted disabled:data-[state=checked]:bg-surface-muted',
  ],
  {
    variants: {
      tone: {
        neutral: '[--tone-solid:var(--cs-color-surface-inverse)] [--tone-on:var(--cs-color-text-inverse)] [--tone-soft:var(--cs-color-surface-muted)] [--tone-edge:var(--cs-color-border-strong)]',
        success: '[--tone-solid:var(--cs-color-success-solid)] [--tone-on:var(--cs-color-success-on)] [--tone-soft:var(--cs-color-success-wash)] [--tone-edge:var(--cs-color-success-edge)]',
        warning: '[--tone-solid:var(--cs-color-warning-solid)] [--tone-on:var(--cs-color-warning-on)] [--tone-soft:var(--cs-color-warning-wash)] [--tone-edge:var(--cs-color-warning-edge)]',
        danger: '[--tone-solid:var(--cs-color-danger-solid)] [--tone-on:var(--cs-color-danger-on)] [--tone-soft:var(--cs-color-danger-wash)] [--tone-edge:var(--cs-color-danger-edge)]',
        info: '[--tone-solid:var(--cs-color-info-solid)] [--tone-on:var(--cs-color-info-on)] [--tone-soft:var(--cs-color-info-wash)] [--tone-edge:var(--cs-color-info-edge)]',
      },
      variant: {
        solid: 'data-[state=checked]:bg-(--tone-solid)',
        subtle: 'data-[state=checked]:bg-(--tone-soft)',
        soft: 'data-[state=checked]:bg-(--tone-soft)',
        outline: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] data-[state=checked]:bg-transparent data-[state=checked]:shadow-[inset_0_0_0_1px_var(--tone-edge)]',
        ghost: 'bg-transparent data-[state=checked]:bg-transparent',
      },
      // Four tracks (owner 2026-11-25): xs 28 × 16, sm 34 × 20, md 40 × 24 (default), lg 48 × 28. Capsule thumb inset 2px.
      size: {
        xs: 'h-switch-xs-h w-switch-xs-w', sm: 'h-switch-sm-h w-switch-sm-w',
        md: 'h-switch-md-h w-switch-md-w', lg: 'h-switch-lg-h w-switch-lg-w',
      },
    },
    // subtle's 1px tone edge sits on the on track, where soft paints its wash. inset-ring, so the elevation shadow still
    // composes. Disabled is a colour: the tone edge drops with the tone.
    compoundVariants: [
      { tone: 'neutral', variant: 'subtle', className: 'data-[state=checked]:inset-ring data-[state=checked]:inset-ring-border disabled:data-[state=checked]:inset-ring-0' },
      { tone: 'success', variant: 'subtle', className: 'data-[state=checked]:inset-ring data-[state=checked]:inset-ring-success-edge disabled:data-[state=checked]:inset-ring-0' },
      { tone: 'warning', variant: 'subtle', className: 'data-[state=checked]:inset-ring data-[state=checked]:inset-ring-warning-edge disabled:data-[state=checked]:inset-ring-0' },
      { tone: 'danger', variant: 'subtle', className: 'data-[state=checked]:inset-ring data-[state=checked]:inset-ring-danger-edge disabled:data-[state=checked]:inset-ring-0' },
      { tone: 'info', variant: 'subtle', className: 'data-[state=checked]:inset-ring data-[state=checked]:inset-ring-info-edge disabled:data-[state=checked]:inset-ring-0' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'solid', size: 'md' },
  },
);

// The iOS 26 thumb is a capsule, wider than tall (owner 2026-10-28): 40 × 24 at md, 28 × 19 at sm, inset 2px. It travels
// 20 / 16px when on, and while held it widens to 48 / 32px toward the centre (a static :active width; the press motion is later).
export const switchThumb = cva(
  [
    // Movement and width on the snappy spring; the thumb colour changes on quick / out (springs only move).
    'block rounded-full bg-control-thumb transition-[translate,width,background-color] duration-[var(--cs-duration-snappy),var(--cs-duration-snappy),var(--cs-duration-quick)] ease-[var(--cs-ease-snappy),var(--cs-ease-snappy),var(--cs-ease-out)]',
    'shadow-md',
  ],
  {
    variants: {
      // On, the thumb takes the colour that sits on the on track: tone on on tone solid (text-inverse on the ink track, so it
      // reads in both themes); tone solid on the subtle, soft, outline and ghost tracks.
      variant: {
        solid: 'group-enabled:data-[state=checked]:bg-(--tone-on)',
        subtle: 'group-enabled:data-[state=checked]:bg-(--tone-solid)',
        soft: 'group-enabled:data-[state=checked]:bg-(--tone-solid)',
        outline: 'group-enabled:data-[state=checked]:bg-(--tone-solid)',
        ghost: 'group-enabled:data-[state=checked]:bg-(--tone-solid)',
      },
      size: {
        xs: 'h-switch-xs-thumb w-switch-xs-thumb-w data-[state=checked]:translate-x-switch-xs-travel group-active:w-switch-xs-press group-active:data-[state=checked]:translate-x-switch-xs-press-travel',
        sm: 'h-switch-sm-thumb w-switch-sm-thumb-w data-[state=checked]:translate-x-switch-sm-travel group-active:w-switch-sm-press group-active:data-[state=checked]:translate-x-switch-sm-press-travel',
        md: 'h-switch-md-thumb w-switch-md-thumb-w data-[state=checked]:translate-x-switch-md-travel group-active:w-switch-md-press group-active:data-[state=checked]:translate-x-switch-md-press-travel',
        lg: 'h-switch-lg-thumb w-switch-lg-thumb-w data-[state=checked]:translate-x-switch-lg-travel group-active:w-switch-lg-press group-active:data-[state=checked]:translate-x-switch-lg-press-travel',
      },
    },
    defaultVariants: { variant: 'solid', size: 'md' },
  },
);
export type SwitchVariantProps = VariantProps<typeof switchVariants>;
