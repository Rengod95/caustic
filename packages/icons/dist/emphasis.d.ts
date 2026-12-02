import { type JSX, type ReactNode } from 'react';
import type { IconEmphasis } from './types.ts';
export interface IconEmphasisProviderProps {
    /** Emphasis for every icon inside that does not set its own. undefined passes the outer value through. */
    value: IconEmphasis | undefined;
    children?: ReactNode;
}
/** Sets the emphasis of Caustic icons inside a subtree (e.g. active nav item, pressed toolbar toggle). */
export declare function IconEmphasisProvider({ value, children }: IconEmphasisProviderProps): JSX.Element;
/** Resolves an icon's emphasis: its own prop, else the nearest IconEmphasisProvider, else 'default'. */
export declare function useIconEmphasis(own: IconEmphasis | undefined): IconEmphasis;
