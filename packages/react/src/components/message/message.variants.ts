import { cva, type VariantProps } from 'class-variance-authority';
import { radiusClass, subtleEdgeClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// One turn: a single bubble. There is no author or colour style: who is speaking is the parent's business (alignment, a name row),
// not a style of the bubble. variant is the look: soft (default) = fill-pressed face, no edge; subtle = soft plus
// a 1px inside border edge; outline = the surface with a strong 1px edge; solid = the ink face with inverse text. size steps
// the inset and the type; radius is a block radius (no full). Motion: animate-rise on mount.
export const messageVariants: (props?: ({ variant?: "outline" | "soft" | "solid" | "subtle" | null | undefined; radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined; size?: "md" | "sm" | "lg" | null | undefined } & ClassProp) | undefined) => string = cva('grid animate-rise gap-8', {
  variants: {
    variant: {
      solid: 'bg-surface-inverse text-text-inverse',
      soft: 'bg-fill-pressed text-text',
      subtle: `bg-fill-pressed text-text ${subtleEdgeClass.neutral}`,
      outline: 'bg-transparent text-text shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)]',
    },
    radius: radiusClass,
    size: {
      sm: 'px-10 py-6 text-body',
      md: 'px-12 py-8 text-body',
      lg: 'px-14 py-10 text-prose',
    },
  },
  defaultVariants: { variant: 'soft', radius: 'md', size: 'md' },
});

export type MessageVariantProps = VariantProps<typeof messageVariants>;

/** The message body: paragraphs and inline code, 8px apart. The writing cursor is a still bar after the last paragraph, in
 *  the text colour, never blinking and gone when the turn is done. */
export const messageBodyVariants: (props?: ({ streaming?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('grid gap-8', {
  variants: {
    streaming: { true: '[&>p:last-of-type]:after:ml-2 [&>p:last-of-type]:after:inline-block [&>p:last-of-type]:after:h-16 [&>p:last-of-type]:after:w-2 [&>p:last-of-type]:after:translate-y-2 [&>p:last-of-type]:after:rounded-full [&>p:last-of-type]:after:bg-current [&>p:last-of-type]:after:content-[""]', false: '' },
  },
  defaultVariants: { streaming: false },
});

/** The DotOrb box in the meta row: 12 px wide, one text line high, so the orb sits on the first line. */
export const messageOrbVariants: (props?: ClassProp | undefined) => string = cva('inline-flex h-lh w-12 flex-none items-center justify-center');

/**
 * The copy and retry cluster at the end of the meta row: hidden until the message is hovered or holds
 * focus, so a long transcript is not repeated actions under every agent turn; the mark and the summary stay. Always shown on
 * devices without hover. Hidden by opacity, so the buttons stay in the tab order and focusing one reveals the cluster.
 */
export const messageActionsVariants: (props?: ClassProp | undefined) => string = cva(
  'ml-auto flex h-lh items-center gap-8 opacity-0 transition-control group-hover/message:opacity-100 group-focus-within/message:opacity-100 [@media(hover:none)]:opacity-100',
);
