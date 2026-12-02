import { useEffect, useMemo, useState, type JSX, type ReactNode } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Download,
  History,
  House,
  Layers,
  LayoutGrid,
  Menu,
  Moon,
  Palette,
  Scale,
  Search,
  Sparkles,
  Sun,
  Terminal,
  X,
} from '@caustic-ui/icons';
import {
  CommandPalette,
  IconButton,
  Input,
  Kbd,
  type CommandPaletteGroup,
} from '@caustic-ui/react';
import {
  agentComponentGroup,
  componentGroups,
  componentIds,
  coreComponentGroups,
  foundationPages,
  type ComponentGroup,
} from './data.ts';
import { hrefFor, type Route } from './router.ts';
import { useSettings } from './settings.tsx';

/** Minimal Polar-inspired geometric optical refraction mark for Caustic. */
export function CausticMark({ size = 18 }: { size?: number }): JSX.Element {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="flex-none text-text"
    >
      <path
        d="M5 5.5C9.2 7.8 9.2 16.2 5 18.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M19 5.5C14.8 7.8 14.8 16.2 19 18.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <line
        x1="12"
        y1="4.5"
        x2="12"
        y2="19.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle
        cx="12"
        cy="12"
        r="2.2"
        fill="var(--cs-color-bg)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

const isCurrent = (route: Route, key: string) =>
  route.page === key ||
  (route.page === 'foundation' && key === `f:${route.slug}`) ||
  (route.page === 'component' && key === `c:${route.id}`);

function SidebarLink({
  href,
  current,
  icon,
  topLevel = false,
  children,
}: {
  href: string;
  current: boolean;
  icon?: ReactNode;
  topLevel?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-current={current ? 'page' : undefined}
      className={`flex items-center gap-8 px-10 font-ui no-underline transition-colors duration-quick ${
        topLevel ? 'h-36 rounded-md text-body' : 'h-32 rounded-sm text-small'
      } ${
        current
          ? 'bg-surface font-medium text-text'
          : 'font-normal text-text-secondary hover:bg-surface hover:text-text'
      }`}
    >
      {icon ? (
        <span className="inline-flex size-icon-sm flex-none items-center justify-center text-text-tertiary [&_svg]:size-icon-sm">
          {icon}
        </span>
      ) : null}
      <span className="truncate">{children}</span>
    </a>
  );
}

function CollapsibleSection({
  title,
  count,
  badge,
  open,
  onToggle,
  children,
}: {
  title: string;
  count?: number;
  badge?: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex h-36 w-full cursor-pointer items-center justify-between gap-8 rounded-md px-10 text-left font-ui text-body font-normal text-text-secondary transition-colors duration-quick hover:bg-surface hover:text-text"
      >
        <span className="flex min-w-0 items-center gap-6">
          {open ? (
            <ChevronDown className="size-icon-xs flex-none text-text-tertiary" />
          ) : (
            <ChevronRight className="size-icon-xs flex-none text-text-tertiary" />
          )}
          <span className="truncate">{title}</span>
          {badge ? (
            <span className="rounded-full bg-surface px-6 py-2 font-mono text-caption font-normal text-text-secondary">
              {badge}
            </span>
          ) : null}
        </span>
        {count !== undefined ? (
          <span className="font-mono text-caption font-normal tabular-nums text-text-tertiary">
            {count}
          </span>
        ) : null}
      </button>
      {open ? <div className="grid gap-2 pl-6">{children}</div> : null}
    </div>
  );
}

const GUIDE_LINKS = [
  { key: 'principles', label: 'Principles', href: hrefFor.principles, Icon: Scale },
  { key: 'design-language', label: 'Design language', href: hrefFor.designLanguage, Icon: BookOpen },
  { key: 'changelog', label: 'Changelog', href: hrefFor.changelog, Icon: History },
] as const;

function activeGroupIdOf(route: Route): string | null {
  if (route.page === 'foundation') return 'foundation';
  if (
    route.page === 'principles' ||
    route.page === 'design-language' ||
    route.page === 'changelog'
  ) {
    return 'guides';
  }
  if (route.page === 'component') {
    const found = componentGroups.find((g) => g.items.some((i) => i.id === route.id));
    return found?.id ?? null;
  }
  return null;
}

function filterGroupsByQuery(groups: ComponentGroup[], q: string): ComponentGroup[] {
  return groups
    .map((g) => ({
      ...g,
      items: q
        ? g.items.filter(
            (s) =>
              s.name.toLowerCase().includes(q) ||
              s.id.includes(q) ||
              g.title.toLowerCase().includes(q),
          )
        : g.items,
    }))
    .filter((g) => g.items.length > 0);
}

function Nav({ route, query }: { route: Route; query: string }) {
  const q = query.trim().toLowerCase();
  const activeGroup = activeGroupIdOf(route);

  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => ({
    guides: activeGroup === 'guides',
    foundation: activeGroup === 'foundation',
    actions: true,
    'text-fields': true,
    ...(activeGroup ? { [activeGroup]: true } : {}),
  }));

  // Auto-open the group containing the active route during navigation.
  const [lastActive, setLastActive] = useState<string | null>(activeGroup);
  if (activeGroup !== lastActive) {
    setLastActive(activeGroup);
    if (activeGroup) {
      setExpanded((prev) => (prev[activeGroup] ? prev : { ...prev, [activeGroup]: true }));
    }
  }

  const toggle = (id: string) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const filteredCore = useMemo(() => filterGroupsByQuery(coreComponentGroups, q), [q]);
  const filteredAgent = useMemo(
    () => (agentComponentGroup ? filterGroupsByQuery([agentComponentGroup], q)[0] : undefined),
    [q],
  );
  const filteredFoundation = useMemo(
    () =>
      q
        ? foundationPages.filter(
            (p) =>
              p.title.toLowerCase().includes(q) ||
              p.slug.includes(q) ||
              'foundation'.includes(q),
          )
        : foundationPages,
    [q],
  );
  const filteredGuides = useMemo(
    () =>
      q
        ? GUIDE_LINKS.filter(
            (g) => g.label.toLowerCase().includes(q) || 'guides'.includes(q),
          )
        : GUIDE_LINKS,
    [q],
  );

  const hasResults =
    !q ||
    filteredCore.length > 0 ||
    filteredAgent !== undefined ||
    filteredFoundation.length > 0 ||
    filteredGuides.length > 0;

  return (
    <nav aria-label="Documentation" className="grid gap-12">
      {!q ? (
        <div className="grid gap-2">
          <SidebarLink topLevel href={hrefFor.home} current={isCurrent(route, 'home')} icon={<House />}>
            Overview
          </SidebarLink>
          <SidebarLink
            topLevel
            href={hrefFor.showcase}
            current={isCurrent(route, 'showcase')}
            icon={<LayoutGrid />}
          >
            Showcase
          </SidebarLink>
          <SidebarLink
            topLevel
            href={hrefFor.icons}
            current={isCurrent(route, 'icons')}
            icon={<Sparkles />}
          >
            Icons
          </SidebarLink>
          <SidebarLink
            topLevel
            href={hrefFor.blocks}
            current={isCurrent(route, 'blocks')}
            icon={<Layers />}
          >
            Blocks
          </SidebarLink>
          <SidebarLink
            topLevel
            href={hrefFor.install}
            current={isCurrent(route, 'install')}
            icon={<Download />}
          >
            Install
          </SidebarLink>
          <SidebarLink
            topLevel
            href={hrefFor.agents}
            current={isCurrent(route, 'agents')}
            icon={<Terminal />}
          >
            For agents
          </SidebarLink>
        </div>
      ) : null}

      {filteredGuides.length > 0 || filteredFoundation.length > 0 ? (
        <div className="grid gap-2 border-t border-border-subtle pt-12">
          {filteredGuides.length > 0 ? (
            <CollapsibleSection
              title="Guides"
              count={filteredGuides.length}
              open={Boolean(q) || Boolean(expanded['guides'])}
              onToggle={() => toggle('guides')}
            >
              {filteredGuides.map((g) => {
                const Icon = g.Icon;
                return (
                  <SidebarLink
                    key={g.key}
                    href={g.href}
                    current={isCurrent(route, g.key)}
                    icon={<Icon />}
                  >
                    {g.label}
                  </SidebarLink>
                );
              })}
            </CollapsibleSection>
          ) : null}

          {filteredFoundation.length > 0 ? (
            <CollapsibleSection
              title="Foundation"
              count={filteredFoundation.length}
              open={Boolean(q) || Boolean(expanded['foundation'])}
              onToggle={() => toggle('foundation')}
            >
              {filteredFoundation.map((p) => (
                <SidebarLink
                  key={p.slug}
                  href={hrefFor.foundation(p.slug)}
                  current={isCurrent(route, `f:${p.slug}`)}
                  icon={<Palette />}
                >
                  {p.title}
                </SidebarLink>
              ))}
            </CollapsibleSection>
          ) : null}
        </div>
      ) : null}

      {filteredCore.length > 0 ? (
        <div className="grid gap-6 border-t border-border-subtle pt-12">
          <span className="px-10 font-ui text-small font-medium text-text-secondary">
            Core Primitives
          </span>
          <div className="grid gap-2">
            {filteredCore.map((g) => (
              <CollapsibleSection
                key={g.id}
                title={g.title}
                count={g.items.length}
                open={Boolean(q) || Boolean(expanded[g.id])}
                onToggle={() => toggle(g.id)}
              >
                {g.items.map((s) => (
                  <SidebarLink
                    key={s.id}
                    href={hrefFor.component(s.id)}
                    current={isCurrent(route, `c:${s.id}`)}
                  >
                    {s.name}
                  </SidebarLink>
                ))}
              </CollapsibleSection>
            ))}
          </div>
        </div>
      ) : null}

      {filteredAgent ? (
        <div className="grid gap-2 border-t border-border-subtle pt-12">
          <CollapsibleSection
            title={filteredAgent.title}
            badge="Preview"
            count={filteredAgent.items.length}
            open={Boolean(q) || Boolean(expanded[filteredAgent.id])}
            onToggle={() => toggle(filteredAgent.id)}
          >
            {filteredAgent.items.map((s) => (
              <SidebarLink
                key={s.id}
                href={hrefFor.component(s.id)}
                current={isCurrent(route, `c:${s.id}`)}
              >
                {s.name}
              </SidebarLink>
            ))}
          </CollapsibleSection>
        </div>
      ) : null}

      {!hasResults ? (
        <p className="m-0 px-8 font-ui text-body text-text-tertiary">
          No page matches “{query}”.
        </p>
      ) : null}
    </nav>
  );
}

