# List

> Rows in a rounded container for settings, people, media or collections, with selection, reorder and row actions.

- Import: `import { List, ListRow, ListGroup, ListGroupHeading, ListGroupFooter, ListAddRow, ListRowIndicator, ListRowHandle, ListRowTray } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add list`
- Id: `list`, category list
- Roles: `collection.list`, also fits `choice.single`, `choice.multi`, `property.panel`, `navigation.local`
- Placement: page, end, start, inspector, form
- Also known as: grouped list, inset list, table view, rows, settings list, reorderable

## When to use

- Use grouped for a settings form. Use opaque for an inspector collection that ends with an add row.
- It is an inline surface; floating lists belong to Menu and Select.
- Often placed with [section-header](section-header.md), [switch](switch.md), [avatar](avatar.md), [badge](badge.md), [icon-button](icon-button.md), [button](button.md).

## When not to use

- Use [nav-list](nav-list.md) instead when the rows move between pages in a sidebar.
- Use [table](table.md) instead when the items have several columns to compare or sort.
- Use [select](select.md) instead when a long choice set should stay closed until opened.
- Use [menu](menu.md) instead when the list floats over the page as actions.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: grouped*, opaque, subtle, soft, outline, ghost. List surface. grouped (default) = the inset-grouped surface: surface fill with the shadow-edge hairline. opaque = the same fill with compact rows, a full-width top edge, the semibold heading and the add row. subtle = the soft fill (surface-muted) plus a 1px inside edge (border). soft = the surface-muted fill, no edge. outline = no fill, one 1px border edge; the heading does not redraw it, so the header edge and the container edge are one line. ghost = no fill, no edge. The list has no tone.
- `radius`: none, xs, sm, md*, lg, xl. Corner radius of the surface by radius token. Default md (14).
- `rowSize`: xs, sm, md*, lg. Row size: minimum height 40, 48, 52, 64. With dividers false the gap between the rows steps with it: 2, 4, 4, 8 (there is no separate row gap prop).
- `dividers`: true*, false.
- `reorder`: true, false*.

On `ListRow`:
- `tint`: coral, iris*, mint, amber, slate.

## Props of `List`

- `announce`: `((event: ListReorderAnnouncement) => string) | ((event: ListReorderAnnouncement) => string)`. List prop, required when reorderable. Builds the text of the polite live region from { type: "picked" | "moved" | "dropped" | "cancelled"; title; position; size } (position is 1-based; for "cancelled" the original position). No built-in default.
- `aria-label`: `string`. List prop. Accessible name when there is no heading.
- `defaultOrder`: `string[]`. List prop. Uncontrolled initial order. Defaults to the order of the children.
- `defaultValue`: `string | null | string[]`. List prop. Uncontrolled initial selection. Default null in single mode, [] in multiple mode.
- `disabled`: `boolean`, default `false`. List prop: disables every choice, handle and trigger. ListRow prop: this row cannot be chosen or moved (other rows skip over it).
- `handleLabel`: `((title: string) => string) | ((title: string) => string)`. List prop, required when reorderable. Builds the aria-label of each drag handle from the row title (the itemValue when the title is not a string), e.g. t => `Reorder ${t}`. No built-in default.
- `heading`: `ReactNode`. List prop. Caption inside the surface above the rows; also the accessible name.
- `headingBand`: `boolean`, default `false`. List prop. Puts the heading on a bg-sunken band so it reads apart from the first row. Default off.
- `headingEnd`: `ReactNode`. List prop. Count, meta or one IconButton xs at the end of the heading.
- `indicator`: `'check' | 'radio'`, default `check`. List prop, single mode only: check = the tick at the end of the checked row; radio = an 18px radio circle at the start of every row. Multiple mode always shows the box.
- `instructions`: `string`, default ``. List prop, required when reorderable. The hidden instruction the handles are described by. No built-in default.
- `numbered`: `boolean`, default `false`. List prop. Show the position badge on reorderable rows.
- `order`: `string[]`. List prop. Controlled order: the row itemValues from first to last.
- `reorderable`: `boolean`, default `false`. List prop. Rows can be reordered by pointer drag or from the keyboard handle. Rows need itemValue. Type rule: a reorderable list takes rowActions none or hover only (swipe would fight the drag).
- `rowActions`: `'none' | 'hover' | 'swipe'`, default `none`. List prop. hover = the row actions are IconButton xs that appear on row hover or focus (desktop); swipe = the row slides left to reveal a tray of labelled actions (touch).
- `selection`: `ListSelection`. List prop. A selection from useListSelection (spread its rootProps) instead of the selection props.
- `selectionMode`: `'none' | 'single' | 'multiple'`, default `none`. List prop. single = one choice (radio group); multiple = any number (checkbox group). Rows need itemValue. The same as useListSelection.
- `title`: `string`. ListRow prop. Row title.
- `value`: `string | null | string[]`. List prop: controlled selection, a string (or null) in single mode, string[] in multiple mode. ListRow prop: the setting value at the end of the row (ReactNode).

