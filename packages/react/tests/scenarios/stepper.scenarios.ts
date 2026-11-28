import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'the now step is the current step',
    props: {
      value: 1,
    },
    steps: [],
    expect: [
      {
        slot: 'item',
        attr: {
          'aria-current': 'step',
          'data-status': 'current',
        },
      },
    ],
  },
] satisfies Scenario[];
