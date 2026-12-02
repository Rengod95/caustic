import { sqBox } from '../geometry.ts';
import type { IconDef } from '../types.ts';

const SHIELD_BODY =
  'M12 3.4c2.5 1.2 4.9 1.9 6.8 2.2.5.1.8.5.8 1v5.2c0 4.6-3.2 7.5-7.6 8.9-4.4-1.4-7.6-4.3-7.6-8.9V6.6c0-.5.3-.9.8-1 1.9-.3 4.3-1 6.8-2.2Z';

export const identityGovernanceIcons: readonly IconDef[] = [
  {
    name: 'AuditLog',
    category: 'identity',
    domain: 'identity',
    tags: ['audit', 'compliance', 'governance', 'log', 'trail'],
    outline: [
      sqBox(4.5, 3.8, 15, 16.4, 3.6),
      ['path', { d: 'M8.2 8.5h7.6M8.2 12h7.6M8.2 15.5h4.2' }],
      ['circle', { cx: 15.5, cy: 15.5, r: 1, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [sqBox(4.5, 3.8, 15, 16.4, 3.6)],
      cut: [
        [
          'path',
          { d: 'M8.2 8.5h7.6M8.2 12h7.6M8.2 15.5h4.2', stroke: 'currentColor', strokeWidth: 1.9 },
        ],
        ['circle', { cx: 15.5, cy: 15.5, r: 1.15, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'Ban',
    category: 'identity',
    domain: 'identity',
    tags: ['ban', 'block', 'revoke', 'forbidden', 'deny'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.6 }],
      ['path', { d: 'M6 6l12 12' }],
    ],
  },
  {
    name: 'Building',
    category: 'identity',
    domain: 'identity',
    tags: ['organization', 'workspace', 'company', 'enterprise', 'tenant'],
    outline: [
      sqBox(4.8, 3.8, 14.4, 16.4, 3.2),
      ['path', { d: 'M8.5 8h1.5M14 8h1.5M8.5 11.8h1.5M14 11.8h1.5M10.2 20.2v-4.2h3.6v4.2' }],
    ],
    solid: {
      fill: [sqBox(4.8, 3.8, 14.4, 16.4, 3.2)],
      cut: [
        [
          'rect',
          {
            x: 8.2,
            y: 7.4,
            width: 2.2,
            height: 2.2,
            rx: 0.5,
            fill: 'currentColor',
            stroke: 'none',
          },
        ],
        [
          'rect',
          {
            x: 13.6,
            y: 7.4,
            width: 2.2,
            height: 2.2,
            rx: 0.5,
            fill: 'currentColor',
            stroke: 'none',
          },
        ],
        [
          'rect',
          {
            x: 8.2,
            y: 11.2,
            width: 2.2,
            height: 2.2,
            rx: 0.5,
            fill: 'currentColor',
            stroke: 'none',
          },
        ],
        [
          'rect',
          {
            x: 13.6,
            y: 11.2,
            width: 2.2,
            height: 2.2,
            rx: 0.5,
            fill: 'currentColor',
            stroke: 'none',
          },
        ],
        [
          'rect',
          {
            x: 10.2,
            y: 15.6,
            width: 3.6,
            height: 5.2,
            rx: 0.8,
            fill: 'currentColor',
            stroke: 'none',
          },
        ],
      ],
    },
  },
  {
    name: 'Eye',
    category: 'identity',
    domain: 'core',
    tags: ['eye', 'view', 'visible', 'preview', 'reveal'],
    outline: [
      ['path', { d: 'M3.2 12s3.4-6.2 8.8-6.2 8.8 6.2 8.8 6.2-3.4 6.2-8.8 6.2S3.2 12 3.2 12Z' }],
      ['circle', { cx: 12, cy: 12, r: 2.8 }],
    ],
    solid: {
      fill: [
        ['path', { d: 'M3.2 12s3.4-6.2 8.8-6.2 8.8 6.2 8.8 6.2-3.4 6.2-8.8 6.2S3.2 12 3.2 12Z' }],
      ],
      cut: [['circle', { cx: 12, cy: 12, r: 3.1, fill: 'currentColor', stroke: 'none' }]],
    },
  },
  {
    name: 'EyeOff',
    category: 'identity',
    domain: 'core',
    tags: ['eye-off', 'hide', 'masked', 'secret', 'password'],
    outline: [
      [
        'path',
        {
          d: 'M9.8 6.1A9.8 9.8 0 0 1 12 5.8c5.4 0 8.8 6.2 8.8 6.2a16 16 0 0 1-3.1 3.7M6.3 8.3A16 16 0 0 0 3.2 12s3.4 6.2 8.8 6.2c1.1 0 2.1-.2 3-.6M10.1 10.1a2.7 2.7 0 0 0 3.8 3.8M4 4l16 16',
        },
      ],
    ],
  },
  {
    name: 'Fingerprint',
    category: 'identity',
    domain: 'identity',
    tags: ['fingerprint', 'biometric', 'passkey', 'auth', 'mfa'],
    outline: [
      [
        'path',
        {
          d: 'M7 6.5A7.5 7.5 0 0 1 19.2 12c0 2.2-.3 4.3-1 6.2M5.2 10.5A7.4 7.4 0 0 0 5 12c0 2 .3 3.7.8 5.2M9.2 9.6A4.2 4.2 0 0 1 16 12c0 2.7-.5 5.2-1.5 7.2M8.3 13c0 2.2.4 4.2 1.2 5.8M12 12c0 2.4-.3 4.6-1 6.6',
        },
      ],
    ],
  },
  {
    name: 'IdCard',
    category: 'identity',
    domain: 'identity',
    tags: ['identity', 'badge', 'member', 'profile', 'card'],
    outline: [
      sqBox(3, 5.2, 18, 13.6, 3.8),
      ['circle', { cx: 8.5, cy: 10.6, r: 1.8 }],
      ['path', { d: 'M5.8 15.6c.4-1.5 1.4-2.2 2.7-2.2s2.3.7 2.7 2.2M13.5 10h4.2M13.5 13.5h3' }],
    ],
    solid: {
      fill: [sqBox(3, 5.2, 18, 13.6, 3.8)],
      cut: [
        ['circle', { cx: 8.5, cy: 10.4, r: 1.8, fill: 'currentColor', stroke: 'none' }],
        [
          'path',
          {
            d: 'M5.8 15.6c.4-1.5 1.4-2.2 2.7-2.2s2.3.7 2.7 2.2',
            stroke: 'currentColor',
            strokeWidth: 1.8,
          },
        ],
        ['path', { d: 'M13.5 10h4.2M13.5 13.5h3', stroke: 'currentColor', strokeWidth: 1.8 }],
      ],
    },
  },
  {
    name: 'KeyRound',
    category: 'identity',
    domain: 'identity',
    tags: ['key', 'api-key', 'secret', 'token', 'credentials'],
    outline: [
      ['circle', { cx: 8.3, cy: 15.3, r: 4.2 }],
      ['path', { d: 'M11.4 12.2 19.2 4.4M16.3 7.3l2.3 2.3' }],
    ],
    solid: {
      fill: [['circle', { cx: 8.3, cy: 15.3, r: 4.2 }]],
      cut: [['circle', { cx: 8.3, cy: 15.3, r: 1.5, fill: 'currentColor', stroke: 'none' }]],
      stroke: [['path', { d: 'M11.4 12.2 19.2 4.4M16.3 7.3l2.3 2.3', strokeWidth: 2 }]],
    },
  },
  {
    name: 'KeySquare',
    category: 'identity',
    domain: 'identity',
    tags: ['key', 'license', 'vault', 'api-key', 'token'],
    outline: [
      sqBox(3.8, 3.8, 16.4, 16.4, 4),
      ['circle', { cx: 9.8, cy: 14.2, r: 2.3 }],
      ['path', { d: 'M11.6 12.4 15.8 8.2M14.2 9.8l1.6 1.6' }],
    ],
    solid: {
      fill: [sqBox(3.8, 3.8, 16.4, 16.4, 4)],
      cut: [
        [
          'circle',
          { cx: 9.8, cy: 14.2, r: 2.3, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 },
        ],
        [
          'path',
          { d: 'M11.6 12.4 15.8 8.2M14.2 9.8l1.6 1.6', stroke: 'currentColor', strokeWidth: 1.8 },
        ],
      ],
    },
  },
  {
    name: 'Lock',
    category: 'identity',
    domain: 'core',
    tags: ['lock', 'private', 'secure', 'encrypted', 'auth'],
    outline: [
      sqBox(4.8, 10.5, 14.4, 9.8, 3.4),
      ['path', { d: 'M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7' }],
      ['circle', { cx: 12, cy: 15.2, r: 1.1, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [sqBox(4.8, 10.5, 14.4, 9.8, 3.4)],
      cut: [['circle', { cx: 12, cy: 15.2, r: 1.4, fill: 'currentColor', stroke: 'none' }]],
      stroke: [['path', { d: 'M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'LockOpen',
    category: 'identity',
    domain: 'core',
    tags: ['unlock', 'open', 'public', 'access'],
    outline: [
      sqBox(4.8, 10.5, 14.4, 9.8, 3.4),
      ['path', { d: 'M8.2 10.5V7.8a3.8 3.8 0 0 1 7.3-1.4' }],
      ['circle', { cx: 12, cy: 15.2, r: 1.1, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [sqBox(4.8, 10.5, 14.4, 9.8, 3.4)],
      cut: [['circle', { cx: 12, cy: 15.2, r: 1.4, fill: 'currentColor', stroke: 'none' }]],
      stroke: [['path', { d: 'M8.2 10.5V7.8a3.8 3.8 0 0 1 7.3-1.4', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'LogIn',
    category: 'identity',
    domain: 'identity',
    tags: ['login', 'sign-in', 'auth', 'enter', 'session'],
    outline: [
      [
        'path',
        {
          d: 'M14 4.5h3c1.8 0 2.8 1 2.8 2.8v9.4c0 1.8-1 2.8-2.8 2.8h-3M10.5 8l4 4-4 4M4.2 12h10.2',
        },
      ],
    ],
  },
  {
    name: 'LogOut',
    category: 'identity',
    domain: 'identity',
    tags: ['logout', 'sign-out', 'exit', 'leave', 'session'],
    outline: [
      [
        'path',
        {
          d: 'M10 4.5H7c-1.8 0-2.8 1-2.8 2.8v9.4c0 1.8 1 2.8 2.8 2.8h3M15.5 8l4 4-4 4M19.4 12H9.5',
        },
      ],
    ],
  },
  {
    name: 'Passkey',
    category: 'identity',
    domain: 'identity',
    tags: ['passkey', 'webauthn', '2fa', 'auth', 'user-key'],
    outline: [
      ['circle', { cx: 9.2, cy: 8.2, r: 3.3 }],
      ['path', { d: 'M3.8 19.5c0-3 2.4-4.8 5.4-4.8 1.5 0 2.8.4 3.7 1.2' }],
      ['circle', { cx: 17.4, cy: 13.5, r: 2.3 }],
      ['path', { d: 'M17.4 15.8V20M17.4 18.2h2' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 9.2, cy: 8.2, r: 3.3 }],
        [
          'path',
          {
            d: 'M3.8 19.5c0-3 2.4-4.8 5.4-4.8 1.6 0 2.9.5 3.8 1.4v3.4c0 .4-.3.7-.7.7H4.5c-.4 0-.7-.3-.7-.7Z',
          },
        ],
        ['circle', { cx: 17.4, cy: 13.5, r: 2.3 }],
      ],
      stroke: [['path', { d: 'M17.4 15.8V20M17.4 18.2h2', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'RoleBadge',
    category: 'identity',
    domain: 'identity',
    tags: ['rbac', 'role', 'permission', 'admin', 'scope'],
    outline: [
      ['path', { d: SHIELD_BODY }],
      ['circle', { cx: 12, cy: 9.6, r: 1.8 }],
      ['path', { d: 'M9 15.2c.5-1.5 1.6-2.2 3-2.2s2.5.7 3 2.2' }],
    ],
    solid: {
      fill: [['path', { d: SHIELD_BODY }]],
      cut: [
        ['circle', { cx: 12, cy: 9.5, r: 1.8, fill: 'currentColor', stroke: 'none' }],
        [
          'path',
          {
            d: 'M8.8 15.4c.5-1.6 1.7-2.4 3.2-2.4s2.7.8 3.2 2.4',
            stroke: 'currentColor',
            strokeWidth: 1.9,
          },
        ],
      ],
    },
  },
  {
    name: 'SessionKey',
    category: 'identity',
    domain: 'identity',
    tags: ['session', 'device', 'token', 'active-sessions'],
    outline: [
      sqBox(3.5, 4.8, 17, 11.4, 3.2),
      ['path', { d: 'M8.5 19.5h7M12 16.2v3.3' }],
      ['circle', { cx: 10.5, cy: 10.5, r: 1.7 }],
      ['path', { d: 'M12.2 10.5h3.5M14.5 10.5v1.6' }],
    ],
    solid: {
      fill: [sqBox(3.5, 4.8, 17, 11.4, 3.2)],
      cut: [
        [
          'circle',
          { cx: 10.5, cy: 10.5, r: 1.7, fill: 'none', stroke: 'currentColor', strokeWidth: 1.7 },
        ],
        ['path', { d: 'M12.2 10.5h3.5M14.5 10.5v1.6', stroke: 'currentColor', strokeWidth: 1.7 }],
      ],
      stroke: [['path', { d: 'M8.5 19.5h7M12 16.2v3.3', strokeWidth: 1.85 }]],
    },
  },
  {
    name: 'Shield',
    category: 'identity',
    domain: 'identity',
    tags: ['shield', 'security', 'protection', 'policy'],
    outline: [['path', { d: SHIELD_BODY }]],
    solid: { fill: [['path', { d: SHIELD_BODY }]] },
  },
  {
    name: 'ShieldCheck',
    category: 'identity',
    domain: 'identity',
    tags: ['shield', 'verified', 'security', 'safe', 'approved'],
    outline: [
      ['path', { d: SHIELD_BODY }],
      ['path', { d: 'M9 12.2 11.1 14.3l4.2-4.4' }],
    ],
    solid: {
      fill: [['path', { d: SHIELD_BODY }]],
      cut: [
        ['path', { d: 'M8.9 12.2 11.1 14.4l4.3-4.6', stroke: 'currentColor', strokeWidth: 2.1 }],
      ],
    },
  },
  {
    name: 'ShieldOff',
    category: 'identity',
    domain: 'identity',
    tags: ['shield', 'disabled', 'unprotected', 'insecure'],
    outline: [
      [
        'path',
        {
          d: 'M19.6 11.8V6.6c0-.5-.3-.9-.8-1-1.9-.3-4.3-1-6.8-2.2-1.1.5-2.2 1-3.3 1.4M4.4 9.5v2.3c0 4.6 3.2 7.5 7.6 8.9 2.1-.7 4-1.8 5.3-3.4M4 4l16 16',
        },
      ],
    ],
  },
  {
    name: 'SsoBridge',
    category: 'identity',
    domain: 'identity',
    tags: ['sso', 'saml', 'oidc', 'federation', 'enterprise-auth'],
    outline: [
      sqBox(3.5, 6.5, 6.8, 11, 2.4),
      sqBox(13.7, 6.5, 6.8, 11, 2.4),
      ['path', { d: 'M10.3 12h3.4M12 9.5l2.2 2.5L12 14.5' }],
    ],
    solid: {
      fill: [sqBox(3.5, 6.5, 6.8, 11, 2.4), sqBox(13.7, 6.5, 6.8, 11, 2.4)],
      stroke: [['path', { d: 'M10.3 12h3.4', strokeWidth: 2 }]],
    },
  },
  {
    name: 'User',
    category: 'identity',
    domain: 'core',
    tags: ['user', 'account', 'profile', 'person', 'member'],
    outline: [
      ['circle', { cx: 12, cy: 8, r: 3.8 }],
      ['path', { d: 'M5 19.8c0-3.3 2.8-5.3 7-5.3s7 2 7 5.3' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 12, cy: 8, r: 3.8 }],
        [
          'path',
          { d: 'M5 19.8c0-3.3 2.8-5.3 7-5.3s7 2 7 5.3c0 .4-.3.7-.7.7H5.7c-.4 0-.7-.3-.7-.7Z' },
        ],
      ],
    },
  },
  {
    name: 'UserCheck',
    category: 'identity',
    domain: 'identity',
    tags: ['user', 'verified', 'approved', 'member'],
    outline: [
      ['circle', { cx: 9.5, cy: 8, r: 3.5 }],
      ['path', { d: 'M4 19.6c0-3.1 2.4-4.9 5.5-4.9 1.6 0 3 .5 4 1.3M15.3 12.2l1.6 1.6 3.3-3.4' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 9.5, cy: 8, r: 3.5 }],
        [
          'path',
          {
            d: 'M4 19.6c0-3.1 2.4-4.9 5.5-4.9 1.6 0 3 .5 4 1.3v3.6c0 .4-.3.7-.7.7H4.7c-.4 0-.7-.3-.7-.7Z',
          },
        ],
      ],
      stroke: [['path', { d: 'M15.3 12.2l1.6 1.6 3.3-3.4', strokeWidth: 2 }]],
    },
  },
  {
    name: 'UserCog',
    category: 'identity',
    domain: 'identity',
    tags: ['user', 'admin', 'settings', 'permissions'],
    outline: [
      ['circle', { cx: 9.5, cy: 8, r: 3.5 }],
      ['path', { d: 'M4 19.6c0-3.1 2.4-4.9 5.5-4.9 1 0 1.9.2 2.7.6' }],
      ['circle', { cx: 17.2, cy: 16.5, r: 2.3 }],
      ['path', { d: 'M17.2 13v1.2M17.2 18.8V20M13.7 16.5h1.2M19.5 16.5h1.2' }],
    ],
  },
  {
    name: 'UserPlus',
    category: 'identity',
    domain: 'identity',
    tags: ['user', 'invite', 'add-member', 'team'],
    outline: [
      ['circle', { cx: 9.5, cy: 8, r: 3.5 }],
      ['path', { d: 'M4 19.6c0-3.1 2.4-4.9 5.5-4.9 1.6 0 3 .5 4 1.3M17.5 9.5v5M15 12h5' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 9.5, cy: 8, r: 3.5 }],
        [
          'path',
          {
            d: 'M4 19.6c0-3.1 2.4-4.9 5.5-4.9 1.6 0 3 .5 4 1.3v3.6c0 .4-.3.7-.7.7H4.7c-.4 0-.7-.3-.7-.7Z',
          },
        ],
      ],
      stroke: [['path', { d: 'M17.5 9.5v5M15 12h5', strokeWidth: 2 }]],
    },
  },
  {
    name: 'Users',
    category: 'identity',
    domain: 'identity',
    tags: ['team', 'members', 'group', 'seats', 'organization'],
    outline: [
      ['circle', { cx: 9.2, cy: 8.2, r: 3.3 }],
      ['path', { d: 'M3.8 19.5c0-3 2.3-4.8 5.4-4.8s5.4 1.8 5.4 4.8' }],
      ['path', { d: 'M15.2 5.4a3 3 0 0 1 0 5.6M16.5 15c2.2.4 3.7 1.8 3.7 4.5' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 9.2, cy: 8.2, r: 3.3 }],
        [
          'path',
          {
            d: 'M3.8 19.5c0-3 2.3-4.8 5.4-4.8s5.4 1.8 5.4 4.8c0 .4-.3.7-.7.7H4.5c-.4 0-.7-.3-.7-.7Z',
          },
        ],
      ],
      stroke: [
        [
          'path',
          { d: 'M15.2 5.4a3 3 0 0 1 0 5.6M16.5 15c2.2.4 3.7 1.8 3.7 4.5', strokeWidth: 1.9 },
        ],
      ],
    },
  },
  {
    name: 'UserX',
    category: 'identity',
    domain: 'identity',
    tags: ['user', 'remove', 'suspend', 'revoke'],
    outline: [
      ['circle', { cx: 9.5, cy: 8, r: 3.5 }],
      ['path', { d: 'M4 19.6c0-3.1 2.4-4.9 5.5-4.9 1.6 0 3 .5 4 1.3M15.5 10l4 4M19.5 10l-4 4' }],
    ],
  },
  {
    name: 'Vault',
    category: 'identity',
    domain: 'identity',
    tags: ['vault', 'secrets', 'safe', 'keys', 'kms'],
    outline: [
      sqBox(3.8, 3.8, 16.4, 16.4, 4),
      ['circle', { cx: 12, cy: 12, r: 3.4 }],
      ['path', { d: 'M12 8.6V7M12 17v-1.6M8.6 12H7M17 12h-1.6' }],
    ],
    solid: {
      fill: [sqBox(3.8, 3.8, 16.4, 16.4, 4)],
      cut: [
        [
          'circle',
          { cx: 12, cy: 12, r: 3.4, fill: 'none', stroke: 'currentColor', strokeWidth: 1.9 },
        ],
        ['circle', { cx: 12, cy: 12, r: 1.1, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
];
