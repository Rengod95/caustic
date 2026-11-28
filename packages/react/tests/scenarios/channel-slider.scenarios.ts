import type { Scenario } from '../scenario-types.ts';

export default [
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
