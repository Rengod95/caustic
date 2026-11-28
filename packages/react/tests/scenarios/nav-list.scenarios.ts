import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click reports',
    steps: [
      {
        do: 'click',
        slot: 'link',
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
    name: 'click selects',
    steps: [
      {
        do: 'click',
        slot: 'link',
      },
    ],
    expect: [
      {
        event: 'onSelect',
        calls: 1,
      },
    ],
  },
  {
    name: 'click adds',
    steps: [
      {
        do: 'click',
        slot: 'add',
      },
    ],
    expect: [
      {
        event: 'onAdd',
        calls: 1,
      },
    ],
  },
  {
    name: 'disclosure toggles',
    props: {
      defaultExpanded: false,
    },
    steps: [
      {
        do: 'click',
        slot: 'link',
      },
    ],
    expect: [
      {
        event: 'onExpandedChange',
        args: [
          true,
        ],
      },
    ],
  },
  {
    name: 'current item is marked',
    props: {
      current: true,
    },
    steps: [],
    expect: [
      {
        slot: 'link',
        attr: {
          'aria-current': 'page',
        },
      },
    ],
  },
] satisfies Scenario[];
