import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'invalid size is marked',
    props: {
      invalid: {
        size: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'size',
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
        slot: 'size',
      },
    ],
    expect: [
      {
        event: 'onFieldFocus',
        args: [
          {
            field: 'size',
          },
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'details can be hidden',
    props: {
      showDetails: false,
    },
    steps: [],
    expect: [
      {
        hidden: 'details',
      },
    ],
  },
  {
    name: 'readOnly size is busy',
    props: {
      readOnly: {
        size: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'size',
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
