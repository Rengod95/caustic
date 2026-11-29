# Dialog

> Ask for a decision, a short input or a form on top of the page, centred.

- Import: `import { Dialog, DialogBody, DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add dialog`
- Id: `dialog`, category overlay
- Roles: `overlay.modal`, also fits `agent.request`
- Placement: overlay
- Also known as: modal, confirm, alert dialog, prompt, popup, lightbox

## When to use

- A destructive confirm (title, description and footer buttons) says in its description how to undo.
- The compact form fits a two-line decision; pass title for a form with a header, body and several actions.
- Often placed with [button](button.md), [field](field.md), [input](input.md), [tag-input](tag-input.md), [token-diff](token-diff.md).

## When not to use

- Use [sheet](sheet.md) instead when the task belongs at the right, left or bottom edge with the page still in view.
- Use [popover](popover.md) instead when a few compact controls belong next to the element that opened them.
- Use [alert](alert.md) instead when the message needs no decision and can stay on the page.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `radius`: none, xs, sm, md, lg, xl. Corner radius of every corner. Unset = lg. Another key rounds every corner with that token.
- `shadow`: none, sm, md, lg*. Height shadow of the surface; none removes it. The surface is always the opaque surface-raised fill.
- `dividers`: true, false*.
- `size`: xs, sm, md*, lg.

## Props of `Dialog`

- `asChild`: `boolean`.
- `children`: `ReactNode`. Body content with title; the parts of a custom layout without it.
- `closeLabel`: `string`. aria-label of the close button (e.g. "Close"). Required whenever showClose is true; no built-in default. Optional in the type only because it is unused when showClose is false.
- `defaultOpen`: `boolean`. Uncontrolled initial state. Inline defaults to open.
- `deferPointerDownOutside`: `boolean`. When `true`, a `'pointerdown'` event outside of the layered element will wait for the interaction's click event before dispatching, allowing third-party code to stop propagation of later events and cancel dismissal.
- `description`: `ReactNode`. Header supporting text (with title).
- `footer`: `ReactNode`. Footer content (buttons, an optional flex-1 spacer), rendered in DialogFooter.
- `forceMount`: `true`. Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries.
- `icon`: `ReactNode`. Icon shown in the muted (surface-muted) tile before the title.
- `inline`: `boolean`, default `false`. Render in place, open, without portal or overlay (docs, examples, embedded flows).
- `modal`: `boolean`, default `true`. Trap focus and hide the page from assistive tech.
- `open`: `boolean`. Controlled open state.
- `padding`: `'sm' | 'md' | 'lg'`. Inset of the surface (compact frame: sm 10, md 12, lg 16) or of its header, body and footer bands (sectioned frame: sm 12, md 16, lg 20).
- `showClose`: `boolean`, default `false`. Close button (top-right in the compact frame, at the end of the header in the sectioned frame).
- `title`: `ReactNode`. Header title. Given, the dialog renders the sectioned frame: DialogHeader (icon tile, title, description, close), DialogBody around the children and DialogFooter around footer.
- `trigger`: `ReactNode`. Element that opens the dialog (rendered with asChild).

## Events

- `onCloseAutoFocus(Event)`: 
- `onEscapeKeyDown(KeyboardEvent)`: 
- `onFocusOutside(FocusOutsideEvent)`: 
- `onInteractOutside(PointerDownOutsideEvent | FocusOutsideEvent)`: 
- `onOpenAutoFocus(Event)`: 
- `onOpenChange(boolean)`: Escape, a close control, a DialogClose button or an outside press closes it
- `onPointerDownOutside(PointerDownOutsideEvent)`: 

## Parts

