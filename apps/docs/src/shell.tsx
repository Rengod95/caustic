import { useEffect, useMemo, useState, type ReactNode, type JSX } from 'react';
import {
  BookOpen,
  Download,
  History,
  House,
  Menu,
  Palette,
  Scale,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { IconButton, Input, NavList, NavListGroup, NavListItem } from '@caustic-ui/react';
import { componentGroups, componentIds, foundationPages } from './data.ts';
import { hrefFor, type Route } from './router.ts';
import { Controls } from './settings.tsx';

const isCurrent = (route: Route, key: string) =>
  route.page === key ||
  (route.page === 'foundation' && key === `f:${route.slug}`) ||
  (route.page === 'component' && key === `c:${route.id}`);

function Nav({ route, query }: { route: Route; query: string }) {
  const q = query.trim().toLowerCase();
  const groups = useMemo(
    () =>
      componentGroups
        .map((g) => ({
          title: g.title,
          items: q
            ? g.items.filter((s) => s.name.toLowerCase().includes(q) || s.id.includes(q))
            : g.items,
        }))
        .filter((g) => g.items.length > 0),
    [q],
  );
  const showFoundation =
    !q ||
    'foundation color semantic contrast typography space radius sizes elevation surfaces motion icons'.includes(
      q,
    );
  return (
    <NavList aria-label="Documentation">
      {!q ? (
        <NavListGroup>
          <NavListItem icon={<House />} href={hrefFor.home} current={isCurrent(route, 'home')}>
            Introduction
          </NavListItem>
          <NavListItem
            icon={<Download />}
            href={hrefFor.install}
            current={isCurrent(route, 'install')}
          >
            Install
          </NavListItem>
          <NavListItem
            icon={<Terminal />}
            href={hrefFor.agents}
            current={isCurrent(route, 'agents')}
          >
            For agents
          </NavListItem>
        </NavListGroup>
      ) : null}
      {!q ? (
        <NavListGroup heading="Guides">
          <NavListItem
            icon={<Scale />}
            href={hrefFor.principles}
            current={isCurrent(route, 'principles')}
          >
            Principles
          </NavListItem>
          <NavListItem
            icon={<BookOpen />}
            href={hrefFor.designLanguage}
            current={isCurrent(route, 'design-language')}
          >
            Design language
          </NavListItem>
          <NavListItem
            icon={<History />}
            href={hrefFor.changelog}
            current={isCurrent(route, 'changelog')}
          >
            Changelog
          </NavListItem>
        </NavListGroup>
      ) : null}
      {showFoundation ? (
        <NavListGroup heading="Foundation">
          {foundationPages.map((p) => (
            <NavListItem
              key={p.slug}
              icon={<Palette />}
              href={hrefFor.foundation(p.slug)}
              current={isCurrent(route, `f:${p.slug}`)}
            >
              {p.title}
            </NavListItem>
          ))}
        </NavListGroup>
      ) : null}
      {groups.map((g) => (
        <NavListGroup key={g.title} heading={g.title}>
          {g.items.map((s) => (
            <NavListItem
              key={s.id}
              href={hrefFor.component(s.id)}
              current={isCurrent(route, `c:${s.id}`)}
            >
              {s.name}
            </NavListItem>
          ))}
        </NavListGroup>
      ))}
      {q && groups.length === 0 && !showFoundation ? (
        <p className="m-0 px-8 font-ui text-body text-text-tertiary">
          No component matches “{query}”.
        </p>
      ) : null}
    </NavList>
  );
}

export function Shell({ route, children }: { route: Route; children: ReactNode }): JSX.Element {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  // The navigation closes when the route changes. The comparison runs during render, so no effect sets state.
  const [shownRoute, setShownRoute] = useState(route);
  if (shownRoute !== route) {
    setShownRoute(route);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return undefined;
    const on = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [open]);

  return (
    <div className="min-h-screen bg-bg font-ui text-text">
      <header className="sticky top-0 z-30 flex h-56 items-center gap-12 border-b border-border-subtle bg-surface-raised px-12 min-[900px]:px-20">
        <div className="min-[900px]:hidden">
          <IconButton
            label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="docs-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </IconButton>
        </div>
        <a
          href={hrefFor.home}
          className="flex items-center gap-8 text-title-sm text-text no-underline"
        >
          <span
            aria-hidden
            className="size-16 rounded-full bg-surface-inverse shadow-[inset_0_0_0_3px_var(--cs-color-surface)]"
          />
          Caustic
          <span className="font-ui text-small font-medium text-text-tertiary max-[520px]:hidden">
            docs, {componentIds.length} components
          </span>
        </a>
        <div className="ml-auto flex items-center gap-16 max-[1099px]:hidden">
          <Controls />
        </div>
      </header>

      {open ? (
        <div
          aria-hidden
          className="fixed inset-0 z-30 bg-scrim min-[900px]:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <div className="grid min-[900px]:grid-cols-[17rem_minmax(0,1fr)]">
        <aside
          id="docs-nav"
          aria-label="Navigation"
          className={[
            'z-40 grid content-start gap-16 overflow-y-auto p-12 scrollbar-none',
            'min-[900px]:sticky min-[900px]:top-56 min-[900px]:h-[calc(100vh-3.5rem)] min-[900px]:border-r min-[900px]:border-border-subtle',
            'max-[899px]:fixed max-[899px]:inset-y-0 max-[899px]:left-0 max-[899px]:top-56 max-[899px]:w-[min(20rem,calc(100%-2.5rem))] max-[899px]:bg-surface-raised max-[899px]:shadow-5 max-[899px]:transition-transform max-[899px]:duration-300 max-[899px]:ease-spring',
            open ? '' : 'max-[899px]:-translate-x-[110%] max-[899px]:invisible',
          ].join(' ')}
        >
          <Input
            aria-label="Search components"
            placeholder="Search components"
            prefix={<Search />}
            value={query}
            onValueChange={setQuery}
          />
          <div className="grid gap-12 min-[1100px]:hidden">
            <Controls stacked />
          </div>
          <Nav route={route} query={query} />
          <p className="m-0 px-8 font-ui text-small text-text-tertiary">
            {componentIds.length} components
          </p>
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
