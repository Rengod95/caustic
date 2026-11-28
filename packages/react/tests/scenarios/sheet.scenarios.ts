import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'Escape closes',
    props: {
      inline: true,
      defaultOpen: true,
      title: 'Filters',
    },
    steps: [
      {
        do: 'focus',
        slot: 'root',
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
