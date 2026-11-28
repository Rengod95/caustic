import type { Scenario } from '../scenario-types.ts';

export default [
  {
    name: 'invalid weight is marked',
    props: {
      invalid: {
        weight: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'weight',
        attr: {
          'data-invalid': 'true',
        },
      },
    ],
  },
  {
    name: 'focus reports the field',
    steps: [
      {
        do: 'focus',
        slot: 'weight',
      },
    ],
    expect: [
      {
        event: 'onFieldFocus',
        args: [
          {
            field: 'weight',
          },
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'reserved weight is busy',
    props: {
      reserved: {
        weight: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'weight',
        attr: {
          'aria-busy': 'true',
        },
      },
    ],
  },
  {
    name: 'details click',
    steps: [
      {
        do: 'click',
        slot: 'details',
      },
    ],
    expect: [
      {
        event: 'onDetailsClick',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
