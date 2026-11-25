import type { ReactNode } from 'react';
import { Plus } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { IconButton } from '../icon-button/icon-button.tsx';
import { SidePanel, type SidePanelProps } from './side-panel.tsx';

type Props = Partial<SidePanelProps>;

const rowNames = ['Header', 'Navigation', 'Footer'];

function Rows({ label }: { label: string }) {
  return (
    <div className="grid py-4">
      {rowNames.map(r => <div key={r} className="px-inset-regular-x py-8 font-ui text-body font-medium text-text-secondary">{label} · {r}</div>)}
    </div>
  );
}

/** Gate cases share one page, and two landmarks with the same name fail axe; a case without a label gets one from its props. */
function caseLabel(p: Props) {
  const parts = Object.entries(p).filter(([, v]) => typeof v !== 'function' && v !== undefined).map(([k, v]) => `${k} ${String(v)}`);
  return parts.length ? `Layers ${parts.join(' ')}` : 'Layers';
}

function Frame({ placement, docked, children }: { placement?: 'start' | 'end'; docked: boolean; children: ReactNode }) {
  return (
    <div className={`flex h-[480px] w-full bg-bg ${docked ? 'p-0' : 'p-10'} ${placement === 'end' ? 'justify-end' : 'justify-start'}`}>{children}</div>
  );
}

function Pair({ variant }: { variant: 'solid' | 'outline' }) {
  return (
    <div className={`flex h-[480px] w-full justify-between bg-bg ${variant === 'outline' ? 'p-0' : 'p-10'}`}>
      <SidePanel label="Layers" title="Layers" variant={variant} preset="pane" resizable resizeLabel="Panel width" collapseLabel="Hide layers panel">
        <Rows label="Layers" />
      </SidePanel>
      <SidePanel label="Inspector" title="Inspector" variant={variant} placement="end" preset="inspector" collapseLabel="Hide inspector panel">
        <Rows label="Inspector" />
      </SidePanel>
    </div>
  );
}

export default defineFixture({
  id: 'side-panel',
  render: props => {
    const p = props as Props;
    return (
      <Frame placement={p.placement ?? p.side} docked={p.variant === 'outline' || p.variant === 'ghost' || p.appearance === 'docked'}>
        <SidePanel
          title="Layers"
          collapseLabel="Hide layers panel"
          actions={<IconButton size="xs" label="Add layer"><Plus /></IconButton>}
          footer={<span className="font-ui text-body font-medium text-text-tertiary">3 layers</span>}
          {...p}
          label={p.label ?? caseLabel(p)}
        >
          <Rows label="Layers" />
        </SidePanel>
      </Frame>
    );
  },
  examples: {
    floating: () => <Pair variant="solid" />,
    docked: () => <Pair variant="outline" />,
  },
});
