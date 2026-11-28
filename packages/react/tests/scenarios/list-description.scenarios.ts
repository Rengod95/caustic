import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'copy reports the value',
    props: {
      copyValue: 'ws_8f2a91c4',
    },
    steps: [
      {
        do: 'hover',
        slot: 'row',
      },
      {
        do: 'click',
        slot: 'action',
      },
    ],
    expect: [
      {
        event: 'onCopy',
        args: [
          'ws_8f2a91c4',
        ],
      },
    ],
  },
] satisfies Scenario[];
