'use client';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius2, Size2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { DotOrb } from '../../effects/dot-orb.tsx';
import { categoryKey, categoryTagClass, type CategoryIndex, type CategoryKind } from '../kind-glyph/category.ts';
import {
  badgeCategoryMonoClass, badgeIconVariants, badgeLeadVariants, badgeMonoLabelClass, badgeMonoVariants, badgeSwatchVariants, badgeVariants,
} from './badge.variants.ts';

/** @deprecated 1.0 values, removed in phase 5. accent = neutral solid (ink), agent = neutral soft, solid and outline = variant. */
export type BadgeLegacyTone = 'accent' | 'agent' | 'solid' | 'outline';

/** @deprecated 1.0 radius names, removed in phase 5. Mapped to the nearest 2.0 radius. */
export type BadgeLegacyRadius = '2xs' | '2xl' | '3xl' | '4xl';

export interface BadgeProps extends ComponentProps<'span'> {
  /** Colour family. neutral is ink; the status tones carry their own wash, solid, edge and text. category takes one of the nine category hues, chosen with category, for a plugin kind or group; never for a status. */
  tone?: Tone2 | 'category' | BadgeLegacyTone;
  /** The hue of tone category: 1 to 9 (1 green … 9 pink), or a kind: inject cobalt, hook yellow, drive purple, tool green, block neutral. Unset is blue. Ignored unless tone is category. */
  category?: CategoryIndex | CategoryKind;
  /** Emphasis: soft (default) tinted fill, subtle (the same fill with a 1px tone edge), solid fill, outline edge or ghost text. */
  variant?: Variant2;
  /** Corner radius: full (pill) by default, xs is the square tag. Mono and lead default to sm. */
  radius?: Radius2 | BadgeLegacyRadius;
  /** Height and type: xs 18 · sm 20 (default) · md 24 · lg 28. */
  size?: Exclude<Size2, 'xl'>;
  /** @deprecated use radius: pill = full (default), square = xs. */
  shape?: 'pill' | 'square';
  /** Leading icon (with mono: the token kind icon, 12px tertiary). */
  icon?: ReactNode;
  /** Leading status mark: a 1.5px ring in the tone colour (the on colour on a solid badge). Never a solid disc. */
  dot?: boolean;
  /** Leading colour square: a CSS colour string, or an element rendered inside it. Ringed in border. */
  swatch?: ReactNode;
  /** Token name form: mono type on the sunken well (or the tone wash) with an edge; the label truncates from the start. */
  mono?: boolean;
  /** Leading grade ("AA"): the tone solid with its on colour, inverted on a solid badge. Gives the contrast shape. */
  lead?: ReactNode;
  /** Label or count. */
  children?: ReactNode;
}

const present = (n: ReactNode) => n != null && n !== false;

const isLegacyTone = (t: Tone2 | 'category' | BadgeLegacyTone): t is BadgeLegacyTone => t === 'accent' || t === 'agent' || t === 'solid' || t === 'outline';

const legacyRadius: Record<BadgeLegacyRadius, Radius2> = { '2xs': 'xs', '2xl': 'md', '3xl': 'lg', '4xl': 'xl' };
const isLegacyRadius = (r: Radius2 | BadgeLegacyRadius): r is BadgeLegacyRadius => r === '2xs' || r === '2xl' || r === '3xl' || r === '4xl';

/** Small read-only status or count label, token name (mono, swatch) or graded result (lead). Use Chip for removable tokens and Kbd for keys. */
export function Badge({
  tone: toneProp, variant: variantProp, radius: radiusProp, category, size, shape, icon, dot = false, swatch, mono = false, lead, className, children, ...props
}: BadgeProps) {
  // Deprecated 1.0 tones: accent becomes the ink emphasis (neutral solid), agent a plain neutral soft (no spectrum or rim),
  // solid and outline are variants in the neutral tone.
  const tone: Tone2 | 'category' = toneProp === undefined || isLegacyTone(toneProp) ? 'neutral' : toneProp;
  const legacyVariant: Variant2 | undefined = toneProp === 'solid' || toneProp === 'outline' ? toneProp : toneProp === 'accent' ? 'solid' : undefined;
  const variant: Variant2 = variantProp ?? legacyVariant ?? 'soft';
  const sz = size ?? 'xs';
  const hasLead = present(lead);
  const r: Radius2 | undefined = radiusProp === undefined ? undefined : isLegacyRadius(radiusProp) ? legacyRadius[radiusProp] : radiusProp;
  // The deprecated square shape wins over the default pill but not over another explicit radius. The mono and lead forms
  // keep their own sm corner unless a radius is given.
  const shaped = shape === 'square' && (r === undefined || r === 'full') ? 'xs' : r;
  const radius: Radius2 | undefined = shaped ?? (mono || hasLead ? 'sm' : undefined);
  // Category: the hue of the index or kind (blue when unset). block is the neutral kind, so it takes the neutral classes.
  const key = tone === 'category' ? categoryKey(category) : undefined;
  const hueClass = key !== undefined && key !== 'block' ? (mono ? badgeCategoryMonoClass[key] : categoryTagClass(variant, key)) : '';
  const colour: Tone2 | 'category' = tone === 'category' && hueClass === '' ? 'neutral' : tone;
  const root = mono
    ? badgeMonoVariants({ tone: colour, variant, radius: radius ?? 'sm', size: sz })
    : badgeVariants({ tone: colour, variant, radius, size: sz, lead: hasLead });
  const color = typeof swatch === 'string' ? swatch : undefined;
  return (
    <span data-slot="badge" data-tone={tone} data-category={key} data-variant={variant} data-mono={mono || undefined} className={cn(root, hueClass, className)} {...props}>
      {present(swatch) ? (
        <span data-slot="badge-swatch" aria-hidden className={badgeSwatchVariants({ size: sz })} style={color ? ({ '--swatch': color } as CSSProperties) : undefined}>
          {color ? null : swatch}
        </span>
      ) : null}
      {icon ? <span data-slot="badge-icon" aria-hidden className={badgeIconVariants({ size: sz, mono })}>{icon}</span> : null}
      {/* The status mark is the still DotOrb (D6) in the badge text colour, so it follows tone and variant. */}
      {dot ? <span data-slot="badge-dot" aria-hidden className="inline-flex size-icon-xs shrink-0 items-center justify-center"><DotOrb state="listening" tone="current" kind="mark" size={12} live={false} /></span> : null}
      {/* The lead pill is neutral for a category badge: the grade reads as ink, and the hue stays on the root. */}
      {hasLead ? <span data-slot="badge-lead" className={badgeLeadVariants({ tone: tone === 'category' ? 'neutral' : tone, on: variant, size: sz })}>{lead}</span> : null}
      {mono && present(children) ? (
        // A long path truncates from the front so the useful end (".solid") stays visible: the label runs rtl (ellipsis at
        // the start) and the text sits in an ltr isolate so the dots keep their order. title carries the full path.
        <span data-slot="badge-label" title={typeof children === 'string' ? children : undefined} className={badgeMonoLabelClass}>
          <bdi dir="ltr">{children}</bdi>
        </span>
      ) : hasLead && present(children) ? (
        <span data-slot="badge-label">{children}</span>
      ) : children}
    </span>
  );
}
