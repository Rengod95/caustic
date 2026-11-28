import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'embedded has no header',
    props: {
      embedded: true,
    },
    steps: [],
    expect: [
      {
        hidden: 'header',
      },
      {
        hidden: 'close',
      },
    ],
  },
  {
    name: 'embedded is a group, not a dialog',
    props: {
      embedded: true,
    },
    steps: [],
    expect: [
      {
        slot: 'root',
        attr: {
          role: 'group',
        },
      },
    ],
  },
  {
    name: 'invalid hex is marked',
    props: {
      invalid: {
        hex: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'hex',
        attr: {
          'data-invalid': 'true',
        },
      },
    ],
  },
  {
    name: 'readOnly picker is busy',
    props: {
      readOnly: {
        plane: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'plane',
        attr: {
          'aria-busy': 'true',
        },
      },
    ],
  },
  {
    name: 'plane ArrowRight raises saturation',
    steps: [
      {
        do: 'focus',
        slot: 'plane-thumb',
      },
      {
        do: 'press',
        key: 'ArrowRight',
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
    name: 'disabled plane ignores keys',
    props: {
      disabled: {
        plane: true,
      },
    },
    steps: [
      {
        do: 'focus',
        slot: 'plane-thumb',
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
  {
    name: 'swatch click picks',
    steps: [
      {
        do: 'click',
        slot: 'swatch',
        nth: 1,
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
    name: 'close button',
    steps: [
      {
        do: 'click',
        slot: 'close',
      },
    ],
    expect: [
      {
        event: 'onClose',
        calls: 1,
      },
    ],
  },
  {
    name: 'type click',
    steps: [
      {
        do: 'click',
        slot: 'type',
      },
    ],
    expect: [
      {
        event: 'onPaintTypeChange',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
