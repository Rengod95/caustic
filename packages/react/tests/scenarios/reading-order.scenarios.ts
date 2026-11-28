import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'keyboard pick up, move and drop',
    steps: [
      {
        do: 'focus',
        slot: 'row',
      },
      {
        do: 'press',
        key: 'Space',
      },
      {
        do: 'press',
        key: 'ArrowDown',
      },
      {
        do: 'press',
        key: 'Space',
      },
    ],
    expect: [
      {
        event: 'onReorder',
        args: [
          {
            id: 'plan',
            from: 0,
            to: 1,
            order: [
              'price',
              'plan',
              'badge',
              'features',
              'cta',
            ],
          },
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'Escape cancels a pick up',
    steps: [
      {
        do: 'focus',
        slot: 'row',
      },
      {
        do: 'press',
        key: 'Space',
      },
      {
        do: 'press',
        key: 'ArrowDown',
      },
      {
        do: 'press',
        key: 'Escape',
      },
    ],
    expect: [
      {
        event: 'onReorder',
        calls: 0,
      },
    ],
  },
  {
    name: 'row reports the picked up state',
    steps: [
      {
        do: 'focus',
        slot: 'row',
      },
      {
        do: 'press',
        key: 'Space',
      },
    ],
    expect: [
      {
        slot: 'row',
        attr: {
          'aria-pressed': 'true',
        },
      },
    ],
  },
] satisfies Scenario[];
