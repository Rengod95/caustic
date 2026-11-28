import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'hover opens',
    props: {
      delayDuration: 0,
    },
    steps: [
      {
        do: 'hover',
        slot: 'trigger',
      },
    ],
    expect: [
      {
        visible: 'root',
      },
      {
        event: 'onOpenChange',
        args: [
          true,
        ],
      },
    ],
  },
  {
    name: 'focus opens',
    props: {
      delayDuration: 0,
    },
    steps: [
      {
        do: 'focus',
        slot: 'trigger',
      },
    ],
    expect: [
      {
        visible: 'root',
      },
    ],
  },
  {
    name: 'Escape closes',
    props: {
      delayDuration: 0,
      defaultOpen: true,
    },
    steps: [
      {
        do: 'focus',
        slot: 'trigger',
      },
      {
        do: 'press',
        key: 'Escape',
      },
    ],
    expect: [
      {
        hidden: 'root',
      },
    ],
  },
] satisfies Scenario[];
