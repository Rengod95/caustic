import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click remove',
    props: {
      radius: 'sm',
      variant: 'surface',
    },
    steps: [
      {
        do: 'click',
        slot: 'remove',
      },
    ],
    expect: [
      {
        event: 'onRemove',
        calls: 1,
      },
    ],
  },
  {
    name: 'Enter on remove',
    props: {
      radius: 'sm',
      variant: 'surface',
    },
    steps: [
      {
        do: 'focus',
        slot: 'remove',
      },
      {
        do: 'press',
        key: 'Enter',
      },
    ],
    expect: [
      {
        event: 'onRemove',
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
        },
      },
      {
        visible: 'check',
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
        },
      },
    ],
  },
] satisfies Scenario[];
