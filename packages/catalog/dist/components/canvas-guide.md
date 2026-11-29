# CanvasGuide

> Alignment aids over the canvas: smart and user guides, distance measurements and snap marks.

- Import: `import { CanvasGuide } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add canvas-guide`
- Id: `canvas-guide`, category canvas
- Roles: `canvas.annotation`
- Placement: canvas
- Also known as: smart guides, snapping, redline, spacing, alignment line, measurement, distance

## When to use

- Draw guides only while they apply (dragging, measuring); user guides stay until removed.
- Often placed with [canvas-ruler](canvas-ruler.md), [canvas-selection](canvas-selection.md).

## When not to use

- Use [canvas-ruler](canvas-ruler.md) instead when people need the scale along the canvas edge rather than a line across it.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `kind`: smart*, user, measure, snap. smart = coral snap guide; user = iris guide placed by the person; measure = distance with a value label; snap = the mark at a snapped corner.
- `orientation`: horizontal*, vertical. Line direction. Ignored for snap.
- `variant`: solid*, soft, outline, ghost. Line colour step: solid = the kind's own colour in tone neutral, or the tone solid; soft = the tone border-strong; outline = the tone border (quieter); ghost = no line (a measurement keeps its caps and label).
- `radius`: none, xs, sm, md, lg, xl, full*. Line box radius; default full (round line ends next to the round handles); none squares them.
- `size`: xs, sm, md*, lg.

## Props of `CanvasGuide`

- `children`: `ReactNode`. Measure only: the value text.
- `rect`: `OverlayRect`. Position and length in px from the canvas host origin: { left, top, width | height }. Applied as CSS custom properties (not inline layout styles).

## Accessibility

- Decorative and aria-hidden; the measured distance is also a number in the inspector.
- Guide hairlines are 1px by design (not a pointer target); dragging a user guide is done from the ruler.

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
