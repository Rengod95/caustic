import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'hex space',
    props: {
      defaultSpace: 'hex',
    },
    steps: [],
    expect: [
      {
        slot: 'root',
        attr: {
          'data-space': 'hex',
        },
      },
    ],
  },
] satisfies Scenario[];
