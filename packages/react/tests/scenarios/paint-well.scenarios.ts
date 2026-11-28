import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'invalid alpha is marked',
    props: {
      invalid: {
        alpha: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'alpha',
        attr: {
          'data-invalid': 'true',
        },
      },
    ],
  },
  {
    name: 'detach can be hidden',
    props: {
      token: 'accent/solid',
      detachable: false,
    },
    steps: [],
    expect: [
      {
        hidden: 'detach',
      },
    ],
  },
  {
    name: 'focus reports the field',
    steps: [
      {
        do: 'focus',
        slot: 'alpha',
      },
    ],
    expect: [
      {
        event: 'onFieldFocus',
        args: [
          {
            field: 'alpha',
          },
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'readOnly row is busy',
    props: {
      readOnly: {
        hex: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'hex',
        attr: {
          'aria-busy': 'true',
        },
      },
    ],
  },
  {
    name: 'well click',
    steps: [
      {
        do: 'click',
        slot: 'well',
      },
    ],
    expect: [
      {
        event: 'onWellClick',
        calls: 1,
      },
    ],
  },
  {
    name: 'bound row shows the token chip, not the hex field',
    props: {
      token: 'accent/solid',
    },
    steps: [],
    expect: [
      {
        visible: 'token',
      },
      {
        hidden: 'hex',
      },
    ],
  },
  {
    name: 'detach click',
    props: {
      token: 'accent/solid',
    },
    steps: [
      {
        do: 'click',
        slot: 'detach',
      },
    ],
    expect: [
      {
        event: 'onDetach',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
