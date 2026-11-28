import { createContext, useContext, useEffect, useMemo, useState, type ReactNode, type JSX } from 'react';
import { SegmentedControl, SegmentedControlItem, Switch } from '@caustic/react';

// Global display controls: theme and density. They write to <html> so every
// component (and the foundation pages) reacts through tokens, never through props.
export type Theme = 'light' | 'dark';
export interface Settings { theme: Theme; compact: boolean }
interface Ctx extends Settings { set: (patch: Partial<Settings>) => void }

const KEY = 'caustic-docs-settings';

function initial(): Settings {
  const base: Settings = {
    theme: window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    compact: false,
  };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const { theme, compact } = JSON.parse(raw) as Partial<Settings>;
      return { theme: theme ?? base.theme, compact: compact ?? base.compact };
    }
  } catch { /* storage unavailable: defaults */ }
  return base;
}

const SettingsContext = createContext<Ctx | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }): JSX.Element {
  const [s, setS] = useState<Settings>(initial);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = s.theme;
    if (s.compact) root.dataset.density = 'compact'; else delete root.dataset.density;
    try { window.localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ }
  }, [s]);
  const value = useMemo<Ctx>(() => ({ ...s, set: patch => setS(prev => ({ ...prev, ...patch })) }), [s]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): Ctx {
  const c = useContext(SettingsContext);
  if (!c) throw new Error('SettingsProvider missing');
  return c;
}

/** Theme and density in one row (or stacked in the mobile drawer). */
export function Controls({ stacked = false }: { stacked?: boolean }): JSX.Element {
  const { theme, compact, set } = useSettings();
  const row = stacked ? 'grid gap-6' : 'flex items-center gap-8';
  const label = 'text-caption font-medium uppercase text-text-tertiary';
  return (
    <div className={stacked ? 'grid gap-12' : 'flex items-center gap-16'}>
      <div className={row}>
        <span className={label}>Theme</span>
        <SegmentedControl size="xs" aria-label="Theme" value={theme} onValueChange={v => set({ theme: v as Theme })}>
          <SegmentedControlItem value="light">Light</SegmentedControlItem>
          <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className={row}>
        <span className={label}>Compact</span>
        <Switch size="sm" aria-label="Compact density" checked={compact} onCheckedChange={v => set({ compact: v })} />
      </div>
    </div>
  );
}
