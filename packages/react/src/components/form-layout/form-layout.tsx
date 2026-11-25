'use client';
import { createContext, useContext, useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Gap2, Shadow2, Size2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { Button } from '../button/button.tsx';
import { SectionHeader } from '../section-header/section-header.tsx';
import {
  formLayoutSectionVariants, formLayoutVariants,
  toRadius2, toShadow2, toTone2, type LegacyRadius, type LegacyShadow, type LegacyTone,
} from './form-layout.variants.ts';

/** Form size: the gap between the header, the sections and the footer (xs 12, sm 16, md 20, lg 24). */
export type FormLayoutSize = Exclude<Size2, 'xl'>;

/** The form's tone and variant, read by every section. */
const SectionLook = createContext<{ tone?: Tone2 | undefined; variant?: Variant2 | undefined }>({});

export interface FormLayoutProps extends Omit<ComponentProps<'form'>, 'title'> {
  /** Page header title. The header renders when title is set. */
  title?: ReactNode;
  /** Page header description. */
  description?: ReactNode;
  children?: ReactNode;
  /** Colour family of the section separation: the section titles (ghost), the hairline (outline) or the section panels. */
  tone?: Tone2 | LegacyTone | undefined;
  /** How sections are separated: ghost (default) space only, outline hairlines, and the panel emphases. */
  variant?: Variant2 | undefined;
  /** Corner radius of the form; unset = none. */
  radius?: BlockRadius2 | LegacyRadius | undefined;
  /** Elevation of the form; unset = none. */
  shadow?: Shadow2 | LegacyShadow | undefined;
  /** Gap between the header, the sections and the footer while gap is auto: xs 12, sm 16, md 20, lg 24. */
  size?: FormLayoutSize | undefined;
  /** Space between the header, the sections and the footer: auto (the size's gap) or a gap token. */
  gap?: Gap2 | undefined;
}

/** Settings-form layout: optional page header, titled sections and a save footer. Pure layout. */
export function FormLayout({ title, description, tone, variant, radius, shadow, size, gap, className, children, ...props }: FormLayoutProps) {
  return (
    <SectionLook.Provider value={{ tone: toTone2(tone), variant }}>
      <form data-slot="form-layout" className={cn(formLayoutVariants({ radius: toRadius2(radius), shadow: toShadow2(shadow), size, gap }), className)} {...props}>
        {title != null && (
          <div data-slot="form-layout-header">
            <SectionHeader divided size="lg" title={title} description={description} />
          </div>
        )}
        {children}
      </form>
    </SectionLook.Provider>
  );
}

export interface FormLayoutSectionProps extends Omit<ComponentProps<'div'>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}

/** Heading on the left, fields on the right; stacks on narrow containers. */
export function FormLayoutSection({ title, description, className, children, ...props }: FormLayoutSectionProps) {
  const titleId = useId();
  const look = useContext(SectionLook);
  return (
    <div
      data-slot="form-layout-section"
      className={cn(formLayoutSectionVariants(look), className)}
      {...props}
    >
      <div data-slot="form-layout-section-heading" className="flex w-form-heading-w max-w-full items-start">
        <SectionHeader headingLevel={3} title={<span id={titleId}>{title}</span>} description={description} />
      </div>
      <div data-slot="form-layout-section-body" role="group" aria-labelledby={titleId} className="grid min-w-form-body-min max-w-full flex-1 gap-12">
        {children}
      </div>
    </div>
  );
}

export interface FormLayoutFooterProps extends ComponentProps<'div'> {
  discardLabel?: ReactNode;
  saveLabel?: ReactNode;
  onDiscard?: () => void;
}

/** Right-aligned action row. Without children it renders Discard (button) and Save changes (submit). */
export function FormLayoutFooter({ discardLabel = 'Discard', saveLabel = 'Save changes', onDiscard, className, children, ...props }: FormLayoutFooterProps) {
  return (
    <div data-slot="form-layout-footer" className={cn('flex justify-end gap-8 pt-4', className)} {...props}>
      {children ?? (
        <>
          <Button type="button" variant="outline" onClick={onDiscard}>{discardLabel}</Button>
          <Button type="submit">{saveLabel}</Button>
        </>
      )}
    </div>
  );
}

FormLayout.Section = FormLayoutSection;
FormLayout.Footer = FormLayoutFooter;
