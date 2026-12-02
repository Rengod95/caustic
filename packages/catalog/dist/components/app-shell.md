# AppShell

> Frame a web or desktop workspace with an optional icon rail, collapsible sidebar, sticky 48px header, fluid main stage and optional trailing aside.

- Import: `import { AppShell, AppShellAside, AppShellAsideTrigger, AppShellHeader, AppShellMain, AppShellMobileTrigger, AppShellRail, AppShellSidebar, AppShellSidebarHeader, AppShellSidebarTrigger } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add app-shell`
- Id: `app-shell`, category structure
- Roles: `layout.structure`, `navigation.global`
- Placement: page, stage
- Also known as: console shell, desktop shell, connected chrome, dual rail, sidebar layout, inset shell, titlebar, mobile drawer

## When to use

- Use variant="connected" with trafficLightInset and header draggable for desktop apps where rail, sidebar and titlebar share one continuous sunken frame.
- Place AppShellSidebarTrigger and AppShellAsideTrigger anywhere inside AppShell to toggle panels without wiring manual context state.
- Omit AppShellRail when a single sidebar is enough; its auto grid track collapses cleanly to zero width.
- Often placed with [nav-list](nav-list.md), [breadcrumb](breadcrumb.md), [page-container](page-container.md), [side-panel](side-panel.md), [sheet](sheet.md), [section-header](section-header.md).

## When not to use

- Use [split-layout](split-layout.md) instead when the screen only needs a two-column split inside an existing page rather than full application chrome.
- Use [side-panel](side-panel.md) instead when only one docked resizable panel is needed inside an existing workspace layout.
- Use [page-container](page-container.md) instead when the page uses a centered reading or marketing layout without persistent navigation rails.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: flat*, inset, connected. Surface separation style: flat hairlines, inset rounded stage, or connected continuous sunken desktop chrome.
- `contained`: true, false*. Switches between full-viewport min-h-dvh and parent-bounded h-full scroll.
- `headerSpan`: stage*, full. Header placement across stage and aside only, or across the full window width.
- `trafficLightInset`: true, false*. Applies macOS traffic-light safe leading inset to the top-left header band.

On `AppShellAside`:
- `width`: toc*, inspector. Desktop rail width token for sidebar (220px or 248px) and aside (200px or 320px).

On `AppShellAsideTrigger`:
- `radius`: none, xs, sm, md, lg, xl, full*.

## Props of `AppShell`

- `asideOpen`: `boolean`. Controlled open state of the trailing aside at 1280px and wider.
- `children`: `ReactNode`. Optional AppShellRail, AppShellSidebar (with optional AppShellSidebarHeader), AppShellHeader, AppShellMain and optional AppShellAside.
- `defaultAsideOpen`: `boolean`, default `true`. Initial uncontrolled open state of the trailing aside. Default true.
- `defaultMobileNavOpen`: `boolean`, default `false`. Initial uncontrolled open state of the mobile navigation Sheet.
- `defaultSidebarOpen`: `boolean`, default `true`. Initial uncontrolled open state of the desktop sidebar. Default true.
- `draggable`: `Booleanish`, default `false`. AppShellHeader or AppShellSidebarHeader prop enabling desktop window dragging while keeping interactive controls clickable.
- `mobileNavOpen`: `boolean`. Controlled open state of the mobile navigation Sheet below 900px.
- `mobileNavTitle`: `string`, default `Navigation`. Accessible title of the mobile navigation Sheet. Default "Navigation".
- `sidebarOpen`: `boolean`. Controlled open state of the desktop sidebar at 900px and wider.
- `sidebarWidth`: `'sm' | 'md'`, default `sm`. Width of the desktop sidebar rail: sm (220px, default) or md (248px).

## Events

- `onAsideOpenChange(boolean)`: Fires when the trailing aside opens or closes.
- `onMobileNavOpenChange(boolean)`: Fires when the mobile navigation Sheet opens or closes.
- `onSidebarOpenChange(boolean)`: Fires when the desktop sidebar opens or closes.

On `AppShellAsideTrigger`:
- `onPressedChange(boolean)`: 

## Parts

- `AppShellAside` (inside `AppShell`). Trailing contextual rail in an AppShell. Shown at 1280px and wider when asideOpen is true. Props: `label`, `width`.
- `AppShellAsideTrigger` (inside `AppShellHeader`). Standalone IconButton that toggles the trailing AppShellAside from anywhere inside AppShell. Props: `children`, `defaultPressed`, `disabled`, `label`, `onPressedChange`, `pressed`, `radius`, `size`, `variant`.
- `AppShellHeader` (inside `AppShell`). Sticky 48px header band at the top of the AppShell stage or across the full desktop window width. Props: `draggable`.
- `AppShellMain` (inside `AppShell`). Primary workspace stage inside an AppShell. Owns vertical scroll when contained is true.
- `AppShellMobileTrigger`. Button shown below 900px inside AppShellHeader to toggle the mobile navigation Sheet. Props: `children`, `defaultPressed`, `disabled`, `label`, `onPressedChange`, `pressed`, `radius`, `size`, `variant`.
- `AppShellRail` (inside `AppShell`). Optional far-left 60px workspace icon rail. Hidden below 900px and collapses to 0px when omitted. Props: `label`.
- `AppShellSidebar` (inside `AppShell`). Leading navigation sidebar in an AppShell. Docks at 900px and wider when sidebarOpen is true, and opens inside a left Sheet below 900px when mobileNavOpen is true. Props: `label`, `width`.
- `AppShellSidebarHeader` (inside `AppShellSidebar`). 48px header band at the top of AppShellSidebar matching AppShellHeader rhythm and traffic-light padding. Props: `draggable`.
- `AppShellSidebarTrigger` (inside `AppShellHeader`). Standalone IconButton that toggles the desktop sidebar at 900px and wider and the mobile navigation Sheet below 900px. Can be placed anywhere inside AppShell. Props: `children`, `defaultPressed`, `disabled`, `label`, `onPressedChange`, `pressed`, `radius`, `size`, `variant`.

