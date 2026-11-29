# StackRow

> One line of a paint or effect stack: a swatch or icon, a name and detail, an optional opacity field, show and remove.

- Import: `import { StackRow } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add stack-row`
- Id: `stack-row`, category inspector
- Roles: `collection.list`, `property.editor`
- Placement: inspector, card
- Also known as: layer row, fill row, effect row, list item, property row

## When to use

- A hidden row stays dimmed but keeps its actions, so it can be shown again.
- Often placed with [property-stack](property-stack.md), [color-well](color-well.md), [number-field](number-field.md).

## When not to use

- Use [property-stack](property-stack.md) instead when building a whole fill or effects section.
- Use [list](list.md) instead when rows sit outside an inspector.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, soft, outline, ghost*. Row emphasis: ghost = no fill until hover (default); soft = the muted row; outline = a 1px border edge; solid = a raised control row with the control edge.
- `radius`: none, xs, sm*, md, lg, xl. Row radius; unset keeps md.
- `shadow`: none*, sm, md, lg. Row elevation; unset is flat.
- `lead`: swatch*, icon. swatch = a ColorWell sm before the label (paints); icon = a 20px icon tile (effects).
- `actions`: hover*, always. hover = actions fade in on row hover or focus (always shown on a coarse pointer); always = actions are always shown (effects stack).
- `size`: xs, sm, md*, lg.

## Props of `StackRow`

- `actionLabel`: `string`. Accessible-name suffix for the actions ("Hide" + suffix), e.g. the row name as text.
- `control`: `ReactNode`. Compact field in the third column: an Input or NumberField with variant outline, field size xs for the xs, sm and md rows, sm for the lg row. The column sets its height one step below the row (24, 24, 28, 32) and centres it.
- `disabled`: `boolean`, default `false`.
- `hidden`: `boolean`, default `false`. The layer is hidden: name, detail and icon take disabled.text, the paint swatch steps back to 64 %, and the visibility action shows eye-off ("Show").
- `hideLabel`: `string`, required. aria-label stem of the visibility action while the layer is visible (e.g. "Hide"); the existing suffix is appended. Required; no built-in default.
- `leading`: `ReactNode`. lead swatch: a ColorWell sm. lead icon: the icon drawn inside the tile.
- `meta`: `ReactNode`. Quiet detail after the title.
- `moveDownDisabled`: `boolean`, default `false`. The row is the last one: the move-down action is disabled.
- `moveDownLabel`: `string`, default ``. aria-label stem of the move-down action. Required whenever onMoveDown is given; no built-in default.
- `moveUpDisabled`: `boolean`, default `false`. The row is the first one: the move-up action is disabled (aria-disabled), not removed, so the actions do not shift.
- `moveUpLabel`: `string`, default ``. aria-label stem of the move-up action. Required whenever onMoveUp is given; no built-in default.
- `readOnly`: `boolean`, default `false`. The row is being written or held elsewhere: every action is inert and aria-busy.
- `removeLabel`: `string`, required. aria-label stem of the remove action (e.g. "Remove"); the suffix is appended. Required; no built-in default.
- `showLabel`: `string`, required. aria-label stem while the layer is hidden (e.g. "Show"). Required; no built-in default.
- `title`: `ReactNode`, required. Row name.

## Events

- `onHiddenChange(boolean)`: the visibility action is pressed
- `onMoveDown()`: 
- `onMoveUp()`: 
- `onRemove()`: the remove action is pressed

## Keyboard

- `Tab`: control, visibility, remove (the actions become visible on focus)
- `Enter`: activate the focused action

## Pointer and motion

- hovering the row reveals its actions
- the visibility action toggles hidden; the row takes the disabled colour immediately
- remove deletes the layer

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The actions are in the tab order even while faded out; they become fully visible on focus (focus-within), so keyboard users never meet an invisible control.
- A hidden layer's name, detail and icon take disabled.text, which measures below 4.5:1 by design. The row and its actions stay operable.

## Related

Built from [icon-button](icon-button.md).
Used by [property-stack](property-stack.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
