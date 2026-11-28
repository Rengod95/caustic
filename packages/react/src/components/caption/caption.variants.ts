import { cva } from 'class-variance-authority';
import type { ClassProp } from '../../lib/cva-types.ts';

// The description paragraph (FOUNDATION 글자, 설명은 text-secondary, 메타는 text-tertiary). A caption has no margin of its own:
// the parent spaces it with gap. size sm is 12 / 18 (small), md is 13 / 18 (body). maxWidth caps the line at 60ch, the measure
// SectionHeader uses for its description.
export const captionVariants: (props?: ({ size?: "md" | "sm" | null | undefined; muted?: boolean | null | undefined; maxWidth?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('m-0 font-ui', {
  variants: {
    size: { sm: 'text-small', md: 'text-body' },
    muted: { true: 'text-text-tertiary', false: 'text-text-secondary' },
    maxWidth: { true: 'max-w-[60ch]', false: '' },
  },
  defaultVariants: { size: 'md', muted: false, maxWidth: false },
});
