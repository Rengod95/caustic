import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click reports the pin',
    steps: [
      {
        do: 'click',
        slot: 'pin',
      },
    ],
    expect: [
      {
        event: 'onClick',
        calls: 1,
      },
    ],
  },
  {
    name: 'click opens the thread',
    steps: [
      {
        do: 'click',
        slot: 'pin',
      },
    ],
    expect: [
      {
        event: 'onOpenChange',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
