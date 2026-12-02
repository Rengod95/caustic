import { useState, type JSX } from 'react';
import { ArrowRight, Check, Copy } from '@caustic-ui/icons';
import { Button } from '@caustic-ui/react';
import {
  agentComponentGroup,
  componentIds,
  coreComponentGroups,
  foundationPages,
} from '../data.ts';
import { hrefFor } from '../router.ts';
import { CausticMark } from '../shell.tsx';
import { Page, Section } from '../ui.tsx';

const QUICK_START_LINES = [
  { num: 1, kind: 'comment', text: '# Initialize tokens, Tailwind v4 theme and agent catalog' },
  { num: 2, kind: 'cmd', cmd: 'npx', args: ' @caustic-ui/cli init' },
  { num: 3, kind: 'blank', text: '' },
  { num: 4, kind: 'comment', text: '# Add owned primitives directly into your codebase' },
  { num: 5, kind: 'cmd', cmd: 'npx', args: ' @caustic-ui/cli add button card dialog' },
  { num: 6, kind: 'blank', text: '' },
  { num: 7, kind: 'comment', text: '# Verify semantic tokens, props and contrast offline' },
  { num: 8, kind: 'cmd', cmd: 'npx', args: ' @caustic-ui/cli check src/' },
] as const;

const QUICK_START_COPY = [
  'npx @caustic-ui/cli init',
  'npx @caustic-ui/cli add button card dialog',
  'npx @caustic-ui/cli check src/',
].join('\n');

const GUIDE_CARDS = [
  {
    title: 'Install',
    desc: 'Package installation, Tailwind v4 setup and CLI workflow.',
    href: hrefFor.install,
  },
  {
    title: 'Principles',
    desc: 'Composition patterns, variant contracts and building rules.',
    href: hrefFor.principles,
  },
  {
    title: 'Design language',
    desc: 'Quiet ink hierarchy, bilingual typography, and disciplined layout rules.',
    href: hrefFor.designLanguage,
  },
  {
    title: 'For agents',
    desc: 'Offline routing catalog, CLI prompts and static checks.',
    href: hrefFor.agents,
  },
] as const;

