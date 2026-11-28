import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'release: unreadable text stays a draft',
    props: {
      commitMode: 'release',
      min: 0,
      max: 1000,
    },
    steps: [
      {
        do: 'click',
        slot: 'control',
      },
      {
        do: 'press',
        key: 'Control+A',
      },
      {
        do: 'type',
        text: 'x',
      },
      {
        do: 'press',
        key: 'Enter',
      },
    ],
    expect: [
      {
        event: 'onDraftChange',
        calls: 1,
      },
      {
        event: 'onValueChange',
        calls: 0,
      },
      {
        slot: 'control',
        attr: {
          'aria-invalid': 'true',
        },
      },
    ],
  },
  {
    name: 'release: out of range is reported, not clamped',
    props: {
      commitMode: 'release',
      min: 0,
      max: 100,
    },
    steps: [
      {
        do: 'click',
        slot: 'control',
      },
      {
        do: 'press',
        key: 'Control+A',
      },
      {
        do: 'type',
        text: '500',
      },
      {
        do: 'press',
        key: 'Enter',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 0,
      },
      {
        slot: 'control',
        attr: {
          'aria-invalid': 'true',
        },
      },
    ],
  },
  {
    name: 'release: a valid value commits once on Enter',
    props: {
      commitMode: 'release',
    },
    steps: [
      {
        do: 'click',
        slot: 'control',
      },
      {
        do: 'press',
        key: 'Control+A',
      },
      {
        do: 'type',
        text: '128',
      },
      {
        do: 'press',
        key: 'Enter',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          128,
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'release: blank on a field with a value is an empty error',
    props: {
      commitMode: 'release',
    },
    steps: [
      {
        do: 'click',
        slot: 'control',
      },
      {
        do: 'press',
        key: 'Control+A',
      },
      {
        do: 'press',
        key: 'Backspace',
      },
      {
        do: 'press',
        key: 'Enter',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 0,
      },
      {
        slot: 'control',
        attr: {
          'aria-invalid': 'true',
        },
      },
    ],
  },
  {
    name: 'release: blank on an empty field is not an error',
    props: {
      commitMode: 'release',
      value: null,
      placeholder: 'Mixed',
    },
    steps: [
      {
        do: 'click',
        slot: 'control',
      },
      {
        do: 'press',
        key: 'Backspace',
      },
      {
        do: 'press',
        key: 'Enter',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 0,
      },
      {
        slot: 'control',
        attr: {
          'aria-invalid': 'false',
          placeholder: 'Mixed',
        },
      },
    ],
  },
  {
    name: 'release: Escape drops the draft',
    props: {
      commitMode: 'release',
    },
    steps: [
      {
        do: 'click',
        slot: 'control',
      },
      {
        do: 'type',
        text: 'x',
      },
      {
        do: 'press',
        key: 'Escape',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 0,
      },
      {
        slot: 'control',
        attr: {
          'aria-invalid': 'false',
        },
      },
    ],
  },
  {
    name: 'release: scrub commits once on release',
    props: {
      commitMode: 'release',
    },
    steps: [
      {
        do: 'drag',
        slot: 'label',
        by: {
          x: 20,
          y: 0,
        },
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          370,
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'read-only keeps focus and ignores keys',
    props: {
      readOnly: true,
    },
    steps: [
      {
        do: 'focus',
        slot: 'control',
      },
      {
        do: 'press',
        key: 'ArrowUp',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 0,
      },
      {
        focused: 'control',
      },
      {
        slot: 'root',
        attr: {
          'data-readonly': 'true',
        },
      },
    ],
  },
  {
    name: 'disabled is not editable',
    props: {
      disabled: true,
    },
    steps: [],
    expect: [
      {
        slot: 'control',
        attr: {
          disabled: '',
        },
      },
    ],
  },
  {
    name: 'an empty field shows the placeholder',
    props: {
      value: null,
      placeholder: 'Mixed',
    },
    steps: [],
    expect: [
      {
        slot: 'control',
        attr: {
          placeholder: 'Mixed',
        },
      },
    ],
  },
  {
    name: 'ArrowUp steps',
    steps: [
      {
        do: 'focus',
        slot: 'control',
      },
      {
        do: 'press',
        key: 'ArrowUp',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          361,
        ],
      },
    ],
  },
  {
    name: 'Shift+ArrowDown steps by ten',
    steps: [
      {
        do: 'focus',
        slot: 'control',
      },
      {
        do: 'press',
        key: 'Shift+ArrowDown',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          350,
        ],
      },
    ],
  },
  {
    name: 'scrub the label',
    steps: [
      {
        do: 'drag',
        slot: 'label',
        by: {
          x: 20,
          y: 0,
        },
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          370,
        ],
      },
    ],
  },
  {
    name: 'Enter commits a typed value',
    steps: [
      {
        do: 'click',
        slot: 'control',
      },
      {
        do: 'press',
        key: 'Control+A',
      },
      {
        do: 'type',
        text: '128',
      },
      {
        do: 'press',
        key: 'Enter',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          128,
        ],
      },
    ],
  },
  {
    name: 'Escape reverts',
    steps: [
      {
        do: 'click',
        slot: 'control',
      },
      {
        do: 'type',
        text: '9',
      },
      {
        do: 'press',
        key: 'Escape',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 0,
      },
    ],
  },
] satisfies Scenario[];
