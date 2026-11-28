import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click selects a cell',
    props: {
      defaultValue: 'middle-left',
    },
    steps: [
      {
        do: 'click',
        slot: 'cell',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          'top-left',
        ],
      },
      {
        slot: 'cell',
        attr: {
          'aria-checked': 'true',
        },
      },
    ],
  },
  {
    name: 'ArrowRight moves right',
    props: {
      defaultValue: 'top-left',
    },
    steps: [
      {
        do: 'focus',
        slot: 'cell',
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
          'top-center',
        ],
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
        slot: 'cell',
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
