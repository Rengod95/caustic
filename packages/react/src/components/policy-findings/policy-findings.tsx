'use client';
import { Check, TriangleAlert, X } from '../../icons/index.ts';
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  type JSX,
} from 'react';
import { cn } from '../../lib/cn.ts';
import type { Size } from '../../lib/common-props.ts';
import { Chip } from '../chip/chip.tsx';
import {
  policyFindingsActionVariants,
  policyFindingsBodyVariants,
  policyFindingsFindingVariants,
  policyFindingsListVariants,
  policyFindingsLocationVariants,
  policyFindingsSeverityVariants,
  policyFindingsSummaryVariants,
  policyFindingsTitleVariants,
  policyFindingsVariants,
  type PolicyFindingsVariantProps,
} from './policy-findings.variants.ts';
import { cssVars } from '../../lib/css-vars.ts';

const SizeContext = createContext<Exclude<Size, 'xl'>>('md');

/** The bare column that holds the parts: the root is only layout, so a summary and a list can be placed in it together or each on its own. */
export type PolicyFindingsProps = ComponentProps<'div'>;

export interface PolicyFindingsSummaryProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Counts shown in the summary chips. */
  counts: { errors: number; warnings: number; passes: number };
}

export interface PolicyFindingsListProps extends ComponentProps<'ul'> {
  /** Type and block padding of the finding rows: xs, sm, md (default), lg. */
  size?: Exclude<Size, 'xl'> | undefined;
  /** PolicyFindingsItem rows: violations first, passes last. */
  children?: ReactNode;
}

export interface PolicyFindingsItemProps
  extends Omit<ComponentProps<'li'>, 'title'>, PolicyFindingsVariantProps {
  // severity (error, warning, pass) is a row prop: it comes from PolicyFindingsVariantProps.
  /** Finding title. */
  title: ReactNode;
  /** Where it applies. */
  location: ReactNode;
  /** A small soft Button (xs) at the end, centred in the row; leave it out for a pass. */
  action?: ReactNode;
}

const SEVERITY = {
  error: { word: 'Error', Glyph: X },
  warning: { word: 'Warning', Glyph: TriangleAlert },
  pass: { word: 'Pass', Glyph: Check },
} as const;

/** The result of the policy check, as a bare column. Put a PolicyFindingsSummary and a PolicyFindingsList inside, or use either one alone. */
export function PolicyFindings({ className, ...props }: PolicyFindingsProps): JSX.Element {
  return (
    <div
      data-slot="policy-findings"
      className={cn(policyFindingsVariants(), className)}
      {...props}
    />
  );
}

/** The counts of errors, warnings and passes as three chips. */
export function PolicyFindingsSummary({
  counts,
  className,
  ...props
}: PolicyFindingsSummaryProps): JSX.Element {
  const { errors, warnings, passes } = counts;
  return (
    <div
      data-slot="policy-findings-summary"
      role="group"
      aria-label="Summary"
      className={cn(policyFindingsSummaryVariants(), className)}
      {...props}
    >
      <Chip tone="danger" size="sm">
        {errors} {errors === 1 ? 'error' : 'errors'}
      </Chip>
      <Chip tone="warning" size="sm">
        {warnings} {warnings === 1 ? 'warning' : 'warnings'}
      </Chip>
      <Chip tone="success" size="sm">
        {passes} pass
      </Chip>
    </div>
  );
}

/** The findings, one PolicyFindingsItem per row. Size steps every row; the rows enter with a stagger by their index. */
export function PolicyFindingsList({
  size = 'md',
  className,
  children,
  ...props
}: PolicyFindingsListProps): JSX.Element {
  return (
    <SizeContext.Provider value={size}>
      <ul
        data-slot="policy-findings-list"
        role="list"
        className={cn(policyFindingsListVariants(), className)}
        {...props}
      >
        {Children.map(children, (child, i) =>
          isValidElement<{ style?: CSSProperties }>(child)
            ? cloneElement(child, {
                style: { ...cssVars({ '--cs-stagger-index': i }), ...child.props.style },
              })
            : child,
        )}
      </ul>
    </SizeContext.Provider>
  );
}

/** One finding: a severity mark, the title with where it happens, and an optional action. */
export function PolicyFindingsItem({
  severity,
  title,
  location,
  action,
  className,
  ...props
}: PolicyFindingsItemProps): JSX.Element {
  const { word, Glyph } = SEVERITY[severity ?? 'error'];
  const size = useContext(SizeContext);
  return (
    <li
      data-slot="policy-findings-finding"
      data-severity={severity ?? 'error'}
      className={cn(policyFindingsFindingVariants({ size }), className)}
      {...props}
    >
      <span
        data-slot="policy-findings-severity"
        className={policyFindingsSeverityVariants({ severity })}
      >
        <Glyph aria-hidden />
        <span className="sr-only">{word}</span>
      </span>
      <div data-slot="policy-findings-body" className={policyFindingsBodyVariants()}>
        <b data-slot="policy-findings-title" className={policyFindingsTitleVariants({ size })}>
          {title}
        </b>
        <div
          data-slot="policy-findings-location"
          className={policyFindingsLocationVariants({ size })}
        >
          {location}
        </div>
      </div>
      {action !== null && action !== undefined && (
        <div data-slot="policy-findings-action" className={policyFindingsActionVariants()}>
          {action}
        </div>
      )}
    </li>
  );
}
