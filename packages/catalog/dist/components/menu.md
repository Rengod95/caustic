# Menu

> A floating list of actions and choices opened from a button, with icons, shortcuts and groups.

- Import: `import { Menu, MenuItem, MenuHeading, MenuGroup, MenuSeparator } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add menu`
- Id: `menu`, category overlay
- Roles: `overlay.anchored`, `action.secondary`, also fits `input.pick`, `choice.single`
- Placement: overlay, toolbar, titlebar, card
- Also known as: dropdown, context menu, action menu, overflow menu, kebab, more menu

## When to use

- Destructive items sit last, below a separator, and name the outcome (Delete theme).
- Often placed with [icon-button](icon-button.md), [button](button.md), [kbd](kbd.md), [picker-trigger](picker-trigger.md).

## When not to use

- Use [select](select.md) instead when the choice is a form value rather than a command.
- Use [combobox](combobox.md) instead when the list is long enough that people need to search it.
- Use [popover](popover.md) instead when the floating panel holds controls rather than a list.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid*, subtle, soft, outline, ghost. Surface emphasis. solid (default) = raised fill with the shadow; subtle = the soft wash with a 1px inside edge in the tone (neutral: border); soft = the tone wash; outline = raised fill with a 1px rim; ghost = raised fill with no shadow (a floating surface is never see-through).
- `radius`: none, xs, sm, md*, lg, xl. Corner radius of the surface. Default md (14). Items keep md.
- `shadow`: none, sm, md*, lg. Elevation of the surface. Default md; none = flat. A ghost menu defaults to none.
- `size`: xs*, sm, md, lg.

## Props of `Menu`

- `align`: `'start' | 'center' | 'end'`, default `start`. Alignment against the trigger.
- `defaultOpen`: `boolean`. Uncontrolled initial state.
- `inline`: `boolean`, default `false`. Render the surface in place, open, without portal, positioning or dismissal on outside press. For documentation pages.
- `open`: `boolean`. Controlled open state.
- `side`: `'top' | 'bottom'`, default `bottom`. Side of the trigger. Flips when there is no room.
- `trigger`: `ReactNode`. Element that opens the menu (rendered with asChild). A field-looking trigger is a PickerTrigger.

## Events

- `onOpenChange(boolean)`: Escape, selecting an item or an outside press closes it; the trigger opens it

On `MenuItem`:
- `onSelect(Event)`: an item is activated by pointer, Enter or Space (MenuItem prop)

## Parts

- `MenuItem` (inside `MenuGroup`). One action or choice. Compose inside Menu. Props: `danger`, `disabled`, `end`, `icon`, `onSelect`, `selected`.
- `MenuHeading` (inside `MenuGroup`). Group heading label (non-interactive). Use inside MenuGroup so the group is labelled by it.
- `MenuGroup` (inside `Menu`). Groups related items under one heading.
- `MenuSeparator` (inside `Menu`). Thin line between groups of items.

## Keyboard

- `ArrowDown`: highlight the next item (wraps)
- `ArrowUp`: highlight the previous item (wraps)
- `Home`: highlight the first item
- `End`: highlight the last item
- `a–z`: typeahead: highlight the next item whose label starts with the typed text
- `Enter`: activate the highlighted item
- `Space`: activate the highlighted item
- `Escape`: close and return focus to the trigger
- `Tab`: closes the menu

## Pointer and motion

- hovering an item highlights it and moves focus to it
- pressing an item activates it and closes the menu
- pressing outside closes it

## Accessibility

- The trigger has aria-haspopup="menu" and aria-expanded; the surface is role="menu" labelled by the trigger.
- Choices that persist use role="menuitemradio" / "menuitemcheckbox" with aria-checked; plain actions are role="menuitem". The selected fill follows aria-checked, not the icon.
- Headings are labels of a group (aria-labelledby on the group), not items.
- Leading icons are aria-hidden; the destructive meaning is carried by the label text as well as the colour (danger-text on surface-raised passes 4.5:1).

## Example

Select and menu:

```tsx
<>
  <PickerTrigger
    open
    aria-haspopup="menu"
    trailing={<PickerTriggerChevron />}
    leading={
      <Badge token size="sm" swatch="var(--cs-color-category-blue)">
        lagoon
      </Badge>
    }
  >
    Theme
  </PickerTrigger>
  <Menu aria-label="Themes" inline defaultOpen>
    <MenuGroup>
      <MenuHeading>Themes</MenuHeading>
      <MenuItem selected icon={<Check />} end="default">
        Lagoon
      </MenuItem>
      <MenuItem icon={<Moon />}>Lagoon Dark</MenuItem>
      <MenuItem
        data-highlighted=""
        icon={<Palette />}
        end={
          <>
            <Kbd>⌘</Kbd>
            <Kbd>3</Kbd>
          </>
        }
      >
        Orbit Brand
      </MenuItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuItem icon={<WandSparkles />}>Generate from prompt…</MenuItem>
    <MenuItem danger icon={<Trash2 />}>
      Delete theme
    </MenuItem>
  </Menu>
</>
```

## Related

Used by [combobox](combobox.md), [list-row-button](list-row-button.md), [nav-list](nav-list.md), [position-size](position-size.md), [select](select.md).

## What to check

- Place each part inside its parent: `MenuItem` in `MenuGroup`, `MenuHeading` in `MenuGroup`, `MenuGroup` in `Menu`, `MenuSeparator` in `Menu`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
