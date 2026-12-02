'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext } from 'react';
const EmphasisContext = createContext(undefined);
/** Sets the emphasis of Caustic icons inside a subtree (e.g. active nav item, pressed toolbar toggle). */
export function IconEmphasisProvider({ value, children }) {
    const outer = useContext(EmphasisContext);
    return _jsx(EmphasisContext.Provider, { value: value ?? outer, children: children });
}
/** Resolves an icon's emphasis: its own prop, else the nearest IconEmphasisProvider, else 'default'. */
export function useIconEmphasis(own) {
    const ctx = useContext(EmphasisContext);
    return own ?? ctx ?? 'default';
}
