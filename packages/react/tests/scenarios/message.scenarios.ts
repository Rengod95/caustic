import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'copy',
    props: {
      copyLabel: 'Copy',
    },
    steps: [
      {
        do: 'click',
        slot: 'copy',
      },
    ],
    expect: [
      {
        event: 'onCopy',
        calls: 1,
      },
    ],
  },
  {
    name: 'retry',
    props: {
      retryLabel: 'Retry',
    },
    steps: [
      {
        do: 'click',
        slot: 'retry',
      },
    ],
    expect: [
      {
        event: 'onRetry',
        calls: 1,
      },
    ],
  },
  {
    name: 'streaming is busy',
    props: {
      streaming: true,
    },
    steps: [],
    expect: [
      {
        slot: 'root',
        attr: {
          'aria-busy': 'true',
        },
      },
      {
        slot: 'body',
        attr: {
          'data-streaming': 'true',
        },
      },
    ],
  },
] satisfies Scenario[];
