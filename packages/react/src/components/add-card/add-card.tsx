import type { ComponentProps, ReactNode } from 'react';
import { Plus } from '../../icons/index.ts';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Tone2 } from '../../lib/common-props.ts';
import { addCardVariants } from './add-card.variants.ts';

export interface AddCardProps extends Omit<ComponentProps<'button'>, 'type'> {
  /** Colour family: neutral (default) or a status tone (its text and its dashed edge). */
  tone?: Tone2;
  /** Corner radius: none, xs, sm, md (default), lg or xl. */
  radius?: BlockRadius2;
  /** The leading glyph (14px, decorative). Default: a plus. */
  icon?: ReactNode;
}

/**
 * The create tile at the end of a grid of cards: a button with a dashed edge, a plus icon and a label ("Add axis").
 * It fills the width of its grid cell and is at least 76px tall. Pressing it runs the action in place (onClick).
 */
export function AddCard({ tone, radius, icon, className, children, ...props }: AddCardProps) {
  return (
    <button type="button" data-slot="add-card" data-tone={tone ?? 'neutral'} className={cn(addCardVariants({ tone: tone ?? 'neutral', radius: radius ?? 'md' }), className)} {...props}>
      <span aria-hidden data-slot="add-card-icon" className="inline-flex">{icon ?? <Plus />}</span>
      {children}
    </button>
  );
}
