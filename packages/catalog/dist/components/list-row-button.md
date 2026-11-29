# ListRowButton

> One list row that is a whole button, for opening a view or selecting an item, with an optional value and chevron.

- Import: `import { ListRowButton } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add list-row-button`
- Id: `list-row-button`, category list
- Roles: `navigation.local`, `collection.list`, also fits `action.secondary`
- Placement: start, end, form, page
- Also known as: drill in, chevron row, menu row, settings row, nav row, option row, destructive row, selectable row, file row, member row

## When to use

- Keep titles to one line: a long title truncates, so put the detail in meta or value.
- Use tone danger for a destructive row such as delete or leave; its title and icon take the danger colour.
- Mark the current row with selected: it sets aria-current and keeps its fill under the pointer.
- Often placed with [side-panel](side-panel.md), [badge](badge.md), [avatar](avatar.md), [icon-button](icon-button.md).

## When not to use

- Use [menu](menu.md) instead when the row is a choice inside a floating menu rather than a row on the page.
- Use [list](list.md) instead when the rows are read-only or scanned, not each a way into a view.
- Use [settings-list](settings-list.md) instead when each row sets one value with a control on the same line.
- Use [nav-list](nav-list.md) instead when the rows form a sidebar of pages or sessions with groups and counts.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `danger`: true, false*.
- `variant`: subtle, soft, outline, ghost*. Face emphasis, strongest first. subtle = the soft face plus a 1px inside edge (neutral: border; danger: danger edge). soft = the surface-muted face (danger: danger-wash). outline = no face, a 1px inside border-subtle hairline (danger: danger edge). ghost = no face until hover. Hover and pressed draw fill-hover and fill-pressed over the face in every variant.
- `radius`: none, xs, sm*, md, lg, xl. Corner radius of the row. Default sm (8), concentric inside a md panel. full is not offered.
- `size`: xs*, sm, md, lg.

## Props of `ListRowButton`

- `asChild`: `boolean`, default `false`. Render the child element (e.g. a router link) as the row. Its children become the title, which is not wrapped, so a long title in this mode does not truncate.
- `chevron`: `boolean`, default `false`. Trailing ChevronRight for a row that opens a deeper view.
- `children`: `ReactNode`. The title. One line; a long title truncates with an ellipsis.
- `disabled`: `boolean`, default `false`. Native disabled: text-disabled, no pointer events, no hover.
- `icon`: `ReactNode`. Lead icon or tile, in a 16px box.
- `meta`: `ReactNode`. Small text after the title, tertiary.
- `selected`: `boolean`, default `false`. The current row: fill-selected, data-selected and aria-current="true". It keeps the fill under the pointer.
- `value`: `ReactNode`. Trailing value text, tertiary; does not shrink.

## Events

- `onClick(MouseEvent<HTMLButtonElement, MouseEvent>)`: activated by pointer, Enter or Space, and not disabled

## Keyboard

- `Enter`: activate
- `Space`: activate

## Pointer and motion

- hover draws fill-hover over the face (danger-wash on a ghost or outline danger row)
- a selected row keeps fill-selected under the pointer
- a disabled row takes no pointer events and no hover

## Accessibility

- The row is a native button with type="button". Its title is the accessible name; meta and value are read with it.
- Icons, tiles and the chevron are aria-hidden. Put the meaning in the title or meta, not in the icon.
- selected sets aria-current="true" (the row is the current place), not aria-selected: a list row is not a choice.
- Disabled sets the native disabled attribute; with asChild it sets aria-disabled on the child.

## Examples

List row button:

```tsx
<div className="grid w-full max-w-[calc(var(--spacing)*320)] gap-4">
  <ListRowButton icon={<Folder />}>Files</ListRowButton>
  <ListRowButton icon={<Package />} meta="12 packages" chevron>
    Dependencies
  </ListRowButton>
  <ListRowButton icon={<FileText />} value="v2.1">
    Changelog
  </ListRowButton>
  <ListRowButton icon={<Settings />} selected chevron>
    Plugins
  </ListRowButton>
</div>
```

List row button danger:

```tsx
<div className="grid w-full max-w-[calc(var(--spacing)*320)] gap-4">
  <ListRowButton danger icon={<Trash2 />}>
    Delete workspace
  </ListRowButton>
  <ListRowButton danger variant="soft" icon={<Trash2 />}>
    Remove members
  </ListRowButton>
</div>
```

## Related

Built from [menu](menu.md).

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
