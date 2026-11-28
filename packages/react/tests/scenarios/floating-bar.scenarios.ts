import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click activates the first item',
    steps: [
      {
        do: 'click',
        slot: 'item',
      },
    ],
    expect: [
      {
        event: 'onClick',
        calls: 1,
      },
    ],
  },
  {
    name: 'Enter activates the focused item',
    steps: [
      {
        do: 'focus',
        slot: 'item',
      },
      {
        do: 'press',
        key: 'Enter',
      },
    ],
    expect: [
      {
        event: 'onClick',
        calls: 1,
      },
    ],
  },
  {
    name: 'vertical ArrowDown moves roving focus',
    props: {
      orientation: 'vertical',
    },
    steps: [
      {
        do: 'focus',
        slot: 'item',
      },
      {
        do: 'press',
        key: 'ArrowDown',
      },
    ],
    expect: [
      {
        slot: 'item',
        attr: {
          tabindex: '-1',
        },
      },
    ],
  },
  {
    name: 'vertical ignores ArrowRight',
    props: {
      orientation: 'vertical',
    },
    steps: [
      {
        do: 'focus',
        slot: 'item',
      },
      {
        do: 'press',
        key: 'ArrowRight',
      },
    ],
    expect: [
      {
        slot: 'item',
        attr: {
          tabindex: '0',
        },
      },
    ],
  },
  {
    name: 'horizontal ignores ArrowDown',
    steps: [
      {
        do: 'focus',
        slot: 'item',
      },
      {
        do: 'press',
        key: 'ArrowDown',
      },
    ],
    expect: [
      {
        slot: 'item',
        attr: {
          tabindex: '0',
        },
      },
    ],
  },
  {
    name: 'vertical exposes aria-orientation',
    props: {
      orientation: 'vertical',
    },
    steps: [],
    expect: [
      {
        slot: 'root',
        attr: {
          role: 'toolbar',
          'aria-orientation': 'vertical',
        },
      },
    ],
  },
  {
    name: 'horizontal exposes aria-orientation',
    steps: [],
    expect: [
      {
        slot: 'root',
        attr: {
          'aria-orientation': 'horizontal',
        },
      },
    ],
  },
  {
    name: 'disabled blocks activation',
    props: {
      disabled: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'item',
      },
    ],
    expect: [
      {
        event: 'onClick',
        calls: 0,
      },
    ],
  },
] satisfies Scenario[];
