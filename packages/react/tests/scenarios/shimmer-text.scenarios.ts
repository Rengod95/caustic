import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'moving by default',
    steps: [],
    expect: [
      {
        slot: 'root',
        attr: {
          'data-active': 'true',
        },
      },
    ],
  },
  {
    name: 'finished is plain',
    props: {
      active: false,
    },
    steps: [],
    expect: [
      {
        slot: 'root',
        attr: {
          'data-active': 'false',
        },
      },
    ],
  },
] satisfies Scenario[];