- `DialogBody`. Scrolling body between the header and the footer.
- `DialogClose` (inside `Dialog`), optional. Closes the dialog. Wrap a footer Button with asChild. Props: `asChild`.
- `DialogDescription` (inside `DialogHeader`). Accessible description of the dialog, shown under the title. Props: `asChild`.
- `DialogFooter` (inside `Dialog`). Actions, end-aligned with an 8px gap. A flex-1 empty element keeps one secondary action on the start edge.
- `DialogHeader` (inside `Dialog`). Title and description. Compact frame: a 4px stack. Sectioned frame: the header band, holding the icon tile, the heading (its children) and the close button.
- `DialogTitle` (inside `DialogHeader`). Accessible name of the dialog. Props: `asChild`.

## Keyboard

- `Escape`: close
- `Tab`: cycles inside while modal

## Pointer and motion

- pressing the overlay closes it
- DialogClose buttons close it through onOpenChange(false)
- motion: scales in from 96% with a fade, duration-slow, ease-spring; the overlay fades with duration-base; reduced motion shows the surface without moving

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The close button has no built-in English name: your code supplies closeLabel whenever showClose is true (Sheet passes "Close").
- Always render a title (the title prop or DialogTitle); a description when there is supporting text. Without a description the sectioned frame drops aria-describedby.
- A confirm that must be answered can pass role="alertdialog"; it is a plain pass-through, the dialog still closes on an outside press unless onInteractOutside prevents it.
- Buttons name the outcome (Detach, Delete theme, Keep theme), not OK / Cancel pairs.
- The icon tile is aria-hidden.

## Examples

Compact:

```tsx
<div className="grid place-items-center gap-12 rounded-md bg-bg-sunken p-16">
  <Dialog inline defaultOpen size="sm">
    <DialogTitle>Detach from component?</DialogTitle>
    <DialogDescription>
      This layer stops receiving updates from Button / Primary. You can reattach it from the
      history panel.
    </DialogDescription>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="ghost" size="sm">
          Cancel
        </Button>
      </DialogClose>
      <Button size="sm">Detach</Button>
    </DialogFooter>
  </Dialog>
</div>
```

Modal modal:

```tsx
const stage =
  'relative grid w-full place-items-center overflow-hidden rounded-md bg-scrim px-16 py-28';

<>
  <div className={stage}>
    <Dialog
      inline
      defaultOpen
      title="Invite people"
      description="They join Orbit Pay as editors."
      showClose
      closeLabel="Close"
      footer={
        <>
          <Button variant="ghost" size="sm" iconStart={<Link />}>
            Copy link
          </Button>
          <span className="flex-1" />
          <Button variant="outline" size="sm">
            Cancel
          </Button>
          <Button size="sm">Send invites</Button>
        </>
      }
    >
      <Field label="Email addresses">
        <TagInput defaultValue={['jun@orbit.co']} placeholder="Add email" />
      </Field>
      <div className="flex items-center justify-between gap-8">
        <span className="text-small text-text-tertiary">Role</span>
        <SegmentedControl aria-label="Role" size="xs" defaultValue="editor">
          <SegmentedControlItem value="viewer">Viewer</SegmentedControlItem>
          <SegmentedControlItem value="editor">Editor</SegmentedControlItem>
          <SegmentedControlItem value="admin">Admin</SegmentedControlItem>
        </SegmentedControl>
      </div>
    </Dialog>
  </div>
  <div className="flex flex-wrap items-center gap-8">
    <Button variant="outline" size="sm" iconStart={<Maximize2 />}>
      Open modal
    </Button>
    <Button variant="outline" size="sm">
      Open alert dialog
    </Button>
  </div>
</>
```

More examples: Modal alert dialog; Padding. Read them with `npx @caustic-ui/cli show dialog --depth full`.

## Related

Built from [icon-button](icon-button.md).
Used by [command-palette](command-palette.md), [sheet](sheet.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `DialogClose` in `Dialog`, `DialogDescription` in `DialogHeader`, `DialogFooter` in `Dialog`, `DialogHeader` in `Dialog`, `DialogTitle` in `DialogHeader`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
