import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'ArrowRight selects the next theme',
    steps: [
      {
        do: 'focus',
        slot: 'item',
      },
      {
        do: 'press',
        key: 'ArrowRight',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          'swiss',
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'selected card is checked',
    steps: [],
    expect: [
      {
        slot: 'item',
        attr: {
          'aria-checked': 'true',
        },
      },
    ],
  },
] satisfies Scenario[];