export function Shell({ route, children }: { route: Route; children: ReactNode }): JSX.Element {
  const [open, setOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { theme, set } = useSettings();

  // Close mobile drawer when route changes.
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

  const commandGroups = useMemo<CommandPaletteGroup[]>(() => {
    const groups: CommandPaletteGroup[] = [
      {
        label: 'Start & Guides',
        items: [
          { value: hrefFor.home, label: 'Overview', description: 'Docs home and component directory', icon: <House /> },
          { value: hrefFor.showcase, label: 'Showcase', description: '4 production SaaS sample screens built with Caustic', icon: <LayoutGrid /> },
          { value: hrefFor.icons, label: 'Icons', description: 'Caustic dedicated G2 squircle icon catalog', icon: <Sparkles /> },
          { value: hrefFor.blocks, label: 'Blocks', description: 'Private domain shells and SaaS page templates', icon: <Layers /> },
          { value: hrefFor.install, label: 'Install', description: 'Setup tokens, Tailwind v4 and CLI', icon: <Download /> },
          { value: hrefFor.agents, label: 'For agents', description: 'Routing catalog, CLI and checks', icon: <Terminal /> },
          { value: hrefFor.principles, label: 'Principles', description: 'Component rules and usage guide', icon: <Scale /> },
          { value: hrefFor.designLanguage, label: 'Design language', description: 'Foundation tokens and decisions', icon: <BookOpen /> },
          { value: hrefFor.changelog, label: 'Changelog', description: 'Release history', icon: <History /> },
        ],
      },
      {
        label: 'Foundation',
        items: foundationPages.map((p) => ({
          value: hrefFor.foundation(p.slug),
          label: p.title,
          description: `Foundation / ${p.slug}`,
          icon: <Palette />,
        })),
      },
      ...componentGroups.map((g) => ({
        label: g.section === 'agent' ? `${g.title} (Preview)` : g.title,
        items: g.items.map((c) => ({
          value: hrefFor.component(c.id),
          label: c.name,
          description: c.intent,
        })),
      })),
    ];
    return groups;
  }, []);

  return (
    <div className="min-h-screen bg-bg font-ui text-text">
      <header className="sticky top-0 z-30 flex h-48 items-center gap-12 border-b border-border-subtle bg-bg px-12 min-[900px]:px-20">
        <div className="min-[900px]:hidden">
          <IconButton
            size="sm"
            variant="ghost"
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
          className="inline-flex items-center gap-8 font-ui text-body font-medium tracking-[-0.01em] text-text no-underline"
        >
          <CausticMark size={16} />
          <span>Caustic</span>
          <span className="font-normal text-text-secondary max-[520px]:hidden">Docs</span>
          <span className="rounded-full bg-surface px-8 py-2 font-mono text-caption font-normal text-text-tertiary max-[640px]:hidden">
            v1.2
          </span>
        </a>

        <div className="ml-auto flex items-center gap-10">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Quick search documentation"
            className="inline-flex h-28 cursor-pointer items-center gap-10 rounded-full bg-surface px-12 font-ui text-small text-text-secondary transition-colors duration-quick hover:bg-surface-raised hover:text-text"
          >
            <Search className="size-icon-sm flex-none text-text-tertiary" />
            <span className="max-[640px]:hidden">Search {componentIds.length} components</span>
            <Kbd size="xs" className="max-[640px]:hidden">
              ⌘K
            </Kbd>
          </button>

          <button
            type="button"
            aria-label="Toggle color theme"
            onClick={() => set({ theme: theme === 'dark' ? 'light' : 'dark' })}
            className="inline-flex h-28 cursor-pointer items-center gap-6 rounded-full bg-surface px-10 font-ui text-small text-text-secondary transition-colors duration-quick hover:bg-surface-raised hover:text-text"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="size-icon-sm" />
                <span className="max-[520px]:hidden">Light</span>
              </>
            ) : (
              <>
                <Moon className="size-icon-sm" />
                <span className="max-[520px]:hidden">Dark</span>
              </>
            )}
          </button>
        </div>
      </header>

      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        shortcut="mod+k"
        label="Quick jump to docs and components"
        placeholder="Jump to component, foundation or guide…"
        groups={commandGroups}
        emptyMessage="No matching page."
        onSelect={(href) => {
          window.location.hash = href;
        }}
      />

      {open ? (
        <div
          aria-hidden
          className="fixed inset-0 z-30 bg-scrim min-[900px]:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <div className="grid min-[900px]:grid-cols-[15.5rem_minmax(0,1fr)]">
        <aside
          id="docs-nav"
          aria-label="Navigation"
          className={[
            'z-40 grid content-start gap-12 overflow-y-auto bg-bg px-8 py-12 scrollbar-none',
            'min-[900px]:sticky min-[900px]:top-48 min-[900px]:h-[calc(100vh-3rem)] min-[900px]:border-r min-[900px]:border-border-subtle',
            'max-[899px]:fixed max-[899px]:inset-y-0 max-[899px]:left-0 max-[899px]:top-48 max-[899px]:w-[min(20rem,calc(100%-2.5rem))] max-[899px]:border-r max-[899px]:border-border-subtle max-[899px]:shadow-lg max-[899px]:transition-transform max-[899px]:duration-gentle max-[899px]:ease-spring',
            open ? '' : 'max-[899px]:-translate-x-[110%] max-[899px]:invisible',
          ].join(' ')}
        >
          <Input
            size="xs"
            variant="outline"
            aria-label="Filter navigation"
            placeholder="Filter…"
            prefix={<Search />}
            value={query}
            onValueChange={setQuery}
          />
          <Nav route={route} query={query} />
          <p className="m-0 border-t border-border-subtle px-8 pt-10 font-ui text-caption text-text-tertiary">
            {componentIds.length} public components
          </p>
        </aside>
        <main className="min-w-0 bg-bg">{children}</main>
      </div>
    </div>
  );
}
