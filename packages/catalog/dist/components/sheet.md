# Sheet

> A panel that slides in at the right, left or bottom edge for settings, filters or a short sharing flow.

- Import: `import { Sheet, SheetClose } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add sheet`
- Id: `sheet`, category overlay
- Roles: `overlay.modal`, also fits `layout.container`
- Placement: overlay
- Also known as: drawer, bottom sheet, side sheet, slide-over, offcanvas, filters panel

## When to use

- Sheet is the edge-attached sibling of Dialog (right, left or bottom); Dialog itself is always centred.
- padding (sm, md, lg) sets the inset of the header, body and footer; the footer stays pinned to the bottom of a right or left sheet.
- The bottom-sheet grabber is decorative; it does not drag.
- Often placed with [button](button.md), [checkbox](checkbox.md), [switch](switch.md), [input](input.md).

## When not to use

- Use [dialog](dialog.md) instead when the task is a blocking decision that belongs in the centre.
- Use [side-panel](side-panel.md) instead when the panel stays docked beside the stage instead of overlaying it.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `placement`: right*, left, bottom.
- `radius`: none, xs, sm, md, lg, xl.
- `shadow`: none, sm, md, lg*.
- `size`: xs, sm, md*, lg.

## Props of `Sheet`

- `asChild`: `boolean`.
- `children`: `ReactNode`. Body content.
- `closeLabel`: `string`, default `Close`. aria-label of the close button.
- `defaultOpen`: `boolean`. Uncontrolled initial state. Inline defaults to open.
- `deferPointerDownOutside`: `boolean`. When `true`, a `'pointerdown'` event outside of the layered element will wait for the interaction's click event before dispatching, allowing third-party code to stop propagation of later events and cancel dismissal.
- `description`: `ReactNode`. Header supporting text.
- `dividers`: `boolean`, default `false`. Hairlines under the header and above the footer (off by default: the bands are separated by space).
- `footer`: `ReactNode`. Footer content, usually buttons.
- `forceMount`: `true`. Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries.
- `inline`: `boolean`, default `false`. Render the surface open, in place, without portal or overlay, positioned absolutely inside the nearest positioned ancestor (right: 56% of it wide).
- `open`: `boolean`. Controlled open state.
- `padding`: `'sm' | 'md' | 'lg'`. Inset of the header, body and footer: sm 12, md 16, lg 20. Unset follows size (xs 10, sm 12, md 14, lg 16). Without dividers the content starts 4px under the title (6 at lg).
- `showClose`: `boolean`, default `true`. Close IconButton at the end of the header.
- `title`: `DialogProps['title']`, required. Header title.
- `trigger`: `ReactNode`. Element that opens the sheet (rendered with asChild).

## Events

- `onCloseAutoFocus(Event)`: 
- `onEscapeKeyDown(KeyboardEvent)`: 
- `onFocusOutside(FocusOutsideEvent)`: 
- `onInteractOutside(PointerDownOutsideEvent | FocusOutsideEvent)`: 
- `onOpenAutoFocus(Event)`: 
- `onOpenChange(boolean)`: Escape, the close control, the overlay or a footer action closes it
- `onPointerDownOutside(PointerDownOutsideEvent)`: 

## Keyboard

- `Escape`: close
- `Tab`: cycles inside while open (focus is trapped)

## Pointer and motion

- pressing the overlay closes it
- slides in from its edge (Dialog placement motion)

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Title is always rendered. The grabber is decorative and does not drag.
- Focus returns to the trigger on close.

## Examples

Side:

```tsx
const sideStage =
  'relative h-[calc(var(--cs-size-dialog-sm)-var(--cs-space-20))] w-full overflow-hidden rounded-md bg-bg-sunken canvas-grid [background-size:var(--cs-space-16)_var(--cs-space-16)]';

const scrim = <div aria-hidden className="absolute inset-0 bg-scrim" />;

const Row = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-28 items-center gap-10">{children}</div>
);

const Count = ({ children }: { children: ReactNode }) => (
  <span className="text-caption tabular-nums text-text-tertiary">{children}</span>
);

<>
  <div className={sideStage}>
    {scrim}
    <Sheet
      inline
      defaultOpen
      title="Filters"
      footer={
        <>
          <Button variant="ghost" size="sm">
            Reset
          </Button>
          <Button size="sm">Show 51</Button>
        </>
      }
    >
      <Row>
        <Checkbox defaultChecked aria-label="Components" />
        <span className="min-w-0 flex-1">Components</span>
        <Count>42</Count>
      </Row>
      <Row>
        <Checkbox aria-label="Frames" />
        <span className="min-w-0 flex-1">Frames</span>
        <Count>18</Count>
      </Row>
      <Row>
        <Checkbox defaultChecked aria-label="Edited by agent" />
        <span className="min-w-0 flex-1">Edited by agent</span>
        <Count>9</Count>
      </Row>
    </Sheet>
  </div>
  <div className="flex flex-wrap items-center gap-8">
    <Button variant="soft" size="sm" iconStart={<PanelRight />}>
      Open side sheet
    </Button>
    <Button variant="soft" size="sm" iconStart={<PanelLeft />}>
      Open left sheet
    </Button>
    <Button variant="soft" size="sm" iconStart={<PanelBottom />}>
      Open bottom sheet
    </Button>
  </div>
</>
```

Left:

```tsx
const sideStage =
  'relative h-[calc(var(--cs-size-dialog-sm)-var(--cs-space-20))] w-full overflow-hidden rounded-md bg-bg-sunken canvas-grid [background-size:var(--cs-space-16)_var(--cs-space-16)]';

const scrim = <div aria-hidden className="absolute inset-0 bg-scrim" />;

const Row = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-28 items-center gap-10">{children}</div>
);

const Count = ({ children }: { children: ReactNode }) => (
  <span className="text-caption tabular-nums text-text-tertiary">{children}</span>
);

<div className={sideStage}>
  {scrim}
  <Sheet
    inline
    defaultOpen
    placement="left"
    title="Layers"
    description="Pick what the canvas shows."
    footer={
      <>
        <Button variant="ghost" size="sm">
          Hide all
        </Button>
        <Button size="sm">Done</Button>
      </>
    }
  >
    <Row>
      <Checkbox defaultChecked aria-label="Frames" />
      <span className="min-w-0 flex-1">Frames</span>
      <Count>18</Count>
    </Row>
    <Row>
      <Checkbox aria-label="Guides" />
      <span className="min-w-0 flex-1">Guides</span>
      <Count>6</Count>
    </Row>
  </Sheet>
</div>
```

More examples: Padding; Bottom. Read them with `npx @caustic-ui/cli show sheet --depth full`.

## Related

Built from [dialog](dialog.md).
Used by [app-shell](app-shell.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
