import type { Scenario } from '../scenario-types.ts';

export default [
  {
    name: 'click',
    steps: [
      {
        do: 'click',
        slot: 'root',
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
