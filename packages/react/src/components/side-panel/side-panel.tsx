'use client';
import { useId, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { PanelLeft, PanelRight } from '../../icons/index.ts';
import { cn } from '../../lib/cn.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import type { BlockRadius2, Shadow2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { IconButton } from '../icon-button/icon-button.tsx';
import { ResizeHandle } from '../resize-handle/resize-handle.tsx';
import { ScrollArea } from '../scroll-area/scroll-area.tsx';
import {
  sidePanelCollapseClass, sidePanelFooterVariants, sidePanelHeaderVariants, sidePanelPresetClass, sidePanelTitleVariants, sidePanelVariants,
  toRadius2, toShadow2, toTone2, type LegacyRadius, type LegacyShadow, type LegacyTone, type SidePanelPreset, type SidePanelSize,
} from './side-panel.variants.ts';

const isPreset = (v: string | undefined): v is SidePanelPreset => v === 'inspector' || v === 'pane' || v === 'wide';

/** Width presets in px: the Foundation shell metrics (studio.inspector-*, studio.pane-*). "wide" is fixed. */
const PRESETS: Record<SidePanelPreset, { width: number; bounds: { min: number; max: number } | null }> = {
  inspector: { width: 272, bounds: { min: 240, max: 360 } },
  pane: { width: 352, bounds: { min: 320, max: 480 } },
  wide: { width: 480, bounds: null },
};

export interface SidePanelProps extends Omit<ComponentProps<'aside'>, 'title' | 'children' | 'style'> {
  /** Accessible name of the landmark, supplied by the app so it can be translated. */
  label: string;
  /** Region the panel sits in: start (the left column of the stage) or end (the right column). Default start. */
  placement?: 'start' | 'end';
  /** @deprecated 1.0 value, removed in phase 5. Use placement; placement wins when both are set. */
  side?: 'start' | 'end';
  /** Surface: solid (default), subtle and soft (floating), outline and ghost (docked). */
  variant?: Variant2;
  /** Status colour: a ring on solid, the edge and wash on subtle, the wash on soft, the hairline on outline. Default neutral. */
  tone?: Tone2 | LegacyTone;
  /** Corner radius. Default md when floating, none when docked. */
  radius?: BlockRadius2 | LegacyRadius;
  /** Height shadow of a floating panel: none, sm, md (default) or lg. Ignored when docked. */
  shadow?: Shadow2 | LegacyShadow;
  /** @deprecated 1.0 value, removed in phase 5. floating = solid, docked = outline. variant wins when both are set. */
  appearance?: 'floating' | 'docked';
  /** Width preset: inspector 272 (240-360), pane 352 (320-480), wide 480 (fixed). */
  preset?: SidePanelPreset;
  /**
   * Density of the header and footer (xs, sm, md = default, lg).
   * The width preset names ('inspector' | 'pane' | 'wide') are @deprecated here: use preset.
   */
  size?: SidePanelSize | SidePanelPreset;
  /** Controlled width in px, clamped to the preset's bounds. Ignored by the fixed "wide" preset. */
  width?: number;
  /** Uncontrolled initial width in px; the preset width when omitted. */
  defaultWidth?: number;
  /** Show the resize handle (not in the compact layout). Needs resizeLabel; without it no handle is rendered. */
  resizable?: boolean;
  /** Accessible name of the resize handle. */
  resizeLabel?: string;
  /** aria-valuetext builder passed to the handle. */
  formatWidthText?: (width: number) => string;
  /** Controlled collapsed state. */
  collapsed?: boolean;
  /** Uncontrolled initial collapsed state. */
  defaultCollapsed?: boolean;
  /** Render the collapse button. It needs collapseLabel; without it no button is rendered. */
  collapsible?: boolean;
  /** aria-label of the collapse button. */
  collapseLabel?: string;
  /** Key combination that toggles collapse while focus is inside the panel, for example "Alt+[". */
  shortcut?: string;
  /** Header title. Use header instead for tabs. */
  title?: ReactNode;
  /** Header content in place of title (panel tabs, a segmented control). */
  header?: ReactNode;
  /** Header actions. */
  actions?: ReactNode;
  /** Footer content. */
  footer?: ReactNode;
  /** Hairlines under the header and above the footer. The header hairline shows only once the body has scrolled. */
  dividers?: boolean;
  /** Region label for the body scroller when it is a primary reading surface. */
  scrollLabel?: string;
  /** Collapse was requested (button, shortcut): true to collapse, false to expand. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** The resize handle changed the width (clamped px). */
  onWidthChange?: (width: number) => void;
  children?: ReactNode;
}

/** True when a KeyboardEvent matches a "Mod+Mod+Key" combination exactly. */
function matchesShortcut(e: KeyboardEvent, shortcut: string) {
  const parts = shortcut.split('+');
  const key = parts.pop() ?? '';
  const mods = new Set(parts.map(m => m.toLowerCase()));
  const same = (a: string, b: string) => (a.length === 1 && b.length === 1 ? a.toLowerCase() === b.toLowerCase() : a === b);
  return e.altKey === mods.has('alt') && e.ctrlKey === mods.has('ctrl') && e.metaKey === mods.has('meta') && e.shiftKey === mods.has('shift') && same(e.key, key);
}

/** Frame of a studio side region: labelled landmark, header, scrolling body, optional footer, resize and collapse. Holds no content logic. */
export function SidePanel({
  label, placement, side, appearance, variant: variantProp, tone, radius, shadow, preset: presetProp, size: sizeProp, width, defaultWidth, resizable = false, resizeLabel, formatWidthText,
  collapsed, defaultCollapsed = false, collapsible = true, collapseLabel, shortcut, title, header, actions, footer, dividers = true, scrollLabel,
  onCollapsedChange, onWidthChange, id, className, children, onKeyDown, ...props
}: SidePanelProps) {
  const generated = useId();
  const panelId = id ?? generated;
  const edge = placement ?? side ?? 'start';
  const size = isPreset(sizeProp) ? undefined : sizeProp;
  const presetName: SidePanelPreset = presetProp ?? (isPreset(sizeProp) ? sizeProp : 'pane');
  const preset = PRESETS[presetName];
  const variant: Variant2 = variantProp ?? (appearance === 'docked' ? 'outline' : 'solid');
  const docked = variant === 'outline' || variant === 'ghost';
  const ref = useRef<HTMLElement | null>(null);

  // The header hairline separates it from content that slid under it: it shows only once the body is scrolled.
  const [scrolled, setScrolled] = useState(false);
  // A drag, or a key step on the handle, is direct manipulation: the width follows at once (no transition).
  const [resizing, setResizing] = useState(false);
  const [isCollapsed, setCollapsed] = useControllableState({ value: collapsed, defaultValue: defaultCollapsed, onChange: onCollapsedChange });
  const [raw, setWidth] = useControllableState({ value: preset.bounds ? width : undefined, defaultValue: defaultWidth ?? preset.width, onChange: onWidthChange });
  const bounds = preset.bounds;
  const current = bounds ? Math.round(Math.min(bounds.max, Math.max(bounds.min, raw))) : preset.width;

  // Collapsing makes the content inert; hand focus to the external toggle (or the body) before it is lost.
  useLayoutEffect(() => {
    const panel = ref.current;
    if (!isCollapsed || !panel || !panel.contains(document.activeElement)) return;
    const toggle = Array.from(document.querySelectorAll<HTMLElement>('[aria-controls]')).find(el => !panel.contains(el) && el.getAttribute('aria-controls')?.split(' ').includes(panelId));
    if (toggle) toggle.focus(); else (document.activeElement as HTMLElement).blur();
  }, [isCollapsed, panelId]);

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || !shortcut || !matchesShortcut(e, shortcut)) return;
    e.preventDefault();
    setCollapsed(!isCollapsed);
  };

  // The preset's token supplies the width until the panel is resized or given a custom width.
  const customWidth = current !== preset.width ? `${current}px` : undefined;
  const hasHeader = title != null || header != null;

  return (
    <aside
      ref={ref}
      id={panelId}
      data-slot="side-panel"
      data-placement={edge}
      data-variant={variant}
      data-preset={presetName}
      data-state={isCollapsed ? 'collapsed' : 'expanded'}
      data-resizing={resizing || undefined}
      aria-label={label}
      inert={isCollapsed}
      style={{ '--side-panel-w': customWidth } as CSSProperties}
      className={cn(
        sidePanelVariants({
          placement: edge, variant, tone: toTone2(tone), radius: toRadius2(radius) ?? null, shadow: docked ? null : (toShadow2(shadow) ?? null),
        }),
        sidePanelPresetClass[presetName],
        isCollapsed ? 'invisible w-0 overflow-hidden opacity-0' : 'w-(--side-panel-w) group-data-[layout=compact]/app-shell:w-full',
        className,
      )}
      onKeyDown={handleKeyDown}
      {...props}
    >
      <div data-slot="side-panel-header" data-scrolled={scrolled || undefined} className={sidePanelHeaderVariants({ dividers: dividers && scrolled, size })}>
        {header != null && <div data-slot="side-panel-header-content" className="min-w-0 flex-1">{header}</div>}
        {header == null && title != null && <h2 data-slot="side-panel-title" className={sidePanelTitleVariants({ size })}>{title}</h2>}
        {!hasHeader && <span aria-hidden className="flex-1" />}
        {actions != null && <div data-slot="side-panel-actions" className="flex flex-none items-center gap-2">{actions}</div>}
        {collapsible && collapseLabel !== undefined && (
          <IconButton
            data-slot="side-panel-collapse"
            size={size === 'lg' ? 'sm' : 'xs'}
            label={collapseLabel}
            aria-expanded={!isCollapsed}
            aria-controls={panelId}
            onClick={() => setCollapsed(true)}
            className={sidePanelCollapseClass}
          >
            {edge === 'end' ? <PanelRight /> : <PanelLeft />}
          </IconButton>
        )}
      </div>
      <ScrollArea data-slot="side-panel-body" label={scrollLabel} onScroll={e => setScrolled(e.currentTarget.scrollTop > 0)} className={cn('flex-1 rounded-t-none', footer != null && 'rounded-b-none')}>{children}</ScrollArea>
      {footer != null && <div data-slot="side-panel-footer" className={sidePanelFooterVariants({ dividers, size })}>{footer}</div>}
      {resizable && bounds && resizeLabel !== undefined && (
        <ResizeHandle
          data-slot="side-panel-handle"
          label={resizeLabel}
          min={bounds.min}
          max={bounds.max}
          value={current}
          resetValue={preset.width}
          reverse={edge === 'end'}
          formatValueText={formatWidthText}
          controls={panelId}
          onValueChange={setWidth}
          onResizeStart={() => setResizing(true)}
          onResizeEnd={() => setResizing(false)}
          onKeyDown={() => setResizing(true)}
          onKeyUp={() => setResizing(false)}
          onBlur={() => setResizing(false)}
          className={cn('absolute inset-y-0 z-10 group-data-[layout=compact]/app-shell:hidden', edge === 'end' ? '-left-4' : '-right-4')}
        />
      )}
    </aside>
  );
}
