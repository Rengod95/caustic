import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click selects a round',
    steps: [
      {
        do: 'click',
        slot: 'round',
      },
    ],
    expect: [
      {
        event: 'onSelectedRoundChange',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