## Events

- `onClick(MouseEvent<HTMLDivElement, MouseEvent>)`: the row trigger is activated by pointer, Enter or Space (ListRow prop)
- `onReorder(ListReorderEvent)`: a row is dropped at a new position, by pointer or keyboard (List prop). from and to are zero-based; order is the full new order. Not called for a drop in place or a cancel.
- `onValueChange(string | string[])`: the selection changes (List prop): single mode reports the chosen value, multiple mode the full new array in row order

On `ListRow`:
- `onAction({ id: string; })`: a row action is activated (ListRow prop); a swipe row closes afterwards
- `onOpenChange(boolean)`: swipe actions: the row opens or closes by swipe, tap, Escape, outside press or focus entering the tray (ListRow prop)

On `ListAddRow`:
- `onAdd(MouseEvent<HTMLButtonElement, MouseEvent>)`: the add row is activated (ListAddRow prop)

## Parts

- `ListRow` (inside `List`). One row: leading, title and description, value, trailing content and chevron. Interactive when it has onClick, href or asChild; a choice in a selection list; draggable in a reorderable list; with actions in a rowActions list. Props: `actions`, `asChild`, `defaultOpen`, `description`, `disabled`, `dragging`, `duration`, `end`, `href`, `icon`, `itemValue`, `leading`, ....
- `ListGroup`. Outer wrapper: an outside heading above, one or more lists, a note below.
- `ListGroupHeading` (inside `ListGroup`). Caption above a list, outside its surface.
- `ListGroupFooter` (inside `ListGroup`). Note below a list, outside its surface.
- `ListAddRow` (inside `List`). The last row of a collection: a dashed top edge, a plus glyph and the label in accent.text (the list's one action). Props: `onAdd`.
- `ListRowIndicator`. The selection mark of a row, from the List selection: the 18px box (multiple), the radio circle (single, indicator radio) or the end tick (single, indicator check). Decorative; the row trigger carries aria-checked. Props: `itemValue`.
- `ListRowHandle`. The grip of a reorderable row, from the List reorder: the keyboard and assistive entry point (Space picks up and drops, arrows move, Escape cancels), aria-pressed while picked up, described by the hidden instruction. Props: `itemValue`.
- `ListRowTray`. The swipe tray under a row: one 72px button per action (icon over a one-word label). Focusing one opens the row. Props: `actions`, `controller`.

## Keyboard

- `Tab`: moves through the row triggers and the controls inside rows in DOM order. Selection single: one tab stop (the checked row, or the first row when nothing is checked); multiple: every row. Reorder: the handles. Actions: the tools and the tray actions (focus inside the tray opens a swipe row).
- `Enter`: activates the focused trigger, handle, action or add row
- `Space`: activates the focused trigger (selects / toggles a choice), picks a row up or drops it from its handle
- `ArrowDown / ArrowRight, ArrowUp / ArrowLeft`: selection single: move focus to the next / previous row and select it (wraps). Reorder, handle not picked up: previous / next handle; picked up (Up / Down): move the row one position, stopping at the ends
- `Home / End`: selection single: first / last row, selects it. Reorder, picked up: move the row to the first / last position
- `Escape`: reorder: cancel a pick-up (the row returns, onReorder is not called). Swipe actions: close the row and return focus to it
- `Blur`: reorder: losing focus while picked up cancels, same as Escape

## Pointer and motion

- hovering an interactive row fills it with fill-hover; fill-pressed follows while the pointer is down; a control inside a row handles its own click
- selection: pressing a row selects it (single) or toggles it (multiple); pressing the checked row in single mode keeps it checked
- reorder: pressing and moving the pointer 4px on a row drags it (touch from the handle): the row lifts and follows the pointer, and the rows its centre passes slide aside by its height; releasing inside the list drops it into the open slot (it glides there) and reports onReorder when the position changed; releasing outside cancels. Near an edge the scroll parent scrolls
- swipe actions: dragging the body left by 30px or more opens it (it slides by the tray width and stays); dragging right 30px, tapping an open row, pressing outside or Escape closes it; only one row is open at a time
- hover actions: hovering or focusing within the row fades the tools in (quick duration)
- opaque: pressing the add row adds an item (onAdd); rows are read-only summaries unless they have a trigger

## Accessibility

- The list is a real ul with role="list" and li rows. The heading title names it through aria-labelledby; without a heading, pass aria-label.
- The stretched trigger is named by the row title (aria-labelledby), and its description by aria-describedby when a description exists. The chevron, tile, glyph and marks are decorative.
- A row that is not a link or a button (a settings row with a Switch) has no trigger; the control inside the row has its own accessible name.
- Selection: single mode is a radio group (root role radiogroup, triggers role radio with aria-checked, roving tabindex); multiple mode is a group of checkboxes (root role group, triggers role checkbox). The root is labelled by the heading or aria-label (required in a selection). The checked state is carried by aria-checked and the mark, never by colour alone.
- Reorder: dragging is never the only way. Every handle is a real button named by handleLabel ("Reorder <title>"), with aria-pressed while picked up and aria-describedby pointing to the hidden instruction. The live region announces "Picked up Lagoon, position 1 of 4", "Moved to position 2 of 4", "Dropped at position 2 of 4" and "Cancelled, back at position 1 of 4" (your announce). Position numbers are visual; the drop position is shown by geometry (the open slot), and the held row is lifted, not only recoloured. No default text: your code supplies handleLabel, instructions and announce.
- Row actions: swiping is never the only way. The tray actions are real buttons in the tab order after the row content and focusing one opens the row; a closed tray stays in the DOM. Hover tools are IconButtons named by the action label and reachable by Tab (focus within the row shows them). Destructive actions use a label that names the outcome; confirm irreversible ones with an alert dialog. Reduced motion: the body jumps to its open position.
- Meta text (description, value, end) is text.tertiary, which passes 4.5:1 on the surface. Tile glyphs use the on colour of their identity fill.

## Examples

Grouped list:

```tsx
<ListGroup className="mx-auto max-w-440">
  <ListGroupHeading>Workspace</ListGroupHeading>
  <List rowSize="sm">
    <ListRow
      icon={<User />}
      tint="mint"
      title="Account"
      description="mina@example.com"
      navigates
      href="#"
    />
    <ListRow
      icon={<Bell />}
      tint="mint"
      title="Notifications"
      value="Mentions only"
      navigates
      href="#"
    />
    <ListRow
      icon={<WandSparkles />}
      tint="amber"
      title="Agent edits shared components"
      description="Asks before changing instances"
      end={<Switch size="sm" defaultChecked aria-label="Agent edits shared components" />}
    />
    <ListRow
      icon={<KeyRound />}
      tint="slate"
      title="Providers"
      value="2 connected"
      navigates
      href="#"
    />
  </List>
  <ListGroupFooter>The agent never publishes without your approval.</ListGroupFooter>
  <List rowSize="sm" className="mt-12" aria-label="Danger zone">
    <ListRow title="Leave workspace" href="#" />
  </List>
</ListGroup>
```

Avatar list:

```tsx
<List heading="Members" headingEnd="4" className="mx-auto max-w-480">
  <ListRow
    leading={<Avatar name="Mina Kang" color="coral" size="lg" presence />}
    title="Mina Kang"
    description="mina@example.com, editing Pricing"
    end={
      <Badge variant="outline" radius="xs">
        Admin
      </Badge>
    }
  />
  <ListRow
    leading={<Avatar name="Jun Seo" color="iris" size="lg" />}
    title="Jun Seo"
    description="Invited 2 days ago"
    end={
      <Button variant="ghost" size="xs">
        Resend
      </Button>
    }
  />
  <ListRow
    leading={<Avatar name="Assistant" kind="agent" size="lg" />}
    title="Assistant"
    description="Agent, working on Team card"
  />
  <ListRow
    leading={<Avatar name="Dahee Han" color="mint" size="lg" />}
    title="Dahee Han"
    description="Viewer"
    end={
      <IconButton size="xs" label="Member actions">
        <Ellipsis />
      </IconButton>
    }
  />
</List>
```

More examples: Media list; Section header in a list; List selection selection list; List selection radio indicator; List reorder reorderable list; List actions row actions; Append list; Append list heading band. Read them with `npx @caustic-ui/cli show list --depth full`.

## Related

Built from [icon-button](icon-button.md).

## What to check

- Place each part inside its parent: `ListRow` in `List`, `ListGroupHeading` in `ListGroup`, `ListGroupFooter` in `ListGroup`, `ListAddRow` in `List`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
