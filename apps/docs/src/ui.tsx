import { Component, isValidElement, type ReactNode, type JSX } from 'react';
import { Badge, SectionHeader } from '@caustic-ui/react';

/** Catches a failing live example so one broken specimen never blanks the page. */
export class Boundary extends Component<
  { label: string; children: ReactNode },
  { error: Error | null }
> {
  override state: { error: Error | null } = { error: null };
  static getDerivedStateFromError(error: Error): { error: Error } {
    return { error };
  }
  override render(): ReactNode {
    if (this.state.error) {
      return (
        <div
          role="alert"
          className="rounded-md bg-danger-wash p-12 font-mono text-code text-danger-text"
        >
          {this.props.label} failed to render: {this.state.error.message}
        </div>
      );
    }
    return this.props.children;
  }
}

export function Page({ children }: { children: ReactNode }): JSX.Element {
  return (
    <article className="mx-auto grid w-full min-w-0 max-w-[60rem] grid-cols-[minmax(0,1fr)] content-start gap-40 px-16 py-32 min-[900px]:px-40 min-[900px]:py-40">
      {children}
    </article>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  badges,
}: {
  eyebrow?: ReactNode;
  title: string;
  lead?: ReactNode;
  badges?: ReactNode;
}): JSX.Element {
  return (
    <header className="grid gap-12">
      {eyebrow ? (
        <div className="flex flex-wrap items-center gap-6 text-small font-medium text-text-tertiary">
          {eyebrow}
        </div>
      ) : null}
      <h1 className="m-0 font-ui text-display text-text text-balance max-[899px]:text-title-lg">
        {title}
      </h1>
      {lead ? (
        <p className="m-0 max-w-[66ch] font-ui text-prose text-text-secondary">{lead}</p>
      ) : null}
      {badges ? <div className="flex flex-wrap items-center gap-6">{badges}</div> : null}
    </header>
  );
}

export function Section({
  id,
  title,
  description,
  children,
}: {
  id?: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
}): JSX.Element {
  return (
    <section id={id} data-section={id} className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-16">
      <SectionHeader title={title} description={description} divided />
      {children}
    </section>
  );
}

/** A framed live specimen: title bar over a dot-grid canvas. */
export function Specimen({
  title,
  meta,
  children,
  flush = false,
}: {
  title: string;
  meta?: ReactNode;
  children: ReactNode;
  flush?: boolean;
}): JSX.Element {
  return (
    <figure className="m-0 min-w-0 overflow-hidden rounded-lg bg-surface shadow-[0_0_0_1px_var(--cs-color-border-subtle)]">
      <figcaption className="flex items-center justify-between gap-12 border-b border-border-subtle bg-surface-raised px-14 py-8">
        <span className="font-ui text-body font-medium text-text">{title}</span>
        {meta ? <span className="font-mono text-code-sm text-text-tertiary">{meta}</span> : null}
      </figcaption>
      <div
        className={
          flush
            ? 'relative min-w-0 overflow-x-auto'
            : 'canvas-grid relative grid min-w-0 content-start gap-14 overflow-x-auto px-16 py-24 min-[900px]:px-24'
        }
      >
        {children}
      </div>
    </figure>
  );
}

export function Mono({ children }: { children: ReactNode }): JSX.Element {
  return <code className="font-mono text-code text-text">{children}</code>;
}

export function Chip({ children }: { children: ReactNode }): JSX.Element {
  return (
    <Badge radius="xs" className="font-mono">
      {children}
    </Badge>
  );
}

/** A bullet's key: its text, or the React key of an element item. Items with neither get no key. */
function bulletKey(item: ReactNode): string | undefined {
  if (typeof item === 'string' || typeof item === 'number') return String(item);
  if (isValidElement(item) && item.key !== null) return item.key;
  return undefined;
}

export function Bullets({ items }: { items: ReactNode[] }): JSX.Element {
  return (
    <ul className="m-0 grid list-none gap-8 p-0">
      {items.map((t) => (
        <li
          key={bulletKey(t)}
          className="relative max-w-[70ch] pl-16 font-ui text-body text-text-secondary before:absolute before:left-4 before:top-8 before:size-5 before:rounded-full before:bg-text-tertiary"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
