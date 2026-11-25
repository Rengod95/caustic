import { cva, type VariantProps } from 'class-variance-authority';
import type { BlockRadius2, Tone2 } from '../../lib/common-props.ts';

// One turn (FOUNDATION 2.0, D8). Common props style the bubble (user) or the prose panel (agent).
// Unset keeps today's look: the user bubble is variant soft, the agent prose is variant ghost (no panel).
//   user   solid    = ink (neutral: surface-inverse with text-inverse) or the tone's solid fill with its on text
//          subtle   = the soft face with a 1px inside edge (neutral: border)
//          soft     = a grey face (fill-pressed) with text, or the tone's wash with its text
//          outline  = no face, a 1px edge (neutral: border; tone: its edge) with text
//          ghost    = bare text (a tone colours it)
//   agent  ghost    = no panel (default), text only; a tone colours the text
//          soft     = surface-muted panel (neutral) or the tone's wash with its text
//          subtle   = the soft panel with a 1px inside edge
//          solid    = a raised panel with a hairline (neutral) or the tone's wash with an edge; the prose stays text ink,
//                     because the meta row below is tertiary text and would not hold on a solid fill
//          outline  = no panel, a 1px edge
// radius is a block radius (no full). Where the bubble takes md, the user bubble keeps the 8px sender corner; any other
// explicit value is uniform. The bubble and the panel have no elevation (not floating). Motion: animate-rise on mount.
// The status tones are literal class names so Tailwind sees them.
export const messageVariants = cva('animate-rise', {
  variants: {
    author: {
      user: 'max-w-[88%] self-end justify-self-end',
      agent: 'grid gap-12',
    },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
    radius: {
      none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl',
    },
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    // The user bubble steps its inset and type with size (md = 8 / 12, ui-relaxed).
    { author: 'user', size: 'xs', className: 'px-8 py-4 text-small font-medium' },
    { author: 'user', size: 'sm', className: 'px-10 py-6 text-body' },
    { author: 'user', size: 'md', className: 'px-12 py-8 text-body' },
    { author: 'user', size: 'lg', className: 'px-14 py-10 text-body font-medium' },
    // md keeps the sender corner of the user bubble (small bottom-end corner).
    { author: 'user', radius: 'md', className: 'rounded-br-sm' },
    // The user bubble, by emphasis.
    { author: 'user', variant: 'solid', tone: 'neutral', className: 'bg-surface-inverse text-text-inverse' },
    { author: 'user', variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on' },
    { author: 'user', variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on' },
    { author: 'user', variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on' },
    { author: 'user', variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on' },
    { author: 'user', variant: 'subtle', tone: 'neutral', className: 'bg-fill-pressed text-text inset-ring inset-ring-border' },
    { author: 'user', variant: 'subtle', tone: 'success', className: 'bg-success-wash text-success-text inset-ring inset-ring-success-edge' },
    { author: 'user', variant: 'subtle', tone: 'warning', className: 'bg-warning-wash text-warning-text inset-ring inset-ring-warning-edge' },
    { author: 'user', variant: 'subtle', tone: 'danger', className: 'bg-danger-wash text-danger-text inset-ring inset-ring-danger-edge' },
    { author: 'user', variant: 'subtle', tone: 'info', className: 'bg-info-wash text-info-text inset-ring inset-ring-info-edge' },
    { author: 'user', variant: 'soft', tone: 'neutral', className: 'bg-fill-pressed text-text' },
    { author: 'user', variant: 'soft', tone: 'success', className: 'bg-success-wash text-success-text' },
    { author: 'user', variant: 'soft', tone: 'warning', className: 'bg-warning-wash text-warning-text' },
    { author: 'user', variant: 'soft', tone: 'danger', className: 'bg-danger-wash text-danger-text' },
    { author: 'user', variant: 'soft', tone: 'info', className: 'bg-info-wash text-info-text' },
    { author: 'user', variant: 'outline', tone: 'neutral', className: 'bg-transparent text-text inset-ring inset-ring-border' },
    { author: 'user', variant: 'outline', tone: 'success', className: 'bg-transparent text-success-text inset-ring inset-ring-success-edge' },
    { author: 'user', variant: 'outline', tone: 'warning', className: 'bg-transparent text-warning-text inset-ring inset-ring-warning-edge' },
    { author: 'user', variant: 'outline', tone: 'danger', className: 'bg-transparent text-danger-text inset-ring inset-ring-danger-edge' },
    { author: 'user', variant: 'outline', tone: 'info', className: 'bg-transparent text-info-text inset-ring inset-ring-info-edge' },
    { author: 'user', variant: 'ghost', tone: 'neutral', className: 'bg-transparent px-0 text-text' },
    { author: 'user', variant: 'ghost', tone: 'success', className: 'bg-transparent px-0 text-success-text' },
    { author: 'user', variant: 'ghost', tone: 'warning', className: 'bg-transparent px-0 text-warning-text' },
    { author: 'user', variant: 'ghost', tone: 'danger', className: 'bg-transparent px-0 text-danger-text' },
    { author: 'user', variant: 'ghost', tone: 'info', className: 'bg-transparent px-0 text-info-text' },
    // The agent prose panel. Every panel but ghost takes the panel inset.
    { author: 'agent', variant: ['solid', 'subtle', 'soft', 'outline'], className: 'px-12 py-8' },
    { author: 'agent', variant: 'solid', tone: 'neutral', className: 'bg-surface-raised text-text inset-ring inset-ring-border' },
    { author: 'agent', variant: 'solid', tone: 'success', className: 'bg-success-wash text-text inset-ring inset-ring-success-edge' },
    { author: 'agent', variant: 'solid', tone: 'warning', className: 'bg-warning-wash text-text inset-ring inset-ring-warning-edge' },
    { author: 'agent', variant: 'solid', tone: 'danger', className: 'bg-danger-wash text-text inset-ring inset-ring-danger-edge' },
    { author: 'agent', variant: 'solid', tone: 'info', className: 'bg-info-wash text-text inset-ring inset-ring-info-edge' },
    { author: 'agent', variant: 'subtle', tone: 'neutral', className: 'bg-surface-muted text-text inset-ring inset-ring-border' },
    { author: 'agent', variant: 'subtle', tone: 'success', className: 'bg-success-wash text-success-text inset-ring inset-ring-success-edge' },
    { author: 'agent', variant: 'subtle', tone: 'warning', className: 'bg-warning-wash text-warning-text inset-ring inset-ring-warning-edge' },
    { author: 'agent', variant: 'subtle', tone: 'danger', className: 'bg-danger-wash text-danger-text inset-ring inset-ring-danger-edge' },
    { author: 'agent', variant: 'subtle', tone: 'info', className: 'bg-info-wash text-info-text inset-ring inset-ring-info-edge' },
    { author: 'agent', variant: 'soft', tone: 'neutral', className: 'bg-surface-muted text-text' },
    { author: 'agent', variant: 'soft', tone: 'success', className: 'bg-success-wash text-success-text' },
    { author: 'agent', variant: 'soft', tone: 'warning', className: 'bg-warning-wash text-warning-text' },
    { author: 'agent', variant: 'soft', tone: 'danger', className: 'bg-danger-wash text-danger-text' },
    { author: 'agent', variant: 'soft', tone: 'info', className: 'bg-info-wash text-info-text' },
    { author: 'agent', variant: 'outline', tone: 'neutral', className: 'text-text inset-ring inset-ring-border' },
    { author: 'agent', variant: 'outline', tone: 'success', className: 'text-success-text inset-ring inset-ring-success-edge' },
    { author: 'agent', variant: 'outline', tone: 'warning', className: 'text-warning-text inset-ring inset-ring-warning-edge' },
    { author: 'agent', variant: 'outline', tone: 'danger', className: 'text-danger-text inset-ring inset-ring-danger-edge' },
    { author: 'agent', variant: 'outline', tone: 'info', className: 'text-info-text inset-ring inset-ring-info-edge' },
    { author: 'agent', variant: 'ghost', tone: 'success', className: 'text-success-text' },
    { author: 'agent', variant: 'ghost', tone: 'warning', className: 'text-warning-text' },
    { author: 'agent', variant: 'ghost', tone: 'danger', className: 'text-danger-text' },
    { author: 'agent', variant: 'ghost', tone: 'info', className: 'text-info-text' },
  ],
  defaultVariants: { author: 'agent', tone: 'neutral', variant: 'ghost', radius: 'md', size: 'md' },
});

export type MessageVariantProps = VariantProps<typeof messageVariants>;

/** The agent prose: sans text in the root ink (inherits, so a solid panel keeps its own text colour); size steps the type. */
export const messageBodyVariants = cva('[&_p]:mb-8', {
  variants: {
    size: { xs: 'text-prose', sm: 'text-prose', md: 'text-prose', lg: 'text-title' },
    // The writing cursor: a still bar after the last paragraph, in the text colour, never blinking (P8) and gone when the turn is done.
    streaming: { true: '[&>p:last-of-type]:after:ml-2 [&>p:last-of-type]:after:inline-block [&>p:last-of-type]:after:h-16 [&>p:last-of-type]:after:w-2 [&>p:last-of-type]:after:translate-y-2 [&>p:last-of-type]:after:rounded-full [&>p:last-of-type]:after:bg-current [&>p:last-of-type]:after:content-[""]', false: '' },
  },
  defaultVariants: { size: 'md', streaming: false },
});

/** The DotOrb box in the meta row: 12 px wide, one text line high, so the orb sits on the first line (D8 6). */
export const messageOrbVariants = cva('inline-flex h-lh w-12 flex-none items-center justify-center');

/**
 * The copy and retry cluster at the end of the meta row (owner 2026-10-28, B): hidden until the message is hovered or holds
 * focus, so a long transcript is not repeated actions under every agent turn; the mark and the summary stay. Always shown on
 * devices without hover. Hidden by opacity, so the buttons stay in the tab order and focusing one reveals the cluster.
 */
export const messageActionsVariants = cva(
  'ml-auto flex h-lh items-center gap-8 opacity-0 transition-control group-hover/message:opacity-100 group-focus-within/message:opacity-100 [@media(hover:none)]:opacity-100',
);

// ───────────────────────── 1.0 values still accepted (deprecated, removed in phase 5)
// The spec lists only 2.0 values. These mappers run before the cva call, so the cva only sees 2.0 keys.

/** @deprecated 1.0 value, removed in phase 5. accent and agent have no 2.0 name: they read as neutral. */
export type LegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 value, removed in phase 5. 1.0 radius names without a 2.0 block radius, mapped to the nearest one (full → xl). */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';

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
