import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'hunk Accept decides',
    props: {
      decision: 'pending',
    },
    steps: [
      {
        do: 'click',
        slot: 'hunk-accept',
      },
    ],
    expect: [
      {
        event: 'onDecide',
        args: [
          'accepted',
        ],
      },
    ],
  },
  {
    name: 'hunk Reject decides',
    props: {
      decision: 'pending',
    },
    steps: [
      {
        do: 'click',
        slot: 'hunk-reject',
      },
    ],
    expect: [
      {
        event: 'onDecide',
        args: [
          'rejected',
        ],
      },
    ],
  },
  {
    name: 'a decided hunk shows its button pressed',
    props: {
      decision: 'accepted',
    },
    steps: [],
    expect: [
      {
        slot: 'hunk-accept',
        attr: {
          'aria-pressed': 'true',
        },
      },
      {
        slot: 'hunk-reject',
        attr: {
          'aria-pressed': 'false',
        },
      },
      {
        slot: 'hunk',
        attr: {
          'data-decision': 'accepted',
        },
      },
    ],
  },
  {
    name: 'line comment button reports',
    props: {
      decision: 'pending',
    },
    steps: [
      {
        do: 'click',
        slot: 'comment-add',
      },
    ],
    expect: [
      {
        event: 'onComment',
        calls: 1,
      },
    ],
  },
  {
    name: 'Accept reports',
    steps: [
      {
        do: 'click',
        slot: 'accept',
      },
    ],
    expect: [
      {
        event: 'onAccept',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
