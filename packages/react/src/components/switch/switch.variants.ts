import { cva, type VariantProps } from 'class-variance-authority';
import type { ClassProp } from '../../lib/cva-types.ts';

// tone sets the --tone-* slots the on state reads. neutral is ink (the default); the status tones colour the on state only.
// variant picks how the track carries it:
//   solid   off: text-disabled track; on: tone solid track, thumb white (control-thumb) on every status tone (default)
//   subtle  off: a darker track with a border; on: tone wash track, tone solid thumb
//   outline track transparent with a border-strong edge; on: tone edge, thumb tone solid
export const switchVariants: (props?: ({ tone?: "success" | "warning" | "info" | "danger" | "neutral" | null | undefined; variant?: "outline" | "solid" | "subtle" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'group relative inline-flex shrink-0 items-center rounded-full bg-text-disabled p-2 transition-control',
    'outline-none focus-visible:shadow-focus',
    // Disabled is a colour, not opacity: the track drops to surface-muted on and off; the thumb position still says which.
    'disabled:pointer-events-none disabled:bg-surface-muted disabled:data-[state=checked]:bg-surface-muted',
  ],
  {
    variants: {
      tone: {
        neutral: '[--tone-solid:var(--cs-color-surface-inverse)] [--thumb-on:var(--cs-color-text-inverse)] [--tone-soft:var(--cs-color-surface-muted)] [--tone-edge:var(--cs-color-border-strong)]',
        success: '[--tone-solid:var(--cs-color-success-solid)] [--thumb-on:var(--cs-color-control-thumb)] [--tone-soft:var(--cs-color-success-wash)] [--tone-edge:var(--cs-color-success-edge)]',
        warning: '[--tone-solid:var(--cs-color-warning-solid)] [--thumb-on:var(--cs-color-control-thumb)] [--tone-soft:var(--cs-color-warning-wash)] [--tone-edge:var(--cs-color-warning-edge)]',
        danger: '[--tone-solid:var(--cs-color-danger-solid)] [--thumb-on:var(--cs-color-control-thumb)] [--tone-soft:var(--cs-color-danger-wash)] [--tone-edge:var(--cs-color-danger-edge)]',
        info: '[--tone-solid:var(--cs-color-info-solid)] [--thumb-on:var(--cs-color-control-thumb)] [--tone-soft:var(--cs-color-info-wash)] [--tone-edge:var(--cs-color-info-edge)]',
      },
      variant: {
        solid: 'data-[state=checked]:bg-(--tone-solid)',
        subtle: 'bg-track-off inset-ring inset-ring-border-strong data-[state=checked]:bg-(--tone-soft) data-[state=checked]:inset-ring-0 disabled:inset-ring-0',
        outline: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] data-[state=checked]:bg-transparent data-[state=checked]:shadow-[inset_0_0_0_1px_var(--tone-edge)]',
      },
      // Four tracks: xs 28 × 16, sm 34 × 20, md 40 × 24 (default), lg 48 × 28. Capsule thumb inset 2px.
      size: {
        xs: 'h-switch-xs-h w-switch-xs-w', sm: 'h-switch-sm-h w-switch-sm-w',
        md: 'h-switch-md-h w-switch-md-w', lg: 'h-switch-lg-h w-switch-lg-w',
      },
    },
    defaultVariants: { tone: 'neutral', variant: 'solid', size: 'md' },
  },
);

// The thumb is a capsule, wider than tall: 24 × 20 at md, 20 × 16 at sm, inset 2px. It travels 12px when on at md,
// and while held it widens to 30px toward the centre (a static :active width).
export const switchThumb: (props?: ({ variant?: "outline" | "solid" | "subtle" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    // transition-thumb: movement and width take the snappy spring (no overshoot); the colour keeps the quick ease-out.
    'block rounded-full bg-control-thumb transition-thumb',
    'shadow-md',
  ],
  {
    variants: {
      // On, solid keeps one thumb colour across the status tones (--thumb-on: control-thumb, the same light thumb as off; the
      // ink track inverts it so it reads in both themes); tone solid on the subtle and outline tracks.
      variant: {
        solid: 'group-enabled:data-[state=checked]:bg-(--thumb-on)',
        subtle: 'group-enabled:data-[state=checked]:bg-(--tone-solid)',
        outline: 'group-enabled:data-[state=checked]:bg-(--tone-solid)',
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
