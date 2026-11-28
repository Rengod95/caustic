import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'focused corner is marked on the stage',
    props: {
      preview: true,
    },
    steps: [
      {
        do: 'focus',
        slot: 'corner',
      },
    ],
    expect: [
      {
        slot: 'shape',
        attr: {
          'data-editing': 'tl',
        },
      },
    ],
  },
  {
    name: 'invalid radius is marked',
    props: {
      invalid: {
        radius: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'radius',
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
        slot: 'radius',
      },
    ],
    expect: [
      {
        event: 'onFieldFocus',
        args: [
          {
            field: 'radius',
          },
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'readOnly radius is busy',
    props: {
      readOnly: {
        radius: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'radius',
        attr: {
          'aria-busy': 'true',
        },
      },
    ],
  },
  {
    name: 'mixed independent toggle',
    props: {
      mixed: {
        independent: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'independent',
        attr: {
          'aria-pressed': 'mixed',
        },
      },
    ],
  },
  {
    name: 'independent toggle',
    props: {
      defaultIndependent: false,
    },
    steps: [
      {
        do: 'click',
        slot: 'independent',
      },
    ],
    expect: [
      {
        event: 'onIndependentChange',
        args: [
          true,
        ],
      },
    ],
  },
] satisfies Scenario[];
