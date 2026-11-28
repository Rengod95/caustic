import type { ReactNode } from 'react';

/**
 * A fixture tells the unit-test harness and the docs app how to render a component.
 * - render(props): one instance for generated cases (variant × size × state) and scenarios.
 *   Event props (onClick, onValueChange…) are injected by the harness to record calls.
 * - examples: one renderer per example, shown in the docs and rendered by the unit tests.
 */
export interface Fixture {
  id: string;
  render: (props: Record<string, unknown>) => ReactNode;
  examples: Record<string, () => ReactNode>;
  /** Optional wrapper for cases (e.g. a fixed-width column or an open overlay container). */
  frame?: (children: ReactNode) => ReactNode;
}

export const defineFixture = (f: Fixture) => f;

/** The props without the given keys: the harness injects a recorder for every event of the catalog entry, including events of parts, which the root must not receive. */
export function without(props: Record<string, unknown>, ...keys: string[]): Record<string, unknown> {
  return Object.fromEntries(Object.entries(props).filter(([key]) => !keys.includes(key)));
}
