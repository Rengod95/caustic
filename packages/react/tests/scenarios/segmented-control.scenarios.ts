import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'arrow selects next',
    props: {
      defaultValue: 'design',
    },
    steps: [
      {
        do: 'focus',
        slot: 'item',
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
          'prototype',
        ],
      },
    ],
  },
  {
    name: 'click selects a segment',
    props: {
      defaultValue: 'design',
    },
    steps: [
      {
        do: 'click',
        slot: 'item',
      },
    ],
    expect: [
      {
        slot: 'item',
        attr: {
          'aria-checked': 'true',
        },
      },
    ],
  },
  {
    name: 'disabled ignores arrows',
    props: {
      disabled: true,
      defaultValue: 'design',
    },
    steps: [
      {
        do: 'focus',
        slot: 'item',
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
