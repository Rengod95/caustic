import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click activates',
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
  {
    name: 'Enter activates',
    steps: [
      {
        do: 'focus',
        slot: 'root',
      },
      {
        do: 'press',
        key: 'Enter',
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
    name: 'toggle turns on',
    props: {
      defaultPressed: false,
    },
    steps: [
      {
        do: 'click',
        slot: 'root',
      },
    ],
    expect: [
      {
        event: 'onPressedChange',
        args: [
          true,
        ],
      },
      {
        slot: 'root',
        attr: {
          'aria-pressed': 'true',
          'data-state': 'on',
        },
      },
    ],
  },
  {
    name: 'toggle turns off',
    props: {
      defaultPressed: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'root',
      },
    ],
    expect: [
      {
        event: 'onPressedChange',
        args: [
          false,
        ],
      },
      {
        slot: 'root',
        attr: {
          'aria-pressed': 'false',
          'data-state': 'off',
        },
      },
    ],
  },
  {
    name: 'disabled blocks activation',
    props: {
      disabled: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'root',
      },
    ],
    expect: [
      {
        event: 'onClick',
        calls: 0,
      },
    ],
  },
] satisfies Scenario[];
