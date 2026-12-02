'use client';
import { createContext, useContext, type JSX, type ReactNode } from 'react';
import type { IconEmphasis } from './types.ts';

const EmphasisContext = createContext<IconEmphasis | undefined>(undefined);

export interface IconEmphasisProviderProps {
  /** Emphasis for every icon inside that does not set its own. undefined passes the outer value through. */
  value: IconEmphasis | undefined;
  children?: ReactNode;
}

/** Sets the emphasis of Caustic icons inside a subtree (e.g. active nav item, pressed toolbar toggle). */
export function IconEmphasisProvider({ value, children }: IconEmphasisProviderProps): JSX.Element {
  const outer = useContext(EmphasisContext);
  return <EmphasisContext.Provider value={value ?? outer}>{children}</EmphasisContext.Provider>;
}

/** Resolves an icon's emphasis: its own prop, else the nearest IconEmphasisProvider, else 'default'. */
export function useIconEmphasis(own: IconEmphasis | undefined): IconEmphasis {
  const ctx = useContext(EmphasisContext);
  return own ?? ctx ?? 'default';
}