## Accessibility

- AppShellRail, AppShellSidebar, AppShellHeader, AppShellMain and AppShellAside render semantic nav, aside, header and main landmarks.
- Supply distinct label props on AppShellRail, AppShellSidebar and AppShellAside when multiple landmarks appear on the same page.
- Below 900px the sidebar opens inside a modal Sheet with focus trapping and Escape dismissal.

## Examples

DualRail:

```tsx
const CHANNELS = ['Metrics', 'Logs', 'Traces', 'Alerts', 'Dashboards'];

<div className="h-[340px] w-full overflow-hidden rounded-md border border-border-subtle">
  <AppShell variant="connected" headerSpan="full" trafficLightInset contained>
    <AppShellHeader draggable>
      <div className="flex items-center gap-8">
        <AppShellSidebarTrigger />
        <span className="font-ui text-title-sm font-medium text-balance text-text">
          Observability
        </span>
      </div>
      <Button size="xs">Create alert</Button>
    </AppShellHeader>
    <AppShellRail>
      <IconButton label="Explore" size="sm" variant="soft" radius="sm">
        <Compass />
      </IconButton>
      <IconButton label="Inbox" size="sm" variant="ghost" radius="sm">
        <Inbox />
      </IconButton>
      <IconButton label="Stacks" size="sm" variant="ghost" radius="sm">
        <Layers />
      </IconButton>
      <IconButton label="Settings" size="sm" variant="ghost" radius="sm">
        <Settings />
      </IconButton>
    </AppShellRail>
    <AppShellSidebar>
      <nav aria-label="Observability sections" className="flex flex-col gap-4 p-12">
        {CHANNELS.map((item, i) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            aria-current={i === 0 ? 'page' : undefined}
            className={
              i === 0
                ? 'rounded-sm bg-fill-selected px-8 py-4 font-ui text-body font-medium text-text'
                : 'rounded-sm px-8 py-4 font-ui text-body text-text-secondary hover:bg-fill-hover'
            }
          >
            {item}
          </a>
        ))}
      </nav>
    </AppShellSidebar>
    <AppShellMain>
      <div className="flex flex-col gap-12 p-24">
        <h2 className="font-ui text-title-sm font-medium text-balance text-text">
          Service throughput
        </h2>
        <p className="max-w-measure-body font-ui text-body text-pretty text-text-secondary">
          Pair AppShellRail with a full-span draggable titlebar for multi-tier desktop tools.
        </p>
      </div>
    </AppShellMain>
  </AppShell>
</div>
```

Inset:

```tsx
<div className="h-[320px] w-full overflow-hidden rounded-md border border-border-subtle">
  <AppShell variant="inset" sidebarWidth="sm" contained>
    <AppShellSidebar>
      <AppShellSidebarHeader>
        <span className="font-ui text-title-sm font-medium text-balance text-text">
          Console
        </span>
      </AppShellSidebarHeader>
      <div className="flex flex-col gap-8 p-12">
        <span className="font-ui text-body text-text-secondary">Dashboard</span>
        <span className="font-ui text-body text-text-secondary">Customers</span>
        <span className="font-ui text-body text-text-secondary">Invoices</span>
      </div>
    </AppShellSidebar>
    <AppShellHeader>
      <div className="flex items-center gap-8">
        <AppShellSidebarTrigger />
        <span className="font-ui text-body font-medium text-text">Dashboard</span>
      </div>
      <Button size="xs" variant="soft">
        Export
      </Button>
    </AppShellHeader>
    <AppShellMain>
      <div className="flex flex-col gap-12 p-24">
        <h2 className="font-ui text-title-sm font-medium text-balance text-text">
          Inset stage
        </h2>
        <p className="max-w-measure-body font-ui text-body text-pretty text-text-secondary">
          The sunken outer shell frames a rounded main stage with a single subtle edge.
        </p>
      </div>
    </AppShellMain>
  </AppShell>
</div>
```

## Related

Built from [icon-button](icon-button.md), [sheet](sheet.md).

## What to check

- Place each part inside its parent: `AppShellAside` in `AppShell`, `AppShellAsideTrigger` in `AppShellHeader`, `AppShellHeader` in `AppShell`, `AppShellMain` in `AppShell`, `AppShellRail` in `AppShell`, `AppShellSidebar` in `AppShell`, `AppShellSidebarHeader` in `AppShellSidebar`, `AppShellSidebarTrigger` in `AppShellHeader`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
