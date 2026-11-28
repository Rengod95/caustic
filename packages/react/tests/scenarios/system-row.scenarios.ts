import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'the action reports a press',
    props: {
      actionLabel: 'Open',
    },
    steps: [
      {
        do: 'click',
        slot: 'action',
      },
    ],
    expect: [
      {
        event: 'onAction',
        calls: 1,
      },
    ],
  },
  {
    name: 'no action by default',
    steps: [],
    expect: [
      {
        hidden: 'action',
      },
    ],
  },
] satisfies Scenario[];
