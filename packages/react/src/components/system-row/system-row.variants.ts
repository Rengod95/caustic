import { cva } from 'class-variance-authority';
import type { ClassProp } from '../../lib/cva-types.ts';

// SystemRow (C-25): a muted icon, one secondary line, at most one action.
export const systemRowVariants: (props?: ClassProp | undefined) => string = cva('flex min-w-0 items-center gap-10 font-ui text-small font-medium');
export const systemRowIconVariants: (props?: ClassProp | undefined) => string = cva('inline-flex shrink-0 items-center text-text-tertiary [&_svg]:size-icon-sm');
export const systemRowTextVariants: (props?: ClassProp | undefined) => string = cva('min-w-0 flex-1 truncate text-text-secondary');
