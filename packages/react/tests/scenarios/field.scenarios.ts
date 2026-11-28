import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'label focuses the control',
    steps: [
      {
        do: 'click',
        slot: 'label',
      },
    ],
    expect: [
      {
        focused: 'root',
      },
    ],
  },
  {
    name: 'error text is announced',
    props: {
      error: 'Use lowercase letters, numbers and dashes.',
    },
    steps: [],
    expect: [
      {
        slot: 'error',
        attr: {
          role: 'alert',
        },
      },
    ],
  },
  {
    name: 'multiControl labels the group',
    props: {
      multiControl: true,
      label: 'Verification code',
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
] satisfies Scenario[];
