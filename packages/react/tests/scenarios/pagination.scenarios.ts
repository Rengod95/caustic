import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click selects a page',
    props: {
      pageCount: 12,
      defaultValue: 2,
    },
    steps: [
      {
        do: 'click',
        slot: 'page',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 1,
      },
    ],
  },
  {
    name: 'icon steps keep the name',
    props: {
      pageCount: 12,
      defaultValue: 2,
      stepLabel: 'icon',
    },
    steps: [],
    expect: [
      {
        slot: 'prev',
        attr: {
          'aria-label': 'Previous page',
        },
      },
    ],
  },
  {
    name: 'Next steps forward',
    props: {
      pageCount: 12,
      defaultValue: 2,
    },
    steps: [
      {
        do: 'click',
        slot: 'next',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          3,
        ],
      },
    ],
  },
] satisfies Scenario[];
