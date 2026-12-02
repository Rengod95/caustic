import { sqBox } from '../geometry.ts';
import type { IconDef } from '../types.ts';

/**
 * Typography, media, and legacy editor compatibility glyphs drawn on the exact same
 * 24x24 Caustic Squircle + Optical Solid specification so zero third-party icons remain.
 */
export const editorCompatIcons: readonly IconDef[] = [
  {
    name: 'AlignCenter',
    category: 'editor',
    domain: 'editor',
    tags: ['align', 'center', 'text', 'typography'],
    outline: [['path', { d: 'M4 6h16M7 10h10M4 14h16M7 18h10' }]],
  },
  {
    name: 'AlignCenterHorizontal',
    category: 'editor',
    domain: 'editor',
    tags: ['align', 'center', 'horizontal', 'layout'],
    outline: [
      ['path', { d: 'M3.5 12h17' }],
      sqBox(6.5, 5.5, 4.4, 13, 1.4),
      sqBox(13.1, 7.5, 4.4, 9, 1.4),
    ],
    solid: {
      fill: [sqBox(6.5, 5.5, 4.4, 13, 1.4), sqBox(13.1, 7.5, 4.4, 9, 1.4)],
      stroke: [['path', { d: 'M3.5 12h17', strokeWidth: 1.8 }]],
    },
  },
  {
    name: 'AlignCenterVertical',
    category: 'editor',
    domain: 'editor',
    tags: ['align', 'center', 'vertical', 'layout'],
    outline: [
      ['path', { d: 'M12 3.5v17' }],
      sqBox(5.5, 6.5, 13, 4.4, 1.4),
      sqBox(7.5, 13.1, 9, 4.4, 1.4),
    ],
    solid: {
      fill: [sqBox(5.5, 6.5, 13, 4.4, 1.4), sqBox(7.5, 13.1, 9, 4.4, 1.4)],
      stroke: [['path', { d: 'M12 3.5v17', strokeWidth: 1.8 }]],
    },
  },
  {
    name: 'AlignEndHorizontal',
    category: 'editor',
    domain: 'editor',
    tags: ['align', 'bottom', 'end', 'layout'],
    outline: [
      ['path', { d: 'M3.5 19.5h17' }],
      sqBox(6.5, 5, 4.4, 11.5, 1.4),
      sqBox(13.1, 8.5, 4.4, 8, 1.4),
    ],
    solid: {
      fill: [sqBox(6.5, 5, 4.4, 11.5, 1.4), sqBox(13.1, 8.5, 4.4, 8, 1.4)],
      stroke: [['path', { d: 'M3.5 19.5h17', strokeWidth: 1.8 }]],
    },
  },
  {
    name: 'AlignEndVertical',
    category: 'editor',
    domain: 'editor',
    tags: ['align', 'right', 'end', 'layout'],
    outline: [
      ['path', { d: 'M19.5 3.5v17' }],
      sqBox(5, 6.5, 11.5, 4.4, 1.4),
      sqBox(8.5, 13.1, 8, 4.4, 1.4),
    ],
    solid: {
      fill: [sqBox(5, 6.5, 11.5, 4.4, 1.4), sqBox(8.5, 13.1, 8, 4.4, 1.4)],
      stroke: [['path', { d: 'M19.5 3.5v17', strokeWidth: 1.8 }]],
    },
  },
  {
    name: 'AlignHorizontalDistributeCenter',
    category: 'editor',
    domain: 'editor',
    tags: ['distribute', 'spacing', 'horizontal', 'layout'],
    outline: [['path', { d: 'M4.5 4v16M19.5 4v16' }], sqBox(9.2, 6.5, 5.6, 11, 1.6)],
    solid: {
      fill: [sqBox(9.2, 6.5, 5.6, 11, 1.6)],
      stroke: [['path', { d: 'M4.5 4v16M19.5 4v16', strokeWidth: 1.8 }]],
    },
  },
  {
    name: 'AlignJustify',
    category: 'editor',
    domain: 'editor',
    tags: ['align', 'justify', 'text', 'typography'],
    outline: [['path', { d: 'M4 6h16M4 10h16M4 14h16M4 18h16' }]],
  },
  {
    name: 'AlignLeft',
    category: 'editor',
    domain: 'editor',
    tags: ['align', 'left', 'text', 'typography'],
    outline: [['path', { d: 'M4 6h16M4 10h10M4 14h16M4 18h10' }]],
  },
  {
    name: 'AlignRight',
    category: 'editor',
    domain: 'editor',
    tags: ['align', 'right', 'text', 'typography'],
    outline: [['path', { d: 'M4 6h16M10 10h10M4 14h16M10 18h10' }]],
  },
  {
    name: 'AlignStartHorizontal',
    category: 'editor',
    domain: 'editor',
    tags: ['align', 'top', 'start', 'layout'],
    outline: [
      ['path', { d: 'M3.5 4.5h17' }],
      sqBox(6.5, 7.5, 4.4, 11.5, 1.4),
      sqBox(13.1, 7.5, 4.4, 8, 1.4),
    ],
    solid: {
      fill: [sqBox(6.5, 7.5, 4.4, 11.5, 1.4), sqBox(13.1, 7.5, 4.4, 8, 1.4)],
      stroke: [['path', { d: 'M3.5 4.5h17', strokeWidth: 1.8 }]],
    },
  },
  {
    name: 'AlignStartVertical',
    category: 'editor',
    domain: 'editor',
    tags: ['align', 'left', 'start', 'layout'],
    outline: [
      ['path', { d: 'M4.5 3.5v17' }],
      sqBox(7.5, 6.5, 11.5, 4.4, 1.4),
      sqBox(7.5, 13.1, 8, 4.4, 1.4),
    ],
    solid: {
      fill: [sqBox(7.5, 6.5, 11.5, 4.4, 1.4), sqBox(7.5, 13.1, 8, 4.4, 1.4)],
      stroke: [['path', { d: 'M4.5 3.5v17', strokeWidth: 1.8 }]],
    },
  },
  {
    name: 'AlignVerticalDistributeCenter',
    category: 'editor',
    domain: 'editor',
    tags: ['distribute', 'spacing', 'vertical', 'layout'],
    outline: [['path', { d: 'M4 4.5h16M4 19.5h16' }], sqBox(6.5, 9.2, 11, 5.6, 1.6)],
    solid: {
      fill: [sqBox(6.5, 9.2, 11, 5.6, 1.6)],
      stroke: [['path', { d: 'M4 4.5h16M4 19.5h16', strokeWidth: 1.8 }]],
    },
  },
  {
    name: 'Baseline',
    category: 'editor',
    domain: 'editor',
    tags: ['baseline', 'text', 'typography'],
    outline: [['path', { d: 'M4.5 19.5h15M7.5 15.5 12 4.8l4.5 10.7M9 12.2h6' }]],
  },
  {
    name: 'Blend',
    category: 'editor',
    domain: 'editor',
    tags: ['blend', 'modes', 'overlap', 'color'],
    outline: [
      ['circle', { cx: 9.2, cy: 12, r: 5.8 }],
      ['circle', { cx: 14.8, cy: 12, r: 5.8 }],
    ],
  },
  {
    name: 'Bold',
    category: 'editor',
    domain: 'editor',
    tags: ['bold', 'font-weight', 'text', 'format'],
    outline: [['path', { d: 'M7 5h5.8a3.2 3.2 0 0 1 0 6.4H7ZM7 11.4h6.8a3.5 3.5 0 0 1 0 7H7Z' }]],
  },
  {
    name: 'Circle',
    category: 'editor',
    domain: 'core',
    tags: ['circle', 'shape', 'dot', 'ring'],
    outline: [['circle', { cx: 12, cy: 12, r: 8.5 }]],
    solid: { fill: [['circle', { cx: 12, cy: 12, r: 8.5 }]] },
  },
  {
    name: 'Component',
    category: 'editor',
    domain: 'core',
    tags: ['component', 'primitive', 'instance', 'diamond'],
    outline: [
      [
        'path',
        {
          d: 'M12 3.5 14.6 6.1 12 8.7 9.4 6.1ZM17.9 9.4 20.5 12l-2.6 2.6L15.3 12ZM6.1 9.4 8.7 12l-2.6 2.6L3.5 12ZM12 15.3l2.6 2.6-2.6 2.6-2.6-2.6Z',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M12 3.5 14.6 6.1 12 8.7 9.4 6.1ZM17.9 9.4 20.5 12l-2.6 2.6L15.3 12ZM6.1 9.4 8.7 12l-2.6 2.6L3.5 12ZM12 15.3l2.6 2.6-2.6 2.6-2.6-2.6Z',
          },
        ],
      ],
    },
  },
  {
    name: 'Contrast',
    category: 'editor',
    domain: 'core',
    tags: ['contrast', 'a11y', 'wcag', 'theme'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.5 }],
      ['path', { d: 'M12 3.5a8.5 8.5 0 0 1 0 17Z', fill: 'currentColor', stroke: 'none' }],
    ],
  },
  {
    name: 'Crop',
    category: 'editor',
    domain: 'editor',
    tags: ['crop', 'trim', 'frame', 'image'],
    outline: [
      ['path', { d: 'M7 3.8v11.4c0 1.2.6 1.8 1.8 1.8h11.4M3.8 7h11.4c1.2 0 1.8.6 1.8 1.8v11.4' }],
    ],
  },
  {
    name: 'Diamond',
    category: 'editor',
    domain: 'core',
    tags: ['diamond', 'shape', 'rhombus'],
    outline: [
      [
        'path',
        {
          d: 'M10.8 4.2c.7-.7 1.7-.7 2.4 0l6.6 6.6c.7.7.7 1.7 0 2.4l-6.6 6.6c-.7.7-1.7.7-2.4 0l-6.6-6.6c-.7-.7-.7-1.7 0-2.4Z',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M10.8 4.2c.7-.7 1.7-.7 2.4 0l6.6 6.6c.7.7.7 1.7 0 2.4l-6.6 6.6c-.7.7-1.7.7-2.4 0l-6.6-6.6c-.7-.7-.7-1.7 0-2.4Z',
          },
        ],
      ],
    },
  },
  {
    name: 'Droplet',
    category: 'editor',
    domain: 'editor',
    tags: ['droplet', 'opacity', 'blur', 'fill', 'color'],
    outline: [
      [
        'path',
        { d: 'M12 3.6c3.8 4.5 6.5 7.4 6.5 10.6a6.5 6.5 0 1 1-13 0c0-3.2 2.7-6.1 6.5-10.6Z' },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          { d: 'M12 3.6c3.8 4.5 6.5 7.4 6.5 10.6a6.5 6.5 0 1 1-13 0c0-3.2 2.7-6.1 6.5-10.6Z' },
        ],
      ],
    },
  },
  {
    name: 'FlipHorizontal2',
    category: 'editor',
    domain: 'editor',
    tags: ['flip', 'mirror', 'horizontal'],
    outline: [['path', { d: 'M12 3.8v16.4M4 17l5-5-5-5ZM20 17l-5-5 5-5Z' }]],
  },
  {
    name: 'FlipVertical2',
    category: 'editor',
    domain: 'editor',
    tags: ['flip', 'mirror', 'vertical'],
    outline: [['path', { d: 'M3.8 12h16.4M17 4l-5 5-5-5ZM17 20l-5-5-5 5Z' }]],
  },
  {
    name: 'Frame',
    category: 'editor',
    domain: 'editor',
    tags: ['frame', 'artboard', 'bounds', 'layout'],
    outline: [['path', { d: 'M7 3.8v16.4M17 3.8v16.4M3.8 7h16.4M3.8 17h16.4' }]],
  },
  {
    name: 'GripVertical',
    category: 'editor',
    domain: 'core',
    tags: ['drag', 'handle', 'reorder', 'grip'],
    outline: [
      ['circle', { cx: 9, cy: 6.5, r: 1.1, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 15, cy: 6.5, r: 1.1, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 9, cy: 12, r: 1.1, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 15, cy: 12, r: 1.1, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 9, cy: 17.5, r: 1.1, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 15, cy: 17.5, r: 1.1, fill: 'currentColor', stroke: 'none' }],
    ],
  },
  {
    name: 'Hand',
    category: 'editor',
    domain: 'editor',
    tags: ['hand', 'pan', 'grab', 'move'],
    outline: [
      [
        'path',
        {
          d: 'M17.5 11.2V6.5a1.8 1.8 0 0 0-3.6 0M13.9 10.2V4.8a1.8 1.8 0 0 0-3.6 0v5.8M10.3 10.6V6.5a1.8 1.8 0 0 0-3.6 0v7.5M17.5 8.5a1.8 1.8 0 1 1 3.6 0v5.5a7.2 7.2 0 0 1-7.2 7.2h-1.8c-2.5 0-4.1-.8-5.4-2.1l-3.1-3.2a1.8 1.8 0 0 1 2.5-2.5l1.6 1.5',
        },
      ],
    ],
  },
  {
    name: 'Image',
    category: 'media',
    domain: 'core',
    tags: ['image', 'photo', 'picture', 'media', 'gallery'],
    outline: [
      sqBox(3.5, 4.2, 17, 15.6, 4),
      ['circle', { cx: 8.8, cy: 9.2, r: 1.5 }],
      ['path', { d: 'M4.4 17.6 9.5 12.8l3.2 2.8 2.4-2.1 4.5 4.1' }],
    ],
    solid: {
      fill: [sqBox(3.5, 4.2, 17, 15.6, 4)],
      cut: [
        ['circle', { cx: 8.8, cy: 9.2, r: 1.6, fill: 'currentColor', stroke: 'none' }],
        [
          'path',
          {
            d: 'M4.4 17.6 9.5 12.8l3.2 2.8 2.4-2.1 4.5 4.1',
            stroke: 'currentColor',
            strokeWidth: 2,
          },
        ],
      ],
    },
  },
  {
    name: 'ImagePlus',
    category: 'media',
    domain: 'core',
    tags: ['image', 'add-photo', 'upload-image', 'media'],
    outline: [
      [
        'path',
        {
          d: 'M13 4.2H7.5C5 4.2 3.8 5.4 3.8 7.9v8.2c0 2.5 1.2 3.7 3.7 3.7h8.2c2.5 0 3.7-1.2 3.7-3.7V12M17.5 4.2v4.8M15.1 6.6h4.8',
        },
      ],
      ['circle', { cx: 8.8, cy: 9.2, r: 1.4 }],
      ['path', { d: 'M4.5 17.5 9.5 13l3 2.6 2.2-2 4.2 3.8' }],
    ],
  },
  {
    name: 'Italic',
    category: 'editor',
    domain: 'editor',
    tags: ['italic', 'text', 'format', 'typography'],
    outline: [['path', { d: 'M10.5 5h6M7.5 19h6M13.5 5l-3 14' }]],
  },
  {
    name: 'Magnet',
    category: 'editor',
    domain: 'editor',
    tags: ['magnet', 'snap', 'align', 'guides'],
    outline: [
      [
        'path',
        { d: 'M6 5v7.5a6 6 0 0 0 12 0V5h-3.8v7.5a2.2 2.2 0 0 1-4.4 0V5ZM6 9h3.8M14.2 9H18' },
      ],
    ],
  },
  {
    name: 'MousePointer2',
    category: 'editor',
    domain: 'core',
    tags: ['cursor', 'pointer', 'select', 'mouse'],
    outline: [['path', { d: 'M5.5 4.5 19 10.2l-5.7 1.8-1.8 5.7Z' }]],
    solid: { fill: [['path', { d: 'M5.5 4.5 19 10.2l-5.7 1.8-1.8 5.7Z' }]] },
  },
  {
    name: 'Move',
    category: 'editor',
    domain: 'editor',
    tags: ['move', 'drag', 'position', 'arrows'],
    outline: [
      [
        'path',
        {
          d: 'M12 3.8v16.4M3.8 12h16.4M9.5 6.3 12 3.8l2.5 2.5M9.5 17.7 12 20.2l2.5-2.5M6.3 9.5 3.8 12l2.5 2.5M17.7 9.5 20.2 12l-2.5 2.5',
        },
      ],
    ],
  },
  {
    name: 'MoveHorizontal',
    category: 'editor',
    domain: 'editor',
    tags: ['width', 'resize', 'horizontal', 'arrows'],
    outline: [['path', { d: 'M4.5 12h15M8 8.5 4.5 12 8 15.5M16 8.5 19.5 12 16 15.5' }]],
  },
  {
    name: 'MoveVertical',
    category: 'editor',
    domain: 'editor',
    tags: ['height', 'resize', 'vertical', 'arrows'],
    outline: [['path', { d: 'M12 4.5v15M8.5 8 12 4.5 15.5 8M8.5 16 12 19.5 15.5 16' }]],
  },
  {
    name: 'Octagon',
    category: 'editor',
    domain: 'editor',
    tags: ['octagon', 'shape', 'polygon'],
    outline: [['path', { d: 'M8.5 3.6h7l4.9 4.9v7l-4.9 4.9h-7l-4.9-4.9v-7Z' }]],
    solid: { fill: [['path', { d: 'M8.5 3.6h7l4.9 4.9v7l-4.9 4.9h-7l-4.9-4.9v-7Z' }]] },
  },
  {
    name: 'PaintBucket',
    category: 'editor',
    domain: 'editor',
    tags: ['fill', 'bucket', 'paint', 'color'],
    outline: [
      [
        'path',
        {
          d: 'M5.2 11.4 11.4 5.2l7.4 7.4-5.2 5.2a1.8 1.8 0 0 1-2.5 0l-5.9-5.9a1.8 1.8 0 0 1 0-2.5ZM8.5 4l3 3M19.2 15.8c.9 1.1 1.3 1.9 1.3 2.7a1.5 1.5 0 0 1-3 0c0-.8.4-1.6 1.7-2.7Z',
        },
      ],
    ],
  },
  {
    name: 'Palette',
    category: 'editor',
    domain: 'core',
    tags: ['palette', 'theme', 'color', 'tokens', 'foundation'],
    outline: [
      [
        'path',
        {
          d: 'M12 3.5a8.5 8.5 0 0 0 0 17h1.4a2.2 2.2 0 0 0 1.6-3.7c-.6-.6-.4-1.8.5-1.8h1.8a3.2 3.2 0 0 0 3.2-3.2A8.3 8.3 0 0 0 12 3.5Z',
        },
      ],
      ['circle', { cx: 8, cy: 10.5, r: 1, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 11.2, cy: 7.5, r: 1, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 15.2, cy: 8.5, r: 1, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 8.5, cy: 14.5, r: 1, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M12 3.5a8.5 8.5 0 0 0 0 17h1.4a2.2 2.2 0 0 0 1.6-3.7c-.6-.6-.4-1.8.5-1.8h1.8a3.2 3.2 0 0 0 3.2-3.2A8.3 8.3 0 0 0 12 3.5Z',
          },
        ],
      ],
      cut: [
        ['circle', { cx: 8, cy: 10.5, r: 1.25, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 11.2, cy: 7.5, r: 1.25, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 15.2, cy: 8.5, r: 1.25, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 8.5, cy: 14.5, r: 1.25, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'PenTool',
    category: 'editor',
    domain: 'editor',
    tags: ['vector', 'pen', 'bezier', 'path'],
    outline: [
      [
        'path',
        {
          d: 'M12 19.5 18.8 12.7 15.3 9.2 12 19.5ZM12 19.5 5.2 12.7l3.5-3.5M14.8 9.2 17.5 4.5l2 2-4.7 2.7M12 19.5v-6',
        },
      ],
      ['circle', { cx: 12, cy: 12, r: 1.5 }],
    ],
  },
  {
    name: 'Pipette',
    category: 'editor',
    domain: 'editor',
    tags: ['eyedropper', 'pipette', 'pick-color', 'sample'],
    outline: [
      [
        'path',
        {
          d: 'M14.5 5.5 18.5 9.5M16.2 4.2a1.8 1.8 0 0 1 2.6 2.6l-2.3 2.3-1.6-1.6ZM14.8 9.2 6.8 17.2l-2.5.8.8-2.5 8-8',
        },
      ],
    ],
  },
  {
    name: 'Ruler',
    category: 'editor',
    domain: 'editor',
    tags: ['ruler', 'measure', 'spacing', 'tokens'],
    outline: [
      [
        'path',
        {
          d: 'M16.4 3.8 20.2 7.6 7.6 20.2 3.8 16.4ZM13.5 6.7l1.8 1.8M10.5 9.7l1.8 1.8M7.5 12.7l1.8 1.8',
        },
      ],
    ],
  },
  {
    name: 'Scan',
    category: 'editor',
    domain: 'core',
    tags: ['scan', 'inspect', 'focus', 'bounds'],
    outline: [
      [
        'path',
        {
          d: 'M4.5 8.5V7c0-1.6.9-2.5 2.5-2.5h1.5M15.5 4.5H17c1.6 0 2.5.9 2.5 2.5v1.5M19.5 15.5V17c0 1.6-.9 2.5-2.5 2.5h-1.5M8.5 19.5H7c-1.6 0-2.5-.9-2.5-2.5v-1.5',
        },
      ],
    ],
  },
  {
    name: 'Scissors',
    category: 'editor',
    domain: 'core',
    tags: ['cut', 'scissors', 'trim', 'split'],
    outline: [
      ['circle', { cx: 6.5, cy: 7, r: 2.5 }],
      ['circle', { cx: 6.5, cy: 17, r: 2.5 }],
      ['path', { d: 'M8.5 8.6 19.5 17M8.5 15.4 19.5 7' }],
    ],
  },
  {
    name: 'Shapes',
    category: 'editor',
    domain: 'editor',
    tags: ['shapes', 'primitives', 'geometry'],
    outline: [
      ['path', { d: 'M7.5 4 11.5 10.5h-8Z' }],
      ['circle', { cx: 16.8, cy: 7.2, r: 3.3 }],
      sqBox(13.5, 13.5, 6.6, 6.6, 1.8),
    ],
    solid: {
      fill: [
        ['path', { d: 'M7.5 4 11.5 10.5h-8Z' }],
        ['circle', { cx: 16.8, cy: 7.2, r: 3.3 }],
        sqBox(13.5, 13.5, 6.6, 6.6, 1.8),
      ],
    },
  },
  {
    name: 'SlashSquare',
    category: 'editor',
    domain: 'core',
    tags: ['slash', 'command', 'shortcut', 'kbd'],
    outline: [sqBox(3.8, 3.8, 16.4, 16.4, 4), ['path', { d: 'M14.2 8.2 9.8 15.8' }]],
    solid: {
      fill: [sqBox(3.8, 3.8, 16.4, 16.4, 4)],
      cut: [['path', { d: 'M14.2 8.2 9.8 15.8', stroke: 'currentColor', strokeWidth: 2 }]],
    },
  },
  {
    name: 'Space',
    category: 'editor',
    domain: 'core',
    tags: ['space', 'spacebar', 'kbd', 'shortcut'],
    outline: [['path', { d: 'M4.5 14v2.5c0 .8.4 1.2 1.2 1.2h12.6c.8 0 1.2-.4 1.2-1.2V14' }]],
  },
  {
    name: 'Spline',
    category: 'editor',
    domain: 'editor',
    tags: ['spline', 'curve', 'easing', 'motion', 'radius'],
    outline: [
      sqBox(3.5, 15.5, 5, 5, 1.4),
      sqBox(15.5, 3.5, 5, 5, 1.4),
      ['path', { d: 'M6 15.5C6 9.5 11.5 6 15.5 6' }],
    ],
    solid: {
      fill: [sqBox(3.5, 15.5, 5, 5, 1.4), sqBox(15.5, 3.5, 5, 5, 1.4)],
      stroke: [['path', { d: 'M6 15.5C6 9.5 11.5 6 15.5 6', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'Square',
    category: 'editor',
    domain: 'core',
    tags: ['square', 'box', 'squircle', 'shape'],
    outline: [sqBox(4, 4, 16, 16, 4)],
    solid: { fill: [sqBox(4, 4, 16, 16, 4)] },
  },
  {
    name: 'SquareDashed',
    category: 'editor',
    domain: 'editor',
    tags: ['dashed', 'placeholder', 'empty', 'selection'],
    outline: [
      [
        'path',
        {
          d: 'M4.5 8V6.8C4.5 5.3 5.3 4.5 6.8 4.5H8M16 4.5h1.2c1.5 0 2.3.8 2.3 2.3V8M19.5 16v1.2c0 1.5-.8 2.3-2.3 2.3H16M8 19.5H6.8c-1.5 0-2.3-.8-2.3-2.3V16M11 4.5h2M11 19.5h2M4.5 11v2M19.5 11v2',
        },
      ],
    ],
  },
  {
    name: 'SquareStack',
    category: 'editor',
    domain: 'core',
    tags: ['stack', 'cards', 'variants', 'deck'],
    outline: [
      sqBox(9.5, 9.5, 10.5, 10.5, 3),
      ['path', { d: 'M6.8 16H6c-1.4 0-2-.6-2-2V6c0-1.4.6-2 2-2h8c1.4 0 2 .6 2 2v.8' }],
    ],
    solid: {
      fill: [sqBox(9.5, 9.5, 10.5, 10.5, 3)],
      stroke: [
        [
          'path',
          { d: 'M6.8 16H6c-1.4 0-2-.6-2-2V6c0-1.4.6-2 2-2h8c1.4 0 2 .6 2 2v.8', strokeWidth: 1.85 },
        ],
      ],
    },
  },
  {
    name: 'Strikethrough',
    category: 'editor',
    domain: 'editor',
    tags: ['strikethrough', 'text', 'format', 'delete-text'],
    outline: [
      [
        'path',
        {
          d: 'M4.5 12h15M15.8 7.5c-.5-1.5-2-2.3-3.8-2.3-2.1 0-3.6 1-3.6 2.6 0 1.4 1.1 2.1 3.2 2.6M8.2 16.5c.6 1.5 2 2.3 3.9 2.3 2.2 0 3.7-1.1 3.7-2.8',
        },
      ],
    ],
  },
  {
    name: 'SwatchBook',
    category: 'editor',
    domain: 'core',
    tags: ['swatch', 'tokens', 'colors', 'themes'],
    outline: [
      sqBox(4.2, 4.2, 7.6, 15.6, 2.6),
      [
        'path',
        {
          d: 'M11.8 8.2l5-2.6c1-.5 2.1 0 2.5 1l1.5 3.6c.4 1 0 2.1-1 2.5L11.8 16M11.8 19.8h5.8c1.2 0 2.2-1 2.2-2.2v-2.2',
        },
      ],
      ['circle', { cx: 8, cy: 16, r: 0.9, fill: 'currentColor', stroke: 'none' }],
    ],
  },
  {
    name: 'Type',
    category: 'editor',
    domain: 'core',
    tags: ['typography', 'font', 'text', 'heading'],
    outline: [['path', { d: 'M5 7V5.2h14V7M12 5.2v13.6M9 18.8h6' }]],
  },
  {
    name: 'Underline',
    category: 'editor',
    domain: 'editor',
    tags: ['underline', 'text', 'format', 'typography'],
    outline: [['path', { d: 'M7 4.8v6.7a5 5 0 0 0 10 0V4.8M5 19.2h14' }]],
  },
  {
    name: 'ZoomIn',
    category: 'editor',
    domain: 'core',
    tags: ['zoom-in', 'magnify', 'enlarge', 'loupe'],
    outline: [
      ['circle', { cx: 10.75, cy: 10.75, r: 6.75 }],
      ['path', { d: 'M15.8 15.8 19.8 19.8M10.75 8v5.5M8 10.75h5.5' }],
    ],
    solid: {
      fill: [['circle', { cx: 10.75, cy: 10.75, r: 6.75 }]],
      cut: [['path', { d: 'M10.75 8v5.5M8 10.75h5.5', stroke: 'currentColor', strokeWidth: 2 }]],
      stroke: [['path', { d: 'M15.8 15.8 19.8 19.8', strokeWidth: 2.1 }]],
    },
  },
  {
    name: 'ZoomOut',
    category: 'editor',
    domain: 'core',
    tags: ['zoom-out', 'shrink', 'loupe'],
    outline: [
      ['circle', { cx: 10.75, cy: 10.75, r: 6.75 }],
      ['path', { d: 'M15.8 15.8 19.8 19.8M8 10.75h5.5' }],
    ],
    solid: {
      fill: [['circle', { cx: 10.75, cy: 10.75, r: 6.75 }]],
      cut: [['path', { d: 'M8 10.75h5.5', stroke: 'currentColor', strokeWidth: 2 }]],
      stroke: [['path', { d: 'M15.8 15.8 19.8 19.8', strokeWidth: 2.1 }]],
    },
  },
];
