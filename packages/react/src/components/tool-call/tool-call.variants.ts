import { cva, type VariantProps } from 'class-variance-authority';

// variant is the card at rest: outline = surface.base with a border.subtle hairline (the specimen); solid = surface.raised,
// no hairline; soft = neutral.well, no hairline; ghost = no fill, no hairline. status draws over it: running = the agent
// rim with elevation 1, failed = the danger.border edge. Header and body share the card's one background (owner 2026-10-28:
// no separator, no second fill).
export const toolCallVariants = cva('relative overflow-hidden rounded-md text-text-primary transition-control', {
  variants: {
    variant: {
      outline: 'bg-surface-base [--card-edge:var(--cs-color-border-subtle)]',
      solid: 'bg-surface-raised [--card-edge:transparent]',
      soft: 'bg-neutral-well [--card-edge:transparent]',
      ghost: 'bg-transparent [--card-edge:transparent]',
    },
    status: {
      running: 'agent-rim overflow-visible shadow-1',
      done: 'shadow-[inset_0_0_0_1px_var(--card-edge)]',
      failed: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-border)]',
    },
    // The default key keeps the component's own corner and shadow (''); every other key sets that token (the radiusClass / shadowClass names of common-props.ts, written out so Tailwind, which scans ./components only, generates them).
    radius: { none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: '', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  defaultVariants: { variant: 'outline', status: 'done', radius: 'xl', shadow: 'none' },
});

/** bare: the card drops out (no fill, hairline, danger edge, rim or elevation, no corner clip); placed last it wins over variant and status. */
export const toolCallBareClass = 'overflow-visible rounded-none bg-transparent shadow-none after:hidden';

/** The header row; size steps its height and type (40px ui-dense at md, the specimen). */
export const toolHeader = cva('flex min-w-0 items-center gap-8 px-10', {
  variants: { size: { xs: 'h-28 text-caption', sm: 'h-32 text-small font-medium', md: 'h-40 text-body', lg: 'h-48 text-body' } },
  defaultVariants: { size: 'md' },
});

/** A collapsible header is a bare button across the card: full width, start-aligned, focus inside the card's clip. */
export const toolHeaderToggle = cva('w-full cursor-pointer rounded-[inherit] text-start outline-none focus-visible:shadow-focus');
/** The fold chevron at the header's end; it turns away when the result is folded. */
export const toolChevron = cva('size-icon-sm shrink-0 text-text-tertiary transition-control', {
  variants: { open: { true: '', false: '-rotate-90' } },
  defaultVariants: { open: true },
});

/** The bare tool icon (no tile: owner 2026-10-28); tone colours the glyph (text.secondary when neutral). */
export const toolIcon = cva('inline-grid size-icon-sm shrink-0 place-items-center [&_svg]:size-icon-sm', {
  variants: {
    tone: {
      neutral: 'text-text-secondary',
      accent: 'text-accent-text',
      success: 'text-success-text',
      warning: 'text-warning-text',
      danger: 'text-danger-text',
      info: 'text-info-text',
      agent: 'text-agent-text',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

/** The status pill: neutral.track, full radius; failed = danger text on danger.tint. The running label shimmers on its inner span
 *  (the shimmer clips its own background to the text, so it cannot share the pill's fill). Sized like Chip md: a fixed 24px box (h-control-sm) with one 5px inset on all four sides around a 14px content row
 *  (the 14px glyph, and the text at leading-none), so it is as roomy at the sides as above and below. Without the fixed box the pill took
 *  its height from the 18px text line, leaving 2px above a 14px glyph against 6px at the sides. Glyph to text 5px. */
export const toolStatus = cva('ml-auto flex h-control-sm shrink-0 items-center gap-6 whitespace-nowrap rounded-full px-6 text-caption leading-none [&_svg]:size-icon-sm', {
  variants: { status: { running: 'bg-neutral-track', done: 'bg-neutral-track text-text-tertiary', failed: 'bg-danger-tint text-danger-text' } },
  defaultVariants: { status: 'done' },
});

/** The running activity label inside the pill: the agent shimmer (flags.agent status=running). */
export const toolActivity = cva('', {
  variants: { status: { running: 'shimmer', done: '', failed: '' } },
  defaultVariants: { status: 'running' },
});

/** The result under the header: no separator and no fill of its own, so it reads on the card's background. */
export const toolBody = cva('grid gap-2 px-10 pt-0 pb-10', {
  variants: { status: { running: '', done: '', failed: 'text-small font-medium text-text-primary' } },
  defaultVariants: { status: 'done' },
});
export type ToolCallVariantProps = VariantProps<typeof toolCallVariants>;
