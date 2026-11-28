import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'dropzone is focusable',
    steps: [
      {
        do: 'focus',
        slot: 'dropzone',
      },
    ],
    expect: [
      {
        focused: 'dropzone',
      },
    ],
  },
  {
    name: 'removing a finished file',
    props: {
      files: [
        {
          id: 'f1',
          name: 'brand-guidelines.pdf',
          status: 'done',
          description: '1.2 MB, Uploaded',
        },
      ],
    },
    steps: [
      {
        do: 'click',
        slot: 'item-action',
      },
    ],
    expect: [
      {
        event: 'onRemove',
        args: [
          'f1',
        ],
      },
    ],
  },
  {
    name: 'removing a failed file',
    props: {
      files: [
        {
          id: 'f2',
          name: 'export-final-final.fig',
          status: 'error',
          description: '72 MB is over the 50 MB limit.',
        },
      ],
    },
    steps: [
      {
        do: 'click',
        slot: 'item-action',
      },
    ],
    expect: [
      {
        event: 'onRemove',
        args: [
          'f2',
        ],
      },
    ],
  },
  {
    name: 'uploading rows show progress',
    props: {
      files: [
        {
          id: 'f3',
          name: 'hero-photo.avif',
          status: 'uploading',
          progress: 64,
        },
      ],
    },
    steps: [],
    expect: [
      {
        visible: 'item-progress',
      },
    ],
  },
] satisfies Scenario[];
