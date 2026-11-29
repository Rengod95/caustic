# CanvasRuler

> The measuring strips along the top and left of the canvas, with the range of the current selection.

- Import: `import { CanvasRuler } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add canvas-ruler`
- Id: `canvas-ruler`, category canvas
- Roles: `canvas.annotation`, also fits `canvas.control`
- Placement: canvas, stage
- Also known as: rulers, measure, tick marks, scale, coordinates

## When to use

- Render three: a horizontal strip, a vertical strip and the corner block where they meet.
- Often placed with [canvas-guide](canvas-guide.md), [canvas-selection](canvas-selection.md).

## When not to use

- Use [canvas-guide](canvas-guide.md) instead when a distance or alignment between objects is shown across the canvas.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `orientation`: horizontal*, vertical, corner. Which strip.
- `radius`: none*, xs, sm, md, lg, xl, full. Corner radius of the strip; none (its own) draws square ends.
- `variant`: soft*, outline, ghost, solid. Band emphasis: soft = tint + end lines (default); outline = lines only; ghost = tint only; solid = 2px lines.
- `size`: xs, sm, md*, lg.

## Props of `CanvasRuler`

- `band`: `{ start: number; size: number; startLabel?: string; endLabel?: string }`. Selection range in px along the strip. startLabel / endLabel are the selection's start and end values in canvas units (the host computes them, e.g. "258" and "438"); each renders a band-label.
- `marks`: `{ at: number; label: string }[]`. Labels and their positions along the strip, in px from its start. Ticks are drawn by the strip itself: a 5px tick every 10px and a 9px tick every 100px.

## Accessibility

- Decorative: the rulers are drawn for sighted pointer users and are aria-hidden. Exact positions and sizes are available in the inspector.

## What to check

- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
