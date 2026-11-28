import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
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
  {
    name: 'click chooses the tile',
    props: {},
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
          'svg',
        ],
        calls: 1,
      },
      {
        slot: 'item',
        attr: {
          role: 'radio',
        },
      },
    ],
  },
  {
    name: 'the chosen tile is marked by the inversion, not a check',
    props: {
      defaultValue: 'svg',
    },
    steps: [],
    expect: [
      {
        hidden: 'check',
      },
    ],
  },
  {
    name: 'check on shows the check',
    props: {
      defaultValue: 'svg',
      check: true,
    },
    steps: [],
    expect: [
      {
        visible: 'check',
      },
    ],
  },
  {
    name: 'a chosen disabled tile shows the check',
    props: {
      defaultValue: 'svg',
      disabled: true,
    },
    steps: [],
    expect: [
      {
        visible: 'check',
      },
    ],
  },
] satisfies Scenario[];
