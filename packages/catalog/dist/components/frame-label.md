# FrameLabel

> Write a frame name and its dimensions just above the frame on the canvas.

- Import: `import { FrameLabel } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add frame-label`
- Id: `frame-label`, category canvas
- Roles: `canvas.annotation`, also fits `display.status`
- Placement: canvas
- Also known as: frame name, artboard title, dimensions, size label, frame header

## When to use

- Use kind="frame" for the quieter label of a frame referenced in comments or review.
- Often placed with [canvas-selection](canvas-selection.md), [canvas-comment](canvas-comment.md).

## When not to use

- No closer alternative is listed.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `kind`: artboard*, frame. artboard = canvas label with a diamond and mono size; frame = quiet label with a frame icon and sans size.
- `variant`: solid, subtle, soft, outline, ghost*. ghost = text only. solid = tone solid fill with on text; soft = tone soft fill with tone text; outline = 1px tone border edge. The three tag variants add 4px inline padding; the marker and size take the label colour.
- `radius`: none*, xs, sm, md, lg, xl, full. Corner radius of the label box (visible on the tag variants). Unset = none.
- `size`: xs, sm, md*, lg.

## Props of `FrameLabel`

- `dimensions`: `string`. Dimensions text, e.g. "960 × 600" (renders the size slot).
- `name`: `string`, required. Frame name.
- `padding`: `'none' | 'xs' | 'sm' | 'md' | 'lg'`. Padding of the label box (inline / block: xs 4/2, sm 6/3, md 8/4, lg 12/6). Unset keeps its own padding.
- `rect`: `OverlayRect`. Position in px from the canvas host origin. Applied as CSS custom properties.
- `selected`: `boolean`, default `false`. The frame is selected: the label takes canvas.selection, the token of the selection outline (artboard only).

## Accessibility

- The marker and icon are decorative, and the label is aria-hidden because the frame name is also the layer name.

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
