import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'Escape closes',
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
  {
    name: 'close control closes',
    props: {
      showClose: true,
      closeLabel: 'Close',
    },
    steps: [
      {
        do: 'click',
        slot: 'close',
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
  {
    name: 'sectioned close control closes',
    props: {
      title: 'Rename project',
      showClose: true,
      closeLabel: 'Close',
    },
    steps: [
      {
        do: 'click',
        slot: 'close',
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
