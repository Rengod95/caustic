import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'Enter runs the highlighted command',
    steps: [
      {
        do: 'focus',
        slot: 'search',
      },
      {
        do: 'press',
        key: 'ArrowDown',
      },
      {
        do: 'press',
        key: 'Enter',
      },
    ],
    expect: [
      {
        event: 'onSelect',
        args: [
          'new-frame',
        ],
      },
    ],
  },
  {
    name: 'Escape closes',
    steps: [
      {
        do: 'focus',
        slot: 'search',
      },
      {
        do: 'press',
        key: 'Escape',
      },
    ],
    expect: [
      {
        event: 'onOpenChange',
        args: [
          false,
        ],
      },
    ],
  },
] satisfies Scenario[];
