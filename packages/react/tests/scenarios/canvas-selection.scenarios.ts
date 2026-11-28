import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'pressing a handle reports it',
    props: {
      mode: 'select',
      handles: 'all',
    },
    steps: [
      {
        do: 'click',
        slot: 'handle',
      },
    ],
    expect: [
      {
        event: 'onHandlePointerDown',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
