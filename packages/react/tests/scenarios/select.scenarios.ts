import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'trigger opens the list',
    steps: [
      {
        do: 'click',
        slot: 'trigger',
      },
    ],
    expect: [
      {
        event: 'onOpenChange',
        args: [
          true,
        ],
      },
    ],
  },
  {
    name: 'choosing an option reports the value',
    props: {
      inline: true,
      defaultOpen: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'option',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 1,
      },
    ],
  },
  {
    name: 'Escape closes',
    props: {
      inline: true,
      defaultOpen: true,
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
