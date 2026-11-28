import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'dismiss',
    props: {
      dismissible: true,
      dismissLabel: 'Dismiss',
    },
    steps: [
      {
        do: 'click',
        slot: 'dismiss',
      },
    ],
    expect: [
      {
        event: 'onDismiss',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
