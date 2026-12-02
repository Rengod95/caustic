'use client';
import type { JSX, ReactNode } from 'react';
import { useIconEmphasis } from './emphasis.tsx';
import type { Icon, IconProps } from './types.ts';

/**
 * Helper for authoring one-off stroke glyphs on the 24x24 Caustic grid with the same
 * emphasis behavior (`muted` 1.25 / `default` 1.5 / `selected` 2).
 */
export function customIcon(name: string, children: ReactNode): Icon {
  const Component: Icon = function CustomIcon({
    size = 24,
    strokeWidth: _strokeWidth,
    absoluteStrokeWidth: _absolute,
    emphasis,
    ...props
  }: IconProps): JSX.Element {
    const e = useIconEmphasis(emphasis);
    const labelled =
      (props['aria-label'] !== null && props['aria-label'] !== undefined) ||
      (props['aria-labelledby'] !== null && props['aria-labelledby'] !== undefined);
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={e === 'selected' ? 2 : e === 'muted' ? 1.25 : 1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        data-icon={name}
        data-icon-set="custom"
        aria-hidden={labelled ? undefined : true}
        focusable="false"
        {...props}
      >
        {children}
      </svg>
    );
  };
  Component.displayName = name;
  return Component;
}
