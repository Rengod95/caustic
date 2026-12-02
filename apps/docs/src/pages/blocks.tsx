import { useState, type JSX } from 'react';
import { ExternalLink } from '@caustic-ui/icons';
import { Badge, Button, WellCard, WellCardHeader, WellCardPanel } from '@caustic-ui/react';
import { hrefFor, navigate } from '../router.ts';
import { Page, PageHeader, Section } from '../ui.tsx';

interface ProBlockCatalogEntry {
  id: string;
  name: string;
  kind: 'Domain Shell' | 'SaaS Template';
  axis: string;
  intent: string;
}

const PRO_BLOCKS: readonly ProBlockCatalogEntry[] = [
  {
    id: 'master-detail-shell',
    name: 'Master-Detail Shell',
    kind: 'Domain Shell',
    axis: 'Data Ops & Workbenches',
    intent:
      'Split a workspace into independent scrollable list, detail and optional inspector panes with responsive mobile switching.',
  },
  {
    id: 'document-shell',
    name: 'Document Shell',
    kind: 'Domain Shell',
    axis: 'Knowledge & Content',
    intent:
      'Frame a knowledge base or document editor with a collapsible page tree, header, optional cover band, centered prose canvas and outline rail.',
  },
  {
    id: 'workbench-layout',
    name: 'Workbench Layout',
    kind: 'SaaS Template',
    axis: 'AI & Agentic',
    intent:
      'Arrange an interactive prompt or editor pane beside a live preview pane with an optional collapsible bottom console drawer.',
  },
  {
    id: 'auth-layout',
    name: 'Auth Layout',
    kind: 'SaaS Template',
    axis: 'Auth, Team & Governance',
    intent:
      'Frame sign-in, sign-up, SSO, sign-out and password recovery screens in a centered matte card or a responsive split form-and-media layout.',
  },
  {
    id: 'wizard-layout',
    name: 'Wizard Layout',
    kind: 'SaaS Template',
    axis: 'Auth, Team & Governance',
    intent:
      'Guide users through a multi-step onboarding, upgrade or setup flow with a top progress header, single or split step body and sticky action footer.',
  },
  {
    id: 'settings-layout',
    name: 'Settings Layout',
    kind: 'SaaS Template',
    axis: 'Auth, Team & Governance',
    intent:
      'Organize preference pages with a header, sticky section navigation, narrow preference stack and sticky unsaved-changes save bar.',
  },
  {
    id: 'checkout-layout',
    name: 'Checkout Layout',
    kind: 'SaaS Template',
    axis: 'Billing, Credits & Usage',
    intent:
      'Frame hosted checkout and plan upgrade screens with a sticky order summary card, payment and billing form card, and trust footer.',
  },
  {
    id: 'comparison-layout',
    name: 'Comparison Layout',
    kind: 'SaaS Template',
    axis: 'Billing, Credits & Usage',
    intent:
      'Present pricing plans or model tiers with a structured header, cadence controls, equal-height cards, feature matrix and FAQ band.',
  },
  {
    id: 'calendar-layout',
    name: 'Calendar Layout',
    kind: 'SaaS Template',
    axis: 'Data Ops & Workbenches',
    intent:
      'Structure a scheduling workspace with a top navigation toolbar, collapsible calendar sidebar, scrolling time grid and event inspector.',
  },
  {
    id: 'catalog-gallery-layout',
    name: 'Catalog Gallery Layout',
    kind: 'SaaS Template',
    axis: 'Data Ops & Workbenches',
    intent:
      'Arrange a searchable integrations, plugins or templates gallery with featured items, sticky facet filters, grid and pagination.',
  },
  {
    id: 'diff-review-layout',
    name: 'Diff Review Layout',
    kind: 'SaaS Template',
    axis: 'Dev, Observability & Audit',
    intent:
      'Frame a code or document review workspace with a sticky decision bar, changed-files tree, central diff stage and comments rail.',
  },
  {
    id: 'status-page-layout',
    name: 'Status Page Layout',
    kind: 'SaaS Template',
    axis: 'Dev, Observability & Audit',
    intent:
      'Present a centered trust and uptime page with an operational health banner, service uptime stack, incident timeline and footer.',
  },
];

