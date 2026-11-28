import type { CSSProperties } from 'react';

/** Typed inline style from CSS custom properties only: a key that is not a `--name` fails to compile, so no cast is needed. */
export const cssVars = (vars: Record<`--${string}`, string | number>): CSSProperties => vars;
