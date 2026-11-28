import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'action fires',
    props: {
      actionLabel: 'Open',
      duration: 0,
    },
    steps: [
      {
        do: 'click',
        slot: 'action',
      },
    ],
    expect: [
      {
        event: 'onAction',
        calls: 1,
      },
    ],
  },
  {
    name: 'close button dismisses',
    props: {
      dismissLabel: 'Dismiss',
      duration: 0,
    },
    steps: [
      {
        do: 'click',
        slot: 'close',
      },
    ],
    expect: [
      {
        event: 'onDismiss',
        calls: 1,
      },
    ],
  },
  {
    name: 'Escape dismisses',
    props: {
      duration: 0,
    },
    steps: [
      {
        do: 'focus',
        slot: 'root',
      },
      {
        do: 'press',
        key: 'Escape',
      },
    ],
    expect: [
      {
        event: 'onDismiss',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