const AXES = Array.from(new Set(PRO_BLOCKS.map((b) => b.axis)));

export function BlocksPage(): JSX.Element {
  const [axis, setAxis] = useState<string>('all');

  const visible =
    axis === 'all' ? PRO_BLOCKS : PRO_BLOCKS.filter((block) => block.axis === axis);

  return (
    <Page>
      <PageHeader
        eyebrow={
          <>
            <Badge>Caustic Pro</Badge>
            <span>Authenticated commercial registry</span>
          </>
        }
        title="Pro Blocks & Domain Shells"
        lead="Production domain shells and multi-step SaaS templates distributed separately from MIT Core via the private Pro registry and licensed repository access."
        badges={
          <>
            <Badge variant="soft">Commercial Edition</Badge>
            <Badge variant="soft">CLI Bearer Auth</Badge>
            <Badge variant="soft">{PRO_BLOCKS.length} blocks</Badge>
          </>
        }
      />

      <Section
        id="install-pro"
        title="Install from the authenticated Pro registry"
        description="Authenticate once with your license key and copy blocks directly into your repository."
      >
        <div className="rounded-xl border border-border-subtle bg-bg-sunken p-4">
          <div className="overflow-x-auto rounded-lg bg-surface p-16 font-mono text-code-sm text-text">
            <div>npx @caustic-ui/cli login &lt;your-license-key&gt;</div>
            <div>npx @caustic-ui/cli add pro/settings-layout pro/diff-review-layout</div>
          </div>
        </div>
        <div className="flex flex-wrap gap-10">
          <Button
            size="sm"
            variant="solid"
            onClick={() => window.open('https://github.com/caustic-ui/caustic/discussions', '_blank')}
          >
            <span>Open Pro &amp; Bespoke Inquiry</span>
            <ExternalLink className="size-icon-xs" />
          </Button>
          <Button
            size="sm"
            variant="soft"
            onClick={() => navigate(hrefFor.showcase)}
          >
            Explore Live SaaS Showcase
          </Button>
        </div>
      </Section>

      <Section
        id="catalog"
        title={`Block catalog (${visible.length} of ${PRO_BLOCKS.length})`}
        description="Filter commercial SaaS layouts by product domain axis."
      >
        <div className="flex flex-wrap gap-6" role="group" aria-label="Filter blocks by axis">
          <Button
            size="xs"
            variant={axis === 'all' ? 'solid' : 'soft'}
            onClick={() => setAxis('all')}
          >
            All ({PRO_BLOCKS.length})
          </Button>
          {AXES.map((a) => {
            const count = PRO_BLOCKS.filter((b) => b.axis === a).length;
            return (
              <Button
                key={a}
                size="xs"
                variant={axis === a ? 'solid' : 'soft'}
                onClick={() => setAxis(a)}
              >
                {a} ({count})
              </Button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-12 min-[760px]:grid-cols-2">
          {visible.map((block) => (
            <WellCard key={block.id} variant="surface" radius="md">
              <WellCardHeader>
                <div className="flex w-full items-center justify-between gap-8">
                  <span className="font-ui text-title-sm font-medium text-text">{block.name}</span>
                  <Badge variant="soft" size="xs">
                    {block.kind}
                  </Badge>
                </div>
              </WellCardHeader>
              <WellCardPanel className="grid gap-10">
                <p className="m-0 font-ui text-small text-text-secondary">{block.intent}</p>
                <div className="flex items-center justify-between gap-8 border-t border-border-subtle pt-10 font-mono text-caption text-text-tertiary">
                  <span>{block.axis}</span>
                  <span>pro/{block.id}</span>
                </div>
              </WellCardPanel>
            </WellCard>
          ))}
        </div>
      </Section>
    </Page>
  );
}
