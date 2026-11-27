'use client';
import { cloneElement, isValidElement, type ComponentProps, type CSSProperties, type KeyboardEvent, type ReactElement, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import { radiusClass, shadowClass, type CommonProps } from '../../lib/common-props.ts';
import { colorWellPaintVariants, colorWellVariants } from './color-well.variants.ts';

/**
 * Common props (lib/common-props.ts): variant = the swatch edge (default outline: the 1px hairline; solid 2px, soft a 3px
 * mat, ghost none), tone = the edge colour (default neutral = swatch.edge), size = 16 · 20 · 32 · 40 (default md),
 * radius = corners (default md; sm at size sm), shadow = elevation (default none). The paint never changes.
 */
export interface ColorWellProps extends Omit<ComponentProps<'span'>, 'color'>, CommonProps {
  /** CSS color or gradient to paint, drawn over a checkerboard so a translucent paint reads. Runtime data, set as a custom property. */
  color?: string | undefined;
  /** Multi-selection with differing paints: a hatch instead of a color. */
  mixed?: boolean;
  /** This swatch is the active one: a 2px ink outline set 2px off the swatch. As a button it also reports aria-pressed. */
  selected?: boolean;
  /** Render the child (a popover trigger) with swatch styling. */
  asChild?: boolean;
}

/** The swatch of a paint: flat color, gradient or alpha over a checkerboard. A button when it has an onClick (or asChild). */
export function ColorWell({ size, tone, variant, radius, shadow, color, mixed = false, selected = false, asChild = false, className, style, children, onClick, ...props }: ColorWellProps) {
  const interactive = asChild || onClick != null;
  const vars = { ...style, ...(color ? { '--well-color': color } : {}) } as CSSProperties;
  const inner: ReactNode = <span data-slot="color-well-paint" aria-hidden className={colorWellPaintVariants({ mixed, edge: variant, edgeTone: tone })} />;
  const className2 = cn(
    colorWellVariants({ size, interactive }),
    radius && radius !== 'md' && radiusClass[radius], shadow && shadow !== 'none' && shadowClass[shadow], className,
  );
  const state = { 'data-size': size ?? 'md', 'data-selected': selected || undefined, 'data-mixed': mixed || undefined };
  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<Record<string, unknown>>;
    return cloneElement(child, { ...props, ...state, 'data-slot': 'color-well', className: cn(className2, child.props.className as string | undefined), style: vars }, inner);
  }
  const press = onClick
    ? {
        role: 'button',
        tabIndex: 0,
        'aria-pressed': selected || undefined,
        onClick,
        onKeyDown: (e: KeyboardEvent<HTMLSpanElement>) => {
          props.onKeyDown?.(e);
          if (e.defaultPrevented) return;
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click(); }
        },
      }
    : {};
  return <span {...props} {...press} data-slot="color-well" {...state} className={className2} style={vars}>{inner}</span>;
}