export function Home(): JSX.Element {
  const [copied, setCopied] = useState(false);

  const copyQuickStart = async () => {
    try {
      await navigator.clipboard.writeText(QUICK_START_COPY);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <Page>
      {/* Editorial two-tone Polar header */}
      <header className="grid gap-24">
        <div className="grid gap-4">
          <h1 className="m-0 font-ui text-display font-normal text-text text-balance max-[899px]:text-stat">
            The UI system built for real SaaS
          </h1>
          <p className="m-0 font-ui text-display font-normal text-text-secondary text-balance max-[899px]:text-stat">
            and the coding agents building it.
          </p>
        </div>

        <p className="m-0 max-w-measure-body font-ui text-prose text-text-secondary text-pretty">
          Beyond AI slop and generic templates. {componentIds.length} production-grade React 19
          components paired with an explicit design language, agent guides, and a static linter so
          your interface never drifts.
        </p>

        <div className="flex flex-wrap items-center gap-10">
          <Button
            size="lg"
            variant="solid"
            radius="full"
            className="h-40 px-18 text-body font-medium"
            onClick={() => {
              window.location.hash = hrefFor.showcase;
            }}
          >
            <span>Explore Live Showcase</span>
            <ArrowRight className="size-icon-sm" />
          </Button>
          <Button
            size="lg"
            variant="soft"
            radius="full"
            className="h-40 px-18 text-body font-medium"
            onClick={() => {
              window.location.hash = hrefFor.install;
            }}
          >
            Verify with MIT Core
          </Button>
        </div>
      </header>

      {/* Compact Double-Bezel Quick Start CLI */}
      <Section
        id="quick-start"
        title="Quick start"
        description="Three commands from token setup to verified production components."
      >
        <div className="rounded-xl border border-border-subtle bg-bg-sunken p-4">
          <div className="flex items-center justify-between gap-12 px-16 py-8">
            <div className="flex items-center gap-8">
              <CausticMark size={15} />
              <span className="font-ui text-small text-text-secondary">Caustic CLI</span>
            </div>

            <div className="flex items-center gap-10">
              <span className="font-mono text-code-sm text-text-tertiary">zsh</span>
              <button
                type="button"
                onClick={() => {
                  void copyQuickStart();
                }}
                className="inline-flex h-28 cursor-pointer items-center gap-6 rounded-full bg-surface-raised px-10 font-ui text-caption text-text-secondary transition-colors duration-quick hover:text-text"
              >
                {copied ? <Check className="size-icon-xs" /> : <Copy className="size-icon-xs" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg bg-surface p-20">
            <pre className="m-0 font-mono text-code tabular-nums">
              <code>
                {QUICK_START_LINES.map((line) => (
                  <div key={line.num} className="flex gap-16">
                    <span
                      aria-hidden="true"
                      className="w-16 flex-none select-none text-right text-text-disabled"
                    >
                      {line.num}
                    </span>
                    {line.kind === 'blank' ? (
                      <span>&nbsp;</span>
                    ) : line.kind === 'comment' ? (
                      <span className="text-text-tertiary">{line.text}</span>
                    ) : (
                      <span>
                        <span className="text-text">{line.cmd}</span>
                        <span className="text-text-secondary">{line.args}</span>
                      </span>
                    )}
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </Section>

      {/* Core Primitives Directory (11 functional groups) */}
      <Section
        id="directory"
        title="Core Primitives"
        description="Organized by UI function across 11 groups. Click any component to open its live playground and API."
      >
        <div className="grid grid-cols-1 gap-12 min-[640px]:grid-cols-2 min-[1024px]:grid-cols-3">
          {coreComponentGroups.map((group) => (
            <div
              key={group.id}
              className="grid content-start gap-14 rounded-lg bg-surface p-20"
            >
              <div className="flex items-baseline justify-between gap-8 border-b border-border-subtle pb-10">
                <h3 className="m-0 font-ui text-title-sm font-medium text-text">{group.title}</h3>
                <span className="font-mono text-caption tabular-nums text-text-tertiary">
                  {group.items.length}
                </span>
              </div>

              <ul className="m-0 grid list-none gap-6 p-0">
                {group.items.map((comp) => (
                  <li key={comp.id}>
                    <a
                      href={hrefFor.component(comp.id)}
                      className="block font-ui text-body text-text-secondary no-underline transition-colors duration-quick hover:text-text"
                    >
                      {comp.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Foundation & Guides */}
      <Section
        id="foundation"
        title="Foundation & guides"
        description="Tokens, typography, spacing, contrast rules and architecture guides."
      >
        <div className="grid grid-cols-1 gap-12 min-[640px]:grid-cols-2">
          {GUIDE_CARDS.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="group grid content-between gap-12 rounded-lg bg-surface p-20 no-underline transition-colors duration-quick hover:bg-surface-raised"
            >
              <div className="grid gap-6">
                <span className="font-ui text-title font-normal text-text">{card.title}</span>
                <span className="font-ui text-body text-text-secondary">{card.desc}</span>
              </div>
              <span className="inline-flex items-center gap-6 font-ui text-small text-text-tertiary group-hover:text-text">
                <span>Read guide</span>
                <ArrowRight className="size-icon-xs" />
              </span>
            </a>
          ))}
        </div>

        <div className="grid gap-16 rounded-lg bg-surface p-20">
          <div className="flex items-baseline justify-between gap-8 border-b border-border-subtle pb-10">
            <h3 className="m-0 font-ui text-title-sm font-medium text-text">Foundation tokens</h3>
            <span className="font-mono text-caption tabular-nums text-text-tertiary">
              {foundationPages.length} pages
            </span>
          </div>
          <div className="flex flex-wrap gap-8">
            {foundationPages.map((p) => (
              <a
                key={p.slug}
                href={hrefFor.foundation(p.slug)}
                className="rounded-full bg-bg-sunken px-12 py-6 font-ui text-small text-text-secondary no-underline transition-colors duration-quick hover:bg-surface-raised hover:text-text"
              >
                {p.title}
              </a>
            ))}
          </div>
        </div>

        {agentComponentGroup ? (
          <div className="grid gap-16 rounded-lg bg-surface p-20">
            <div className="flex flex-wrap items-center justify-between gap-8 border-b border-border-subtle pb-10">
              <div className="flex items-center gap-10">
                <h3 className="m-0 font-ui text-title-sm font-medium text-text">
                  {agentComponentGroup.title}
                </h3>
                <span className="rounded-full bg-bg-sunken px-8 py-2 font-mono text-caption text-text-tertiary">
                  Preview
                </span>
              </div>
              <span className="font-mono text-caption tabular-nums text-text-tertiary">
                {agentComponentGroup.items.length} components
              </span>
            </div>
            <div className="flex flex-wrap gap-8">
              {agentComponentGroup.items.map((comp) => (
                <a
                  key={comp.id}
                  href={hrefFor.component(comp.id)}
                  className="rounded-full bg-bg-sunken px-12 py-6 font-ui text-small text-text-secondary no-underline transition-colors duration-quick hover:bg-surface-raised hover:text-text"
                >
                  {comp.name}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </Section>
    </Page>
  );
}
