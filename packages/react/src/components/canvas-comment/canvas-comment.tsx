'use client';
import { useMemo, type ComponentProps, type MouseEvent, type ReactNode, type JSX } from 'react';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { usePresence } from '../../hooks/use-presence.ts';
import { cn } from '../../lib/cn.ts';
import { defined } from '../../lib/defined.ts';
import {
  blockRadiusClass,
  shadowClass,
  type BlockRadius,
  type Shadow,
  type Size,
  type Variant,
} from '../../lib/common-props.ts';
import { overlayRectStyle, type OverlayRect } from '../../lib/overlay-rect.ts';
import {
  canvasCommentAuthorVariants,
  canvasCommentBubbleVariants,
  canvasCommentOrbVariants,
  canvasCommentPinVariants,
  canvasCommentVariants,
} from './canvas-comment.variants.ts';

/**
 * Common props style the pin: variant = human pin fill (default solid: the identity colour), size = 20, 24, 28, 32
 * (default md 28; it also steps the bubble), radius = corners (md, the default, keeps the 14px pin radius; the tail
 * stays xs), shadow = elevation (default md). The bubble's own common props are on CanvasCommentBubble.
 */
export interface CanvasCommentProps extends Omit<ComponentProps<'div'>, 'children' | 'onClick'> {
  /** Fill of a human pin: solid (default) = the author's identity colour; soft, outline or ghost. */
  variant?: Exclude<Variant, 'subtle'> | undefined;
  /** Pin size: xs 20, sm 24, md 28 (default), lg 32. */
  size?: Exclude<Size, 'xl'> | undefined;
  /** Corner of the pin. Unset keeps md. */
  radius?: BlockRadius | undefined;
  /** Elevation of the pin. Unset keeps md. */
  shadow?: Shadow | undefined;
  /** human = coral pin with initials; agent = ink pin with the orb. */
  author?: 'human' | 'agent';
  /** Initials for the human pin (two letters). */
  initials?: string;
  /** Accessible name of the pin, e.g. "Comment by Mina Kim". Defaults to "Comment by {authorName}". */
  label?: string;
  /** Position in px from the canvas host origin. Applied as CSS custom properties. */
  rect?: OverlayRect;
  /** The thread is open: the bubble shows beside the pin. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Author name, shown on its own line in the bubble. */
  authorName?: string;
  /** The message in the bubble. */
  body?: ReactNode;
  /** A custom bubble part (a CanvasCommentBubble with its own variant or rect), shown in place of the default one when open. */
  children?: ReactNode;
  /** The pin is activated. Toggles open unless the handler calls preventDefault. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

/** A comment pinned to the canvas: the pin marker and, when open, its speech bubble beside it. */
export function CanvasComment({
  author = 'human',
  initials = 'MK',
  label,
  rect,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  authorName,
  body,
  children,
  onClick,
  variant,
  radius,
  shadow,
  size,
  className,
  style,
  ...props
}: CanvasCommentProps): JSX.Element {
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const thread =
    (children !== null && children !== undefined) || (body !== null && body !== undefined);
  const name =
    label ??
    (authorName ? `Comment by ${authorName}` : author === 'agent' ? 'Comment by agent' : 'Comment');
  // The default bubble stays mounted while it closes, so its exit plays. A custom bubble (children) is shown while open.
  const bubbleItems = useMemo(
    () =>
      open && (children === null || children === undefined) && body !== null && body !== undefined
        ? [{ authorName, size, body }]
        : [],
    [open, children, body, authorName, size],
  );
  const bubbles = usePresence(bubbleItems, () => 'bubble');
  return (
    <div
      data-slot="canvas-comment"
      data-author={author}
      data-state={open ? 'open' : 'closed'}
      className={cn(canvasCommentVariants({ placed: rect !== undefined }), className)}
      style={overlayRectStyle(rect, style)}
      {...props}
    >
      <button
        type="button"
        data-slot="canvas-comment-pin"
        aria-label={name}
        aria-expanded={thread ? open : undefined}
        className={cn(
          canvasCommentPinVariants({ author, variant, shadow, size }),
          radius && radius !== 'md' && blockRadiusClass[radius],
          radius && radius !== 'md' && radius !== 'none' && 'rounded-bl-xs',
        )}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) setOpen((o) => !o);
        }}
      >
        {author === 'agent' ? (
          <span
            data-slot="canvas-comment-orb"
            aria-hidden
            className={canvasCommentOrbVariants({ author })}
          />
        ) : (
          <span data-slot="canvas-comment-initials" aria-hidden>
            {initials}
          </span>
        )}
      </button>
      {bubbles.entries.map(({ item, present }) => (
        <CanvasCommentBubble
          key="bubble"
          {...defined({ authorName: item.authorName })}
          size={item.size}
          data-state={present ? 'open' : 'closed'}
          aria-hidden={present ? undefined : true}
          inert={!present}
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget) bubbles.exited('bubble');
          }}
        >
          {item.body}
        </CanvasCommentBubble>
      ))}
      {open && children}
    </div>
  );
}

/**
 * Common props of the bubble: variant = surface (default solid: thick floating material), size = padding and type
 * (default md: footnote), radius = corners (md, the default, keeps the 14px bubble radius; the tail corner stays
 * square), shadow = elevation (default md).
 */
export interface CanvasCommentBubbleProps extends ComponentProps<'div'> {
  /** Surface: solid (default) = thick floating material; soft, outline or ghost. */
  variant?: Exclude<Variant, 'subtle'> | undefined;
  /** Padding and type: xs, sm, md (default), lg. */
  size?: Exclude<Size, 'xl'> | undefined;
  /** Corner of the bubble. Unset keeps md. */
  radius?: BlockRadius | undefined;
  /** Elevation of the bubble. Unset keeps md. */
  shadow?: Shadow | undefined;
  /** Author name, on its own line above the message. */
  authorName?: string;
  /** Position in px from the comment root (the pin's top-left), replacing the place beside the pin. Pass left and top. */
  rect?: OverlayRect;
  /** The message. */
  children: ReactNode;
}

/** The bubble part: a thick-glass speech bubble with the author on its own line and the message under it. */
export function CanvasCommentBubble({
  authorName,
  rect,
  variant,
  radius,
  shadow,
  size,
  className,
  style,
  children,
  ...props
}: CanvasCommentBubbleProps): JSX.Element {
  const surface = variant ?? 'solid';
  const cls = cn(
    canvasCommentBubbleVariants({
      placed: rect !== undefined,
      surface,
      elevation: shadow,
      bubbleSize: size,
    }),
    surface !== 'solid' && shadow && shadow !== 'md' && shadowClass[shadow],
    // An explicit radius replaces the bubble radius; the tail corner stays square.
    radius && radius !== 'md' && blockRadiusClass[radius],
    radius && radius !== 'md' && 'rounded-bl-none',
    className,
  );
  return (
    <div
      data-slot="canvas-comment-bubble"
      className={cls}
      style={overlayRectStyle(rect, style)}
      {...props}
    >
      {authorName !== null && authorName !== undefined && (
        <>
          <b
            data-slot="canvas-comment-author"
            className={canvasCommentAuthorVariants({ bubbleSize: size })}
          >
            {authorName}
          </b>{' '}
        </>
      )}
      <span data-slot="canvas-comment-body">{children}</span>
    </div>
  );
}
