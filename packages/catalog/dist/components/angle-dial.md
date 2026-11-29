# AngleDial

> Set a direction or rotation by dragging a needle around a small dial, next to an angle field.

- Import: `import { AngleDial } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add angle-dial`
- Id: `angle-dial`, category inspector
- Roles: `input.number`, `property.editor`
- Placement: inspector, inline
- Also known as: rotation knob, angle picker, direction, knob, gradient angle, degrees

## When to use

- It shows no number; put a NumberField with a ° unit beside it for the exact value.
- 0° points up and angles grow clockwise, as in CSS gradients rather than math atan2.
- Often placed with [number-field](number-field.md), [gradient-editor](gradient-editor.md), [icon-button](icon-button.md).

## When not to use

- Use [number-field](number-field.md) instead when an exact typed angle is all that is needed.
- Use [slider](slider.md) instead when the value is a bounded linear range rather than a direction.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, soft*, outline, ghost. The face: soft = neutral.well with the 1px border.default ring (with a tone, the tint of that tone); solid = an opaque surface (surface.base, or the tone soft); outline = a 1px tone border, no fill; ghost = no face, the needle alone.
- `radius`: none, xs, sm, md, lg, xl, full*. Face radius; default full (the circle).
- `size`: xs, sm, md*, lg.

## Props of `AngleDial`

- `defaultValue`: `number`, default `0`. Uncontrolled initial angle.
- `disabled`: `boolean`, default `false`. Disables the dial.
- `label`: `string`, required. aria-label of the slider (e.g. "Angle"). Required; no built-in default.
- `step`: `number`, default `1`. Arrow step in degrees; Shift and PageUp / PageDown use 15 steps.
- `value`: `number`. Controlled angle in degrees, 0–359.
- `valueText`: `((degrees: number) => string)`. aria-valuetext (e.g. d => d + " degrees"). Without it the dial has no aria-valuetext.

## Events

- `onValueChange(number)`: a drag or key changes the angle; the payload is an integer in 0–359
- `onValueCommit(number)`: the pointer is released or a key step ends

## Keyboard

- `ArrowRight`: +step
- `ArrowUp`: +step
- `ArrowLeft`: −step
- `ArrowDown`: −step
- `Shift+Arrow`: ±15°
- `PageUp`: +15°
- `PageDown`: −15°
- `Home`: 0°
- `End`: 359°

## Pointer and motion

- pressing on the dial points the needle at the pointer; dragging keeps following it (the angle wraps through 360°)
- the angle is measured clockwise from straight up

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- role="slider" with aria-valuemin 0, aria-valuemax 359 and aria-label "Angle"; aria-valuetext like "90 degrees".
- The needle and hub are aria-hidden.

## Related

Used by [gradient-editor](gradient-editor.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
