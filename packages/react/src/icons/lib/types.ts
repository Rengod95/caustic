import type { CausticIcon, CausticIconProps, IconEmphasis } from '@caustic-ui/icons';

export type { IconEmphasis };

/** The props every caustic icon takes. Compatible with lucide-react call sites. */
export type IconProps = CausticIconProps;

/** A caustic icon component (React 19; ref is a regular prop). */
export type Icon = CausticIcon;

/** Name of the active icon set. */
export type IconSetName = 'caustic';
