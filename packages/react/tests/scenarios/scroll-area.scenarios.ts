import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'overflow state at rest',
    props: {
      label: 'Layers',
    },
    steps: [],
    expect: [
      {
        slot: 'viewport',
        attr: {
          'data-overflow-y-start': 'false',
          'data-overflow-y-end': 'true',
          tabindex: '0',
          role: 'region',
          'aria-label': 'Layers',
        },
      },
    ],
  },
  {
    name: 'ArrowDown scrolls',
    props: {
      label: 'Layers',
    },
    steps: [
      {
        do: 'focus',
        slot: 'viewport',
      },
      {
        do: 'press',
        key: 'ArrowDown',
      },
    ],
    expect: [
      {
        slot: 'viewport',
        attr: {
          'data-overflow-y-start': 'true',
          'data-overflow-y-end': 'true',
        },
      },
    ],
  },
  {
    name: 'End reaches the end',
    props: {
      label: 'Layers',
    },
    steps: [
      {
        do: 'focus',
        slot: 'viewport',
      },
      {
        do: 'press',
        key: 'End',
      },
    ],
    expect: [
      {
        slot: 'viewport',
        attr: {
          'data-overflow-y-start': 'true',
          'data-overflow-y-end': 'false',
        },
      },
    ],
  },
  {
    name: 'Home returns to the start',
    props: {
      label: 'Layers',
    },
    steps: [
      {
        do: 'focus',
        slot: 'viewport',
      },
      {
        do: 'press',
        key: 'End',
      },
      {
        do: 'press',
        key: 'Home',
      },
    ],
    expect: [
      {
        slot: 'viewport',
        attr: {
          'data-overflow-y-start': 'false',
          'data-overflow-y-end': 'true',
        },
      },
    ],
  },
  {
    name: 'PageDown scrolls by a page',
    props: {
      label: 'Layers',
    },
    steps: [
      {
        do: 'focus',
        slot: 'viewport',
      },
      {
        do: 'press',
        key: 'PageDown',
      },
    ],
    expect: [
      {
        slot: 'viewport',
        attr: {
          'data-overflow-y-start': 'true',
        },
      },
    ],
  },
  {
    name: 'horizontal scrolls with ArrowRight',
    props: {
      orientation: 'horizontal',
      label: 'Tokens',
    },
    steps: [
      {
        do: 'focus',
        slot: 'viewport',
      },
      {
        do: 'press',
        key: 'ArrowRight',
      },
    ],
    expect: [
      {
        slot: 'viewport',
        attr: {
          'data-overflow-x-start': 'true',
          'data-overflow-x-end': 'true',
        },
      },
    ],
  },
  {
    name: 'scroll event is reported',
    props: {
      label: 'Layers',
    },
    steps: [
      {
        do: 'focus',
        slot: 'viewport',
      },
      {
        do: 'press',
        key: 'End',
      },
    ],
    expect: [
      {
        event: 'onScroll',
      },
    ],
  },
] satisfies Scenario[];
