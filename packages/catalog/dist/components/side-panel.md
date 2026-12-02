# SidePanel

> The frame of a side region: a header, a scrolling body and a footer, with resize and collapse.

- Import: `import { SidePanel } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add side-panel`
- Id: `side-panel`, category structure
- Roles: `layout.container`, `navigation.global`, also fits `property.panel`, `agent.conversation`
- Placement: start, end
- Also known as: sidebar, dock, pane, inspector panel, drawer, aside

## When to use

- Put panel tabs (Tabs, SegmentedControl or chips) in the header; the panel holds no content logic.
- It reports collapse and width changes; remembering them is up to the app.
- variant is only solid or subtle. Use attached for a panel flush with the wall (no radius, no shadow) and shadow to tune the lift; resizable needs a resizeLabel.
- Often placed with [nav-list](nav-list.md), [layer-tree](layer-tree.md), [scroll-area](scroll-area.md), [tabs](tabs.md).

## When not to use

- Use [sheet](sheet.md) instead when the panel opens over the page for a short task and then closes.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `placement`: start*, end. Region the panel sits in. start = the left column of the stage (library, layers, agent chat); end = the right column (inspector). Sets the attached hairline (the edge facing the stage), the collapse icon, and the resize handle edge and direction (reverse on end).
- `variant`: solid*, subtle. Look of the surface; both use the surface fill. solid (default) = the plain fill. subtle = the same fill with a 1px inside edge (border). Structure (attached, shadow) is not a variant.
- `attached`: true, false*.
- `radius`: none, xs, sm, md, lg, xl. Corner radius. Default md when floating and none when attached. A value sets every corner to that radius token.
- `shadow`: none*, sm, md, lg. Height shadow, as on Card. Default md when floating and none when attached; an explicit value applies to either.
- `dividers`: true*, false.
- `size`: xs, sm, md*, lg.

## Props of `SidePanel`

- `actions`: `ReactNode`. Header actions.
- `children`: `ReactNode`. Body content.
- `collapsed`: `boolean`. Controlled collapsed state.
- `collapseLabel`: `string`. aria-label of the collapse button (for example "Hide layers panel"). Required when collapsible.
- `collapsible`: `boolean`, default `true`. Render the collapse button in the header. When false the panel can still be collapsed through the controlled prop.
- `defaultCollapsed`: `boolean`, default `false`. Uncontrolled initial state.
- `defaultWidth`: `number`, default `352`. Uncontrolled initial width in px; 352 when omitted.
- `footer`: `ReactNode`. Footer content.
- `formatWidthText`: `(width: number) => string`. aria-valuetext builder passed to the handle.
- `header`: `ReactNode`. Header content in place of title (panel tabs, a segmented control). Rendered flex-1.
- `id`: `string`. Panel id, the target of aria-controls on the collapse button and on any external toggle. Generated when omitted.
- `label`: `string`, required. Accessible name of the landmark (aria-label), for example "Layers". Supplied by the app so it can be translated.
- `resizable`: `boolean`, default `false`. Show the ResizeHandle on the edge facing the stage. Drag it, or focus it and use ArrowLeft / ArrowRight (8px, Shift 32px), Home and End; double-click returns to 352. The width stays within 240 to 480.
- `resizeLabel`: `string`. Accessible name of the resize handle (for example "Panel width"). The handle renders only when it is given.
- `scrollLabel`: `string`. Passed to the body ScrollArea as its region label when the body is a primary reading surface.
- `shortcut`: `string`. Optional key combination that toggles collapse while focus is inside the panel (for example "Alt+["). Written as modifiers joined with + then a KeyboardEvent.key. The app owns any global shortcut.
- `title`: `ReactNode`. Header title. Use header instead for tabs.
- `width`: `number`. Controlled width in px, clamped to 240 to 480.

## Events

- `onCollapsedChange(boolean)`: the collapse button, the shortcut or the controlled prop path asks to collapse (true) or expand (false); not fired for a prop-driven change
- `onWidthChange(number)`: the resize handle changes the width; the payload is the clamped width in px

## Keyboard

- `Enter`: on the collapse button: collapse
- `Space`: on the collapse button: collapse
- `shortcut`: with the shortcut prop set and focus inside the panel: toggle collapse (does nothing when the key combination is not matched exactly)
- `Tab`: collapsed content is inert, so focus skips it; focus never lands in a hidden panel
- `ArrowLeft / ArrowRight / Home / End`: on the resize handle: resize (see ResizeHandle)

## Pointer and motion

- the collapse button toggles; the width animates to 0 with duration-base and ease-standard, and the content becomes inert at the start of the collapse and visible again at the start of the expand
- dragging the handle resizes within 240 to 480; double-click returns to 352
- when collapsing moves focus out of the panel (focus was on the collapse button), focus moves to the element that has aria-controls pointing at the panel, if one is present, otherwise to the document body

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The root is a complementary landmark and must be named. The title is a real h2; with a tab header, the label alone names the panel and the tabs follow the app's own tab semantics.
- Collapsed content is inert (and visibility hidden), so it leaves the accessibility tree and tab order but keeps its state. The root stays in the DOM so an external toggle's aria-controls remains valid.
- External toggles (the app toolbar buttons) must set aria-expanded and aria-controls to the panel id; the app owns their labels.

## Examples

Floating:

```tsx
const rowNames = ['Header', 'Navigation', 'Footer'];

function Rows({ label }: { label: string }) {
  return (
    <div className="grid py-4">
      {rowNames.map((r) => (
        <div
          key={r}
          className="px-inset-regular-x py-8 font-ui text-body font-medium text-text-secondary"
        >
          {label}: {r}
        </div>
      ))}
    </div>
  );
}

function Pair({ attached }: { attached: boolean }) {
  return (
    <div className={`flex h-[480px] w-full justify-between bg-bg ${attached ? 'p-0' : 'p-10'}`}>
      <SidePanel
        label="Layers"
        title="Layers"
        attached={attached}
        resizable
        resizeLabel="Panel width"
        collapseLabel="Hide layers panel"
      >
        <Rows label="Layers" />
      </SidePanel>
      <SidePanel
        label="Inspector"
        title="Inspector"
        attached={attached}
        placement="end"
        defaultWidth={272}
        collapseLabel="Hide inspector panel"
      >
        <Rows label="Inspector" />
      </SidePanel>
    </div>
  );
}

<Pair attached={false} />
```

Attached:

```tsx
const rowNames = ['Header', 'Navigation', 'Footer'];

function Rows({ label }: { label: string }) {
  return (
    <div className="grid py-4">
      {rowNames.map((r) => (
        <div
          key={r}
          className="px-inset-regular-x py-8 font-ui text-body font-medium text-text-secondary"
        >
          {label}: {r}
        </div>
      ))}
    </div>
  );
}

function Pair({ attached }: { attached: boolean }) {
  return (
    <div className={`flex h-[480px] w-full justify-between bg-bg ${attached ? 'p-0' : 'p-10'}`}>
      <SidePanel
        label="Layers"
        title="Layers"
        attached={attached}
        resizable
        resizeLabel="Panel width"
        collapseLabel="Hide layers panel"
      >
        <Rows label="Layers" />
      </SidePanel>
      <SidePanel
        label="Inspector"
        title="Inspector"
        attached={attached}
        placement="end"
        defaultWidth={272}
        collapseLabel="Hide inspector panel"
      >
        <Rows label="Inspector" />
      </SidePanel>
    </div>
  );
}

<Pair attached />
```

## Related

Built from [icon-button](icon-button.md), [resize-handle](resize-handle.md), [scroll-area](scroll-area.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
