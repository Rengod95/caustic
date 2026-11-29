# AlignmentPad

> Pick where children sit inside an auto-layout frame on a 3×3 grid; the chosen cell also shows the flow direction.

- Import: `import { AlignmentPad } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add alignment-pad`
- Id: `alignment-pad`, category inspector
- Roles: `property.editor`, `choice.single`, also fits `input.pick`
- Placement: inspector
- Also known as: alignment matrix, align items, justify content, anchor point, origin picker, nine grid

## When to use

- Set orientation to the frame flow so the glyph in the chosen cell runs along the main axis.
- It also reads well as an anchor or origin picker wherever the choice is one of nine positions.
- Often placed with [auto-layout](auto-layout.md), [number-field](number-field.md), [segmented-control](segmented-control.md).

## When not to use

- Use [button-group](button-group.md) instead when aligning selected layers to each other rather than children inside a frame.
- Use [constraints-control](constraints-control.md) instead when pinning a frame to its parent instead of placing its children.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, soft*, outline, ghost. The well: soft = neutral.well with the border.subtle hairline (own; in a tone other than accent, the tone tint); solid = an opaque surface (surface.base, or the tone soft); outline = a 1px tone border, no fill; ghost = no well.
- `radius`: none, xs, sm, md*, lg, xl. Well radius; default lg.
- `orientation`: row*, column. Direction of the selected glyph: row = vertical bars, column = horizontal bars. Free, grid and wrap flows use column.
- `size`: xs, sm, md, lg*.

## Props of `AlignmentPad`

- `cellLabels`: `AlignmentCellLabels`, required. aria-label of each cell (e.g. "Top left"). Required; no built-in default.
- `defaultValue`: `'top-left' | 'top-center' | 'top-right' | 'middle-left' | 'middle-center' | 'middle-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'`, default `middle-left`. Uncontrolled initial position. Example: middle-left (cell 4 of 9).
- `disabled`: `boolean`, default `false`. Disables the pad (a free-position frame has no alignment).
- `label`: `string`, required. aria-label of the group (e.g. "Alignment"). Required; no built-in default.
- `value`: `'top-left' | 'top-center' | 'top-right' | 'middle-left' | 'middle-center' | 'middle-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'`. Controlled position.

## Events

- `onValueChange(AlignmentPosition)`: a cell is chosen by click or arrow key

## Keyboard

- `ArrowRight`: select the cell to the right
- `ArrowLeft`: select the cell to the left
- `ArrowDown`: select the cell below
- `ArrowUp`: select the cell above
- `Tab`: moves focus to the selected cell, then out (roving tabindex)

## Pointer and motion

- click selects a cell
- hovering an off cell paints its dot in the tone graphic (a preview of the selected colour)

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The group is labelled "Alignment"; each cell is labelled "Top left", "Top center", … "Bottom right".
- Cells are about 27 × 24px (the pad is 96px with 6px padding and 2px gaps), which meets the 24px target.

## Related

Used by [auto-layout](auto-layout.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
