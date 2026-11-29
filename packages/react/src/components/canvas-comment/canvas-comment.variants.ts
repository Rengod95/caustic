import { cva } from 'class-variance-authority';
import type { VariantFn } from '../../lib/cva-types.ts';
import type { Shadow } from '../../lib/common-props.ts';

type CanvasCommentVariantAxes = { placed?: boolean };

/** The comment on the canvas: the pin with, when open, the bubble 6px to its right. The root carries the position. */
export const canvasCommentVariants: VariantFn<CanvasCommentVariantAxes> = cva(
  'relative inline-flex items-start gap-6',
  {
    variants: { placed: { true: 'absolute top-(--rect-t) left-(--rect-l)', false: '' } },
    defaultVariants: { placed: false },
  },
);

type CanvasCommentPinVariantAxes = {
  author?: 'human' | 'agent';
  variant?: 'solid' | 'soft' | 'outline' | 'ghost';
  shadow?: Shadow;
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

/**
 * Speech-bubble pin: 14 radius on three corners, 4 at the bottom-left (the tail); a 2px ring under the elevation, both
 * read from local custom properties (lib/common-props.ts): the ring is canvas.handle, shadow = the elevation (default md),
 * variant = the fill of a human pin (solid, the default, is the author's identity colour; the agent pin stays ink),
 * size = the pin size. radius is applied by CanvasComment with radiusClass (the tail corner stays xs).
 */
export const canvasCommentPinVariants: VariantFn<CanvasCommentPinVariantAxes> = cva(
  [
    'inline-grid shrink-0 cursor-pointer place-items-center rounded-toolbar rounded-bl-xs font-ui font-semibold select-none transition-[scale] duration-quick ease-out',
    'shadow-[0_0_0_2px_var(--pin-ring),var(--pin-elev)] [--pin-ring:var(--cs-color-canvas-handle)]',
    'outline-none focus-visible:shadow-focus',
  ],
  {
    variants: {
      author: {
        human: '',
        agent: 'bg-surface-inverse text-text-inverse',
      },
      variant: { solid: '', soft: '', outline: '', ghost: '' },
      // The pin's elevation is a custom property (the box shadow reads --pin-elev), so it takes the elevation values, not a class.
      shadow: {
        none: '[--pin-elev:0_0_0_0_transparent]',
        sm: '[--pin-elev:var(--cs-elevation-sm)]',
        md: '[--pin-elev:var(--cs-elevation-md)]',
        lg: '[--pin-elev:var(--cs-elevation-lg)]',
      },
      size: {
        xs: 'size-control-xs text-caption font-semibold press-sm',
        sm: 'size-control-sm text-caption font-semibold press-sm',
        md: 'size-control-md text-caption font-semibold press-sm',
        lg: 'size-control-lg text-small font-medium press',
      },
    },
    compoundVariants: [
      { author: 'human', variant: 'solid', className: 'bg-category-coral text-category-coral-ink' },
      { author: 'human', variant: 'soft', className: 'bg-fill-pressed text-text' },
      { author: 'human', variant: 'outline', className: 'bg-surface text-text' },
      { author: 'human', variant: 'ghost', className: 'bg-transparent text-text' },
    ],
    defaultVariants: { author: 'human', variant: 'solid', shadow: 'md', size: 'md' },
  },
);

type CanvasCommentOrbVariantAxes = { author?: 'human' | 'agent' };

/** 10px spectrum orb of the agent pin. It stands still: the pin names the author, it is not running work. */
export const canvasCommentOrbVariants: VariantFn<CanvasCommentOrbVariantAxes> = cva('', {
  variants: { author: { human: '', agent: 'orb animate-none [--orb:var(--cs-size-orb-xs)]' } },
  defaultVariants: { author: 'human' },
});

type CanvasCommentBubbleVariantAxes = {
  placed?: boolean;
  surface?: 'solid' | 'soft' | 'outline' | 'ghost';
  elevation?: 'none' | 'sm' | 'md' | 'lg';
  bubbleSize?: 'xs' | 'sm' | 'md' | 'lg';
};

/**
 * The bubble part: 14 radius (toolbar) on three corners, square (none) at the bottom-left where
 * it points back at the pin, its top 2px above the pin's. CanvasCommentBubble maps its common props onto the bubble
 * axes: variant = the surface (solid, the default, is the thick floating material), shadow = its elevation (glass-shadow
 * on the material, default md; the part adds shadowClass for the other variants), size = padding and type. radius is applied by the
 * part with radiusClass (the tail corner stays square).
 * placed = a rect relative to the comment root replaces the place beside the pin.
 */
export const canvasCommentBubbleVariants: VariantFn<CanvasCommentBubbleVariantAxes> = cva(
  'animate-enter data-[state=closed]:animate-exit enter-scale origin-bottom-left -mt-2 max-w-comment-max rounded-toolbar rounded-bl-none font-ui text-text',
  {
    variants: {
      placed: { true: 'absolute top-(--rect-t) left-(--rect-l) mt-0', false: '' },
      surface: {
        solid: 'glass glass-thick',
        soft: 'bg-fill-pressed',
        outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
        ghost: 'bg-transparent',
      },
      elevation: {
        none: '[--cs-shadow:none]',
        sm: 'glass-shadow-sm',
        md: 'glass-shadow-md',
        lg: 'glass-shadow-lg',
      },
      bubbleSize: {
        xs: 'px-6 py-4 text-caption font-semibold',
        sm: 'px-8 py-6 text-caption font-medium',
        md: 'px-10 py-8 text-small',
        lg: 'px-12 py-10 text-body',
      },
    },
    defaultVariants: { placed: false, surface: 'solid', elevation: 'md', bubbleSize: 'md' },
  },
);

type CanvasCommentAuthorVariantAxes = { bubbleSize?: 'xs' | 'sm' | 'md' | 'lg' };

/**
 * The author name on its own line above the message (owner 2026-10-27): a small 600 line in the bubble text colour
 * (text.primary), with a little more room before the message than the line gap.
 */
export const canvasCommentAuthorVariants: VariantFn<CanvasCommentAuthorVariantAxes> = cva(
  'block font-semibold',
  {
    variants: {
      bubbleSize: {
        xs: 'mb-2 text-caption font-semibold',
        sm: 'mb-2 text-caption font-semibold',
        md: 'mb-4 text-caption font-semibold',
        lg: 'mb-4 text-small font-medium',
      },
    },
    defaultVariants: { bubbleSize: 'md' },
  },
);
