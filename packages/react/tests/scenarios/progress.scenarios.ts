import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'reports value',
    props: {
      value: 40,
    },
    steps: [],
    expect: [
      {
        attr: {
          'aria-valuenow': '40',
        },
      },
    ],
  },
  {
    name: 'reports max',
    props: {
      value: 40,
      max: 80,
    },
    steps: [],
    expect: [
      {
        attr: {
          'aria-valuenow': '40',
          'aria-valuemax': '80',
          'aria-valuemin': '0',
        },
      },
    ],
  },
  {
    name: 'clamps to max',
    props: {
      value: 150,
      max: 100,
    },
    steps: [],
    expect: [
      {
        attr: {
          'aria-valuenow': '100',
        },
      },
    ],
  },
  {
    name: 'meter reads danger at max',
    props: {
      kind: 'meter',
      value: 100,
    },
    steps: [],
    expect: [
      {
        attr: {
          role: 'meter',
          'data-tone': 'danger',
        },
      },
    ],
  },
  {
    name: 'meter reads warning at high',
    props: {
      kind: 'meter',
      value: 60,
      high: 50,
    },
    steps: [],
    expect: [
      {
        attr: {
          'data-tone': 'warning',
        },
      },
    ],
  },
  {
    name: 'ring reports value',
    props: {
      layout: 'ring',
      value: 40,
    },
    steps: [],
    expect: [
      {
        attr: {
          'aria-valuenow': '40',
          'data-layout': 'ring',
        },
      },
    ],
  },
] satisfies Scenario[];
