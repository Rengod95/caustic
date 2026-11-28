import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'multiple: click turns an item on',
    props: {
      type: 'multiple',
      defaultValue: [],
    },
    steps: [
      {
        do: 'click',
        slot: 'item',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 1,
      },
      {
        slot: 'item',
        attr: {
          'data-state': 'on',
          'aria-pressed': 'true',
        },
      },
    ],
  },
  {
    name: 'multiple: click turns it off again',
    props: {
      type: 'multiple',
      defaultValue: [
        'bold',
      ],
    },
    steps: [
      {
        do: 'click',
        slot: 'item',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          [],
        ],
      },
      {
        slot: 'item',
        attr: {
          'data-state': 'off',
          'aria-pressed': 'false',
        },
      },
    ],
  },
  {
    name: 'single: clicking the on item keeps it on',
    props: {
      type: 'single',
      defaultValue: 'left',
    },
    steps: [
      {
        do: 'click',
        slot: 'item',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 0,
      },
      {
        slot: 'item',
        attr: {
          'data-state': 'on',
        },
      },
    ],
  },
  {
    name: 'disabled ignores clicks',
    props: {
      disabled: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'item',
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
