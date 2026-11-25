import { cva, type VariantProps } from 'class-variance-authority';

// Meter (C-05, 2.0): a bounded gauge. The track is surface-muted; only the bar takes a status tone. Neutral is ink.
export const meterVariants = cva('relative block w-full overflow-hidden rounded-full bg-surface-muted', {
  variants: { size: { sm: 'h-4', md: 'h-progress-h' } },
  defaultVariants: { size: 'md' },
});

export const meterIndicator = cva('block h-full w-(--cs-meter) rounded-[inherit] transition-[width] duration-base ease-standard', {
  variants: { tone: { neutral: 'bg-surface-inverse', warning: 'bg-warning-solid', danger: 'bg-danger-solid' } },
  defaultVariants: { tone: 'neutral' },
});

export type MeterVariantProps = VariantProps<typeof meterVariants>;
