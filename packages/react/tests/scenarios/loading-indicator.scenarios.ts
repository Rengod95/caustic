import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'has no value',
    steps: [],
    expect: [
      {
        attr: {
          'aria-valuenow': null,
          role: 'progressbar',
        },
      },
    ],
  },
  {
    name: 'ring has no value',
    props: {
      layout: 'ring',
    },
    steps: [],
    expect: [
      {
        attr: {
          'aria-valuenow': null,
          'data-layout': 'ring',
        },
      },
    ],
  },
] satisfies Scenario[];
