import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Tone2, Variant2 } from '../../lib/common-props.ts';
import {
  screenHeaderLead, screenHeaderMeta, screenHeaderSlot, screenHeaderStart, screenHeaderTitle, screenHeaderTitleGroup, screenHeaderVariants,
} from './screen-header.variants.ts';

/** Minimum height 40 · 48 · 56, with the matching inline padding and part gap. */
export type ScreenHeaderSize = 'sm' | 'md' | 'lg';
/** fixed: one line, the title truncates. flow: the title stays whole and the controls wrap under it on a narrow width. */
export type ScreenHeaderLayout = 'fixed' | 'flow';

export interface ScreenHeaderProps extends Omit<ComponentProps<'header'>, 'title' | 'children'> {
  /** The title. A string renders as a heading (headingLevel); any other node renders in a plain block. */
  title: ReactNode;
  /** Id of the title element, for aria-labelledby on the section it heads. */
  titleId?: string;
  /** Level of a string title: 1 for the screen (default), 2 for a view inside it. */
  headingLevel?: 1 | 2;
  /** Keeps the title for screen readers only, for a header whose visible content is a tab strip or another control. */
  titleHidden?: boolean;
  /** Leftmost slot: the panel expand button, a tab strip. */
  start?: ReactNode;
  /** Before the title: a back button. */
  lead?: ReactNode;
  /** Muted text right after the title: an index, a conversation name. */
  meta?: ReactNode;
  /** Secondary controls after the title: a SegmentedControl, a Select. */
  controls?: ReactNode;
  /** Rightmost primary action: one Button. */
  action?: ReactNode;
  /** Height, padding and title type: sm, md (default), lg. */
  size?: ScreenHeaderSize;
  /** Inner arrangement: fixed (default) or flow. */
  layout?: ScreenHeaderLayout;
  /** Bottom hairline (shadow-divider). */
  divided?: boolean;
  /** Colour of a soft, subtle or outline band. The title and meta stay ink. */
  tone?: Tone2;
  /** Band behind the header. ghost (default) = none. */
  variant?: Variant2;
  /** Band corner radius. Only visible with a band. */
  radius?: BlockRadius2;
}

/**
 * The top of one screen: title, optional back button before it, muted meta after it, secondary controls and one primary
 * action, on one line. Tab strips and the panel expand button go in start.
 */
export function ScreenHeader({
  title, titleId, headingLevel = 1, titleHidden = false, start, lead, meta, controls, action,
  size = 'md', layout = 'fixed', divided = false, tone, variant, radius, className, ...props
}: ScreenHeaderProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h1';
  const titleClass = screenHeaderTitle({ size, layout, hidden: titleHidden });
  // In flow the controls (or the action when there are no controls) take the end of the line.
  const pushControls = layout === 'flow';
  const pushAction = layout === 'flow' && controls == null;
  return (
    <header
      data-slot="screen-header"
      data-size={size}
      data-layout={layout}
      className={cn(screenHeaderVariants({ size, layout, divided, tone, variant, radius }), className)}
      {...props}
    >
      {start != null && <div data-slot="screen-header-start" className={screenHeaderStart()}>{start}</div>}
      {lead != null && <div data-slot="screen-header-lead" className={screenHeaderLead()}>{lead}</div>}
      <div data-slot="screen-header-title-group" className={screenHeaderTitleGroup({ layout })}>
        {typeof title === 'string'
          ? <Heading id={titleId} data-slot="screen-header-title" className={titleClass}>{title}</Heading>
          : <div id={titleId} data-slot="screen-header-title" className={titleClass}>{title}</div>}
        {meta != null && <span data-slot="screen-header-meta" className={screenHeaderMeta({ layout })}>{meta}</span>}
      </div>
      {controls != null && <div data-slot="screen-header-controls" className={screenHeaderSlot({ push: pushControls })}>{controls}</div>}
      {action != null && <div data-slot="screen-header-action" className={screenHeaderSlot({ push: pushAction })}>{action}</div>}
    </header>
  );
}
