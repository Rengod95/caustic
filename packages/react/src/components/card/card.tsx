import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Shadow2, Tone2 } from '../../lib/common-props.ts';
import {
  cardFooterVariants, cardHeaderVariants, cardIconVariants, cardReadingVariants, cardTitleVariants, cardVariants,
  type CardFooterVariantProps, type CardHeaderVariantProps, type CardSize, type CardVariant,
} from './card.variants.ts';

/** The skin and shape props Card and LinkCard share. */
export interface CardSkinProps {
  /** Emphasis: surface (default, the resting card), solid, subtle, soft, outline or ghost. */
  variant?: CardVariant;
  /** Colour family: neutral (default) or a status tone. */
  tone?: Tone2;
  /** Corner radius: none, xs, sm, md (default), lg or xl. */
  radius?: BlockRadius2;
  /** Elevation: none (default), sm, md or lg. */
  shadow?: Shadow2;
  /** Inset and gap: xs, sm, md (default) or lg. Parts (divided footer) read it from data-size. */
  size?: CardSize;
  /** No inset and no gap: rows or media run to the card edge and the card clips them (a list card). */
  flush?: boolean;
  /** A 1px border-subtle hairline between the direct children (rows of a list card). */
  divided?: boolean;
}

/** The class and the data values of the card root, shared by Card and LinkCard. */
export function cardSkin({ variant, tone, size, radius, shadow, flush, divided }: CardSkinProps) {
  const v = variant ?? 'surface';
  const t = tone ?? 'neutral';
  const s = size ?? 'md';
  const cls = cardVariants({ variant: v, tone: t, size: s, radius: radius ?? 'md', shadow: shadow ?? 'none', flush: flush ?? false, divided: divided ?? false });
  return { v, t, s, cls };
}

export interface CardProps extends ComponentProps<'div'>, CardSkinProps {}

/**
 * A static card: header, body and footer parts on one of the skins. It stays a div. A card that is one target is a
 * LinkCard, a dashed create tile is an AddCard, a figure in a double bezel is a WellCard, and one option of a set is a
 * ChoiceGroup card item.
 */
export function Card({ variant, tone, size, radius, shadow, flush, divided, className, ...props }: CardProps) {
  const k = cardSkin({ variant, tone, size, radius, shadow, flush, divided });
  return (
    <div
      data-slot="card" data-variant={k.v} data-size={k.s}
      className={cn(k.cls, k.v === 'surface' && cardReadingVariants(), className)}
      {...props}
    />
  );
}

export interface CardHeaderProps extends ComponentProps<'div'>, CardHeaderVariantProps {
  /** One short badge at the end of the row. Long labels belong in the body, not here. */
  badge?: ReactNode;
}

/** Row: optional leading CardIcon, a CardHeading (flexible) and an optional CardTrailing. Use headerAlign="center" with a tile, badge or switch. */
export function CardHeader({ headerAlign, badge, className, children, ...props }: CardHeaderProps) {
  const align = headerAlign ?? 'start';
  return (
    <div data-slot="card-header" data-align={align} className={cn(cardHeaderVariants({ headerAlign: align }), className)} {...props}>
      {children}
      {badge != null && <span data-slot="card-badge" className="flex flex-none items-center">{badge}</span>}
    </div>
  );
}

export type CardIconProps = ComponentProps<'span'>;

/** Leading tile for an 18px icon glyph. Decorative, so it is hidden from assistive technology. */
export function CardIcon({ className, ...props }: CardIconProps) {
  return <span aria-hidden data-slot="card-icon" className={cn(cardIconVariants(), className)} {...props} />;
}

/** Grid that stacks eyebrow, title and description with a 2px gap. */
export function CardHeading({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-heading" className={cn('grid min-w-0 flex-1 gap-2', className)} {...props} />;
}

/** Uppercase caption above the title, one step quieter than the description (text-tertiary) so it does not compete with the title. */
export function CardEyebrow({ className, ...props }: ComponentProps<'span'>) {
  return <span data-slot="card-eyebrow" className={cn('block font-ui text-caption font-medium uppercase text-text-tertiary', className)} {...props} />;
}

export interface CardTitleProps extends ComponentProps<'span'> {
  /** Element to render. Pass a heading level only when the card should appear in the outline. */
  as?: 'span' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

/** Card title: title-sm, in the header or the body. */
export function CardTitle({ as, className, ...props }: CardTitleProps) {
  const Tag = (as ?? 'span') as 'span';
  return <Tag data-slot="card-title" className={cn(cardTitleVariants(), className)} {...props} />;
}

/** One sentence under the title. */
export function CardDescription({ className, ...props }: ComponentProps<'span'>) {
  return <span data-slot="card-description" className={cn('block font-ui text-body text-text-secondary', className)} {...props} />;
}

/**
 * Direct control in a header: IconButton sm, Badge or Switch. Pulled up so its hit area does not push the title down;
 * an IconButton is also pulled to the right edge.
 */
export function CardTrailing({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-trailing"
      className={cn('flex flex-none items-center -mt-2 has-[[data-slot=icon-button]]:-mt-4 has-[[data-slot=icon-button]]:-mr-6', className)}
      {...props}
    />
  );
}

/** Secondary-colored content grid (primary on the reading surface card). Bleed rows with a negative inline margin equal to the inset. */
export function CardBody({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-body" className={cn('grid min-w-0 gap-10 font-ui text-body text-text-secondary [&_p]:m-0', className)} {...props} />;
}

export interface CardFooterProps extends ComponentProps<'div'>, CardFooterVariantProps {}

/** Row of actions or meta. footer: start (free), end (actions right), divided (hairline above) or block (full-width button). */
export function CardFooter({ footer, className, ...props }: CardFooterProps) {
  return <div data-slot="card-footer" data-layout={footer ?? 'start'} className={cn(cardFooterVariants({ footer }), className)} {...props} />;
}

export interface CardMetaProps extends ComponentProps<'span'> {
  /** Renders a link instead of a span. */
  href?: string;
}

/** Tertiary 12px line with an optional 14px icon. Valid in a footer or a header. */
export function CardMeta({ href, className, ...props }: CardMetaProps) {
  const cls = cn('inline-flex items-center gap-6 font-ui text-small font-normal text-text-tertiary [&_svg]:size-icon-sm', className);
  if (href != null) return <a data-slot="card-meta" href={href} className={cn(cls, 'outline-none focus-visible:shadow-focus')} {...(props as ComponentProps<'a'>)} />;
  return <span data-slot="card-meta" className={cls} {...props} />;
}

/** Flexible filler that pushes what follows to the end of a footer. */
export function CardSpacer({ className, ...props }: ComponentProps<'span'>) {
  return <span aria-hidden data-slot="card-spacer" className={cn('flex-1', className)} {...props} />;
}
