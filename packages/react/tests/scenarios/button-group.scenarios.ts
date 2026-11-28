import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'item click',
    steps: [
      {
        do: 'click',
        slot: 'item',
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
