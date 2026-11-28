import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'invalid height is marked',
    props: {
      invalid: {
        height: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'height',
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
        slot: 'width',
      },
    ],
    expect: [
      {
        event: 'onFieldFocus',
        args: [
          {
            field: 'width',
          },
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'select mode renders a combobox',
    props: {
      modeControl: 'select',
    },
    steps: [],
    expect: [
      {
        slot: 'mode',
        attr: {
          role: 'combobox',
        },
      },
    ],
  },
  {
    name: 'readOnly width is busy',
    props: {
      readOnly: {
        width: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'width',
        attr: {
          'aria-busy': 'true',
        },
      },
    ],
  },
  {
    name: 'mixed lock is exposed',
    props: {
      lockRatio: null,
    },
    steps: [],
    expect: [
      {
        slot: 'lock',
        attr: {
          'aria-pressed': 'mixed',
        },
      },
    ],
  },
  {
    name: 'lock click turns it off',
    props: {
      lockRatio: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'lock',
      },
    ],
    expect: [
      {
        event: 'onLockChange',
        args: [
          false,
        ],
      },
    ],
  },
  {
    name: 'flip click turns it on',
    props: {
      flipX: false,
    },
    steps: [
      {
        do: 'click',
        slot: 'flip-x',
      },
    ],
    expect: [
      {
        event: 'onFlipChange',
        args: [
          {
            axis: 'x',
            on: true,
          },
        ],
      },
    ],
  },
  {
    name: 'constraints click',
    steps: [
      {
        do: 'click',
        slot: 'constraints',
      },
    ],
    expect: [
      {
        event: 'onConstraintsClick',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
