// The `caustic check` rule set. Ids, severities and one-line meanings; skills/caustic/reference/check.md has a section
// per rule (marked <!-- rule:<id> -->) that `docs` points to.
export type Severity = 'error' | 'warning' | 'advisory';

export type RuleId =
  | 'token-unknown-class'
  | 'token-literal'
  | 'token-dark-variant'
  | 'component-unknown'
  | 'prop-unknown'
  | 'prop-invalid-value'
  | 'prop-deprecated'
  | 'prop-missing-label'
  | 'compose-outside-parent'
  | 'compose-reinvented'
  | 'compose-multi-primary'
  | 'layout-sibling-margin'
  | 'layout-card-in-card'
  | 'typo-semibold-banned'
  | 'typo-raw-measure'
  | 'geometry-depth-double'
  | 'motion-literal'
  | 'motion-overshoot'
  | 'a11y-click-on-static'
  | 'a11y-tabindex-positive'
  | 'a11y-img-alt'
  | 'a11y-aria-hidden-focusable';

export type Rule = { id: RuleId; severity: Severity; description: string };

export const rules: Rule[] = [
  {
    id: 'token-unknown-class',
    severity: 'error',
    description: 'A className utility that the Caustic theme does not produce.',
  },
  {
    id: 'token-literal',
    severity: 'error',
    description:
      'A literal colour (error) or px/rem length in an arbitrary value or a style object; lengths are warnings except on type, radius and shadow (hairlines and custom properties allowed).',
  },
  {
    id: 'token-dark-variant',
    severity: 'error',
    description: 'The dark: variant; theming is automatic through the semantic tokens.',
  },
  {
    id: 'component-unknown',
    severity: 'error',
    description: 'A named import from @caustic-ui/react that the catalog does not export.',
  },
  {
    id: 'prop-unknown',
    severity: 'error',
    description: 'A prop the Caustic component does not accept.',
  },
  {
    id: 'prop-invalid-value',
    severity: 'error',
    description: "A string literal outside the prop's values (variant, size, tone …).",
  },
  {
    id: 'prop-deprecated',
    severity: 'advisory',
    description:
      'A prop or value the catalog marks deprecated; it still works, the current name is preferred.',
  },
  {
    id: 'prop-missing-label',
    severity: 'warning',
    description:
      'A component that needs an accessible name has no aria-label, aria-labelledby, label, title or text.',
  },
  {
    id: 'compose-outside-parent',
    severity: 'error',
    description: 'A compound part rendered outside its parent component.',
  },
  {
    id: 'compose-reinvented',
    severity: 'warning',
    description: 'Raw HTML that a Caustic component covers, in a file that already uses Caustic.',
  },
  {
    id: 'compose-multi-primary',
    severity: 'warning',
    description:
      'Two or more non-danger solid <Button> elements inside the same <section>, <header>, <footer>, <CardFooter>, or <DialogFooter> scope.',
  },
  {
    id: 'layout-sibling-margin',
    severity: 'warning',
    description:
      'A positive sibling margin (mt-*, mb-*, ml-*, mr-*, ms-*, me-*, space-x-*, space-y-*) on a JSX element; space siblings with parent flex/grid gap-* instead.',
  },
  {
    id: 'layout-card-in-card',
    severity: 'error',
    description: '<Card> or <WellCard> nested inside another <Card> or <WellCard>.',
  },
  {
    id: 'typo-semibold-banned',
    severity: 'warning',
    description:
      'font-semibold in a class string; Caustic typography uses font-normal (400) and font-medium (500) only.',
  },
  {
    id: 'typo-raw-measure',
    severity: 'warning',
    description:
      'A raw max-w-[Nch] measure; use max-w-measure-narrow, max-w-measure-body, or max-w-measure-prose.',
  },
  {
    id: 'geometry-depth-double',
    severity: 'error',
    description:
      'shadow-edge or shadow-edge-strong coexisting with shadow-sm, shadow-md, or shadow-lg in the same unprefixed state on a JSX element.',
  },
  {
    id: 'motion-literal',
    severity: 'warning',
    description:
      'A literal duration, delay or cubic-bezier easing in an arbitrary class or an inline transition/animation style, instead of the motion tokens.',
  },
  {
    id: 'motion-overshoot',
    severity: 'warning',
    description:
      'An easing curve that overshoots its target (a cubic-bezier or linear() above 1 or below 0) outside the ease-spring-soft token.',
  },
  {
    id: 'a11y-click-on-static',
    severity: 'warning',
    description:
      'An onClick on a non-interactive element (div, span, li …) without a role and a tabIndex, so keyboard users cannot reach it.',
  },
  {
    id: 'a11y-tabindex-positive',
    severity: 'warning',
    description: 'A tabIndex above 0, which overrides the natural focus order.',
  },
  {
    id: 'a11y-img-alt',
    severity: 'error',
    description: 'An <img> without an alt attribute (use alt="" for a decorative image).',
  },
  {
    id: 'a11y-aria-hidden-focusable',
    severity: 'error',
    description:
      'aria-hidden on an element that can take focus, which leaves keyboard users on an element screen readers skip.',
  },
];

export const ruleIds: RuleId[] = rules.map((r) => r.id);
const ruleIdSet = new Set<string>(ruleIds);
/** Whether a string (from the command line or .caustic/config.json) names a rule of this set. */
export function isRuleId(value: string): value is RuleId {
  return ruleIdSet.has(value);
}
export const ruleById: Map<RuleId, Rule> = new Map(rules.map((r) => [r.id, r]));
export const docsFor = (id: string) => `skills/caustic/reference/check.md#${id}`;
