import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'ArrowRight adds a degree',
    props: {
      defaultValue: 90,
    },
    steps: [
      {
        do: 'focus',
        slot: 'root',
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
          91,
        ],
      },
    ],
  },
  {
    name: 'Shift+ArrowLeft subtracts 15',
    props: {
      defaultValue: 90,
    },
    steps: [
      {
        do: 'focus',
        slot: 'root',
      },
      {
        do: 'press',
        key: 'Shift+ArrowLeft',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          75,
        ],
      },
    ],
  },
  {
    name: 'wraps below zero',
    props: {
      defaultValue: 0,
    },
    steps: [
      {
        do: 'focus',
        slot: 'root',
      },
      {
        do: 'press',
        key: 'ArrowLeft',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          359,
        ],
      },
    ],
  },
  {
    name: 'disabled ignores keys',
    props: {
      defaultValue: 90,
      disabled: true,
    },
    steps: [
      {
        do: 'focus',
        slot: 'root',
      },
      {
        do: 'press',
        key: 'ArrowRight',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 0,
      },
    ],
  },
] satisfies Scenario[];
