import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'activate',
    props: {},
    steps: [
      {
        do: 'click',
        slot: 'face',
      },
    ],
    expect: [
      {
        event: 'onClick',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
