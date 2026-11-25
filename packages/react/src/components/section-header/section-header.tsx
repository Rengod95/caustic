'use client';
import { ChevronRight } from '../../icons/index.ts';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Shadow2, Tone2, Variant2 } from '../../lib/common-props.ts';
import {
  sectionHeaderCount, sectionHeaderDescription, sectionHeaderEyebrow, sectionHeaderTitle, sectionHeaderVariants,
  toSectionHeaderRadius, toSectionHeaderTone, type LegacySectionHeaderRadius, type LegacySectionHeaderShadow, type LegacySectionHeaderTone,
} from './section-header.variants.ts';

/** The 2.0 sizes: the title and description steps. */
export type SectionHeaderSize = 'xs' | 'sm' | 'md' | 'lg';

export interface SectionHeaderProps extends Omit<ComponentProps<'div'>, 'title'> {
  title: ReactNode;
  /** Heading element level, independent of size. */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Kicker above the title. Always muted. */
  eyebrow?: ReactNode;
  /** @deprecated 1.0 value, removed in phase 5. Ignored: the eyebrow is always muted. Not in the spec. */
  eyebrowStyle?: 'muted' | 'accent';
  /** One sentence, under the title and the action. */
  description?: ReactNode;
  /** Count after the title as muted text (a number or short text), on the title baseline. Not a badge. */
  count?: ReactNode;
  /** Slot right after the title (and count) for an InfoTip or any small help control. */
  info?: ReactNode;
  /** One action on the right of the title, on its baseline: a Button, a SegmentedControl, a Badge or a SectionHeaderLink. */
  action?: ReactNode;
  /** Bottom hairline (shadow-divider) with 12px padding below. */
  divided?: boolean;
  /** Title and description steps: lg for a page, md for a section, sm for a list group, xs for a dense panel. */
  size?: SectionHeaderSize;
  /** Colour of a soft, subtle or outline band. The title and eyebrow stay ink. */
  tone?: Tone2 | LegacySectionHeaderTone;
  /** Band behind the header. ghost (default) = none; solid, subtle, soft and outline give it a band. */
  variant?: Variant2;
  /** Band corner radius. Only visible with a band. */
  radius?: BlockRadius2 | LegacySectionHeaderRadius;
  /** @deprecated 1.0 value, removed in phase 5. Ignored: the header has no elevation. Not in the spec. */
  shadow?: Shadow2 | LegacySectionHeaderShadow;
}

/** Title, one-sentence description and one action that open a page, section or grouped list. */
export function SectionHeader({
  size, tone, variant, radius, shadow: _shadow, eyebrowStyle: _eyebrowStyle, title, headingLevel = 2, eyebrow, count, info, description, action, divided = false, className, ...props
}: SectionHeaderProps) {
  const Heading = `h${headingLevel}` as 'h2';
  return (
    <div
      data-slot="section-header" data-size={size ?? 'md'} data-divided={divided || undefined}
      className={cn(sectionHeaderVariants({ divided, tone: toSectionHeaderTone(tone), variant, radius: toSectionHeaderRadius(radius) }), className)}
      {...props}
    >
      <div data-slot="section-header-text" className="flex min-w-0 flex-1 flex-col gap-4">
        {eyebrow != null && <span data-slot="section-header-eyebrow" className={sectionHeaderEyebrow()}>{eyebrow}</span>}
        <div data-slot="section-header-row" className="flex flex-wrap items-baseline gap-x-12 gap-y-4">
          <div data-slot="section-header-heading" className="flex min-w-section-text-min flex-1 items-baseline gap-x-6">
            <Heading data-slot="section-header-title" className={cn(sectionHeaderTitle({ size }), 'min-w-0')}>{title}</Heading>
            {count != null && <span data-slot="section-header-count" className={sectionHeaderCount({ size })}>{count}</span>}
            {info != null && <span data-slot="section-header-info" className="inline-flex flex-none items-center self-center">{info}</span>}
          </div>
          {action != null && <div data-slot="section-header-action" className="flex flex-none items-center">{action}</div>}
        </div>
        {description != null && <span data-slot="section-header-description" className={sectionHeaderDescription({ size })}>{description}</span>}
      </div>
    </div>
  );
}

export interface SectionHeaderLinkProps extends ComponentProps<'a'> {
  /** Trailing chevron. */
  chevron?: boolean;
}

/** Text link for the SectionHeader action. Ink, medium weight, with the chevron in a centred icon box. */
export function SectionHeaderLink({ chevron = true, className, children, ...props }: SectionHeaderLinkProps) {
  return (
    <a
      data-slot="section-header-link"
      className={cn('inline-flex items-center gap-2 whitespace-nowrap font-ui text-body font-medium text-text no-underline underline-offset-2 outline-none hover:underline focus-visible:shadow-focus', className)}
      {...props}
    >
      {children}
      {chevron && (
        <span data-slot="section-header-link-chevron" aria-hidden className="inline-flex size-icon-sm shrink-0 items-center justify-center">
          <ChevronRight className="size-full" />
        </span>
      )}
    </a>
  );
}
