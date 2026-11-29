# ButtonGroup

> Keep a row of related plain actions together on a small inset track, like the align bar of an inspector.

- Import: `import { ButtonGroup, ButtonGroupSeparator } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add button-group`
- Id: `button-group`, category primitive
- Roles: `action.group`, also fits `property.editor`, `canvas.control`
- Placement: inspector, toolbar, card, overlay
- Also known as: align bar, alignment buttons, attached buttons, button bar, action group, distribute

## When to use

- Nothing stays pressed: each item fires its own action.
- Only direct Button and IconButton children take the group size; a wrapped item keeps its own.
- Often placed with [icon-button](icon-button.md), [button](button.md), [section-header](section-header.md), [tooltip](tooltip.md).

## When not to use

- Use [toggle-group](toggle-group.md) instead when items stay pressed to show a state.
- Use [segmented-control](segmented-control.md) instead when the row picks one mode among several.
- Use [floating-bar](floating-bar.md) instead when it is a full toolbar of tools with shortcuts over the canvas.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, soft*, outline, ghost. The track: soft = neutral.track; solid = an opaque surface (surface.base); outline = a 1px border and no fill; ghost = no track. The items keep their own variant (ghost by default for IconButton).
- `radius`: none, xs, sm, md*, lg, xl. Track radius; default lg (the items keep md, concentric with the 2px padding).
- `size`: xs, sm, md*, lg.

## Props of `ButtonGroup`

- `aria-label`: `string`. Names the group ("Align", "Edit").
- `children`: `ReactNode`, required. IconButton and Button elements, with ButtonGroupSeparator between runs.

## Events

- `onClick(MouseEvent<HTMLDivElement, MouseEvent>)`: an item is pressed (the click bubbles from the item to the group; put the action in the item handler)

## Parts

- `ButtonGroupSeparator` (inside `ButtonGroup`). Vertical hairline between two runs of actions (left, center, right | top, middle, bottom).

## Keyboard

- `Tab`: each item is a tab stop
- `Enter`: activate the focused item
- `Space`: activate the focused item

## Pointer and motion

- hover lifts a ghost item: control.raised with the control edge (the segmented thumb look)
- pressing an item runs its action once; the group keeps no selected state

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The group needs an aria-label ("Align"); every IconButton item needs its own label.
- Alignment icons are align-start-vertical / align-center-vertical / align-end-vertical (left, horizontal centers, right) and align-start-horizontal / align-center-horizontal / align-end-horizontal (top, vertical centers, bottom), 16px.

## Example

Align bar:

```tsx
const AlignSample = (props: Partial<ButtonGroupProps>) => (
  <ButtonGroup aria-label="Align" {...props}>
    <IconButton label="Align left">
      <AlignStartVertical />
    </IconButton>
    <IconButton label="Align horizontal centers">
      <AlignCenterVertical />
    </IconButton>
    <IconButton label="Align right">
      <AlignEndVertical />
    </IconButton>
    <ButtonGroupSeparator />
    <IconButton label="Align top">
      <AlignStartHorizontal />
    </IconButton>
    <IconButton label="Align vertical centers">
      <AlignCenterHorizontal />
    </IconButton>
    <IconButton label="Align bottom">
      <AlignEndHorizontal />
    </IconButton>
  </ButtonGroup>
);

<div className="grid justify-items-start gap-12">
  <AlignSample />
  <ButtonGroup aria-label="Edit" size="sm">
    <Button variant="ghost" iconStart={<Scissors />}>
      Cut
    </Button>
    <Button variant="ghost" iconStart={<Copy />}>
      Copy
    </Button>
    <ButtonGroupSeparator />
    <IconButton label="Delete">
      <Trash2 />
    </IconButton>
  </ButtonGroup>
</div>
```

## Related

Built from [button](button.md), [icon-button](icon-button.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `ButtonGroupSeparator` in `ButtonGroup`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
