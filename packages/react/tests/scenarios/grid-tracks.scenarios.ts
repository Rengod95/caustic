import type { Scenario } from '../scenario-types.ts';

export default [
  {
    name: 'remove deletes a track',
    steps: [
      {
        do: 'click',
        slot: 'remove',
      },
    ],
    expect: [
      {
        event: 'onTracksChange',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
