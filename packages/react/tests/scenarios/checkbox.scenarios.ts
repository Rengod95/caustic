import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click checks',
    steps: [
      {
        do: 'click',
        slot: 'root',
      },
    ],
    expect: [
      {
        event: 'onCheckedChange',
        args: [
          true,
        ],
      },
      {
        attr: {
          'aria-checked': 'true',
        },
      },
    ],
  },
  {
    name: 'mixed becomes checked',
    props: {
      defaultChecked: 'indeterminate',
    },
    steps: [
      {
        do: 'click',
        slot: 'root',
      },
    ],
    expect: [
      {
        event: 'onCheckedChange',
        args: [
          true,
        ],
      },
    ],
  },
  {
    name: 'Space toggles',
    steps: [
      {
        do: 'focus',
        slot: 'root',
      },
      {
        do: 'press',
        key: 'Space',
      },
    ],
    expect: [
      {
        attr: {
          'aria-checked': 'true',
        },
      },
    ],
  },
  {
    name: 'invalid is announced',
    props: {
      invalid: true,
    },
    steps: [],
    expect: [
      {
        attr: {
          'aria-invalid': 'true',
        },
      },
    ],
  },
] satisfies Scenario[];
