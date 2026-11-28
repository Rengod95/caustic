# ConstraintsControl

> Pin a frame to its parent with a box of pins and two matching selects, plus a note on what resizing will do.

- Import: `import { ConstraintsControl } from '@caustic/react';`
- Copy the source instead: `npx @caustic/cli add constraints-control`
- Id: `constraints-control`, category inspector
- Roles: `property.editor`, also fits `choice.single`
- Placement: inspector
- Also known as: pinning, anchors, resizing, responsive, layout constraints

## When to use

- Write the note in plain words for the current value; it is what makes the choice understandable.
- Often placed with [position-size](position-size.md), [auto-layout](auto-layout.md), [button-group](button-group.md).

## When not to use

- Use [alignment-pad](alignment-pad.md) instead when placing children inside an auto-layout frame instead.
- Use [position-size](position-size.md) instead when editing the frame position and size themselves.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: soft*, outline, solid, ghost. The box emphasis. soft (default) = the sunken neutral.well with the border.subtle hairline; outline = surface.base with a border.default hairline; solid = surface.raised, no edge; ghost = no fill or edge. Disabled is disabled.fill in every variant.
- `radius`: none, xs, sm, md*, lg, xl. Box corner radius token. Default lg.
- `size`: xs, sm, md*, lg.

## Props of `ConstraintsControl`

- `defaultValue`: `Constraints`, default `{"horizontal":"scale","vertical":"scale"}`. Uncontrolled initial constraints. The default is Scale on both axes (no pin on), so the plain render shows every pin off.
- `disabled`: `boolean | ConstraintsAxisFlags`, default `false`. true disables pins and selects (a frame with no parent); a record disables one axis (its pins and its select).
- `labels`: `ConstraintsControlLabels`, required. Every text and accessible name; no English default. group is the aria-label of the group, pins the six pin names, horizontal and vertical the aria-labels of the two selects, the options the select texts (Left, Right, Left & right, Center, Scale and Top, Bottom, Top & bottom, Center, Scale), mixed the mixed select text.
- `mixed`: `ConstraintsAxisFlags`. Fields whose selection values differ; each shows labels.mixed in place of a value (text fields as placeholder, toggles with aria-pressed "mixed", selects as the select value) and never a substituted first value. A mixed axis shows its pins with aria-pressed "mixed" and its select with the mixed label; value may also hold null for that axis.
- `note`: `ReactNode`. Footnote under the selects.
- `readOnly`: `ConstraintsAxisFlags`. Axes being written or held by another window.
- `value`: `Constraints`. Controlled constraints.

## Events

- `onValueChange(Constraints)`: a pin is toggled or a select picks a constraint

## Keyboard

- `Tab`: pins then selects in reading order
- `Enter`: toggle the focused pin
- `Space`: toggle the focused pin
- `ArrowDown / ArrowUp`: move between the options of an open select list
- `Escape`: close an open select list

## Pointer and motion

- pressing a pin toggles it
- left + right on means Left & right; top + bottom on means Top & bottom; a center pin turns off the two edge pins of its axis and vice versa
- choosing a constraint in a select updates the pins

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The group has aria-label "Constraints"; pins are labelled Top, Bottom, Left, Right, Center X, Center Y.
- The pins are 2 to 4px wide: extend each hit area to 24px with a transparent pseudo-element so the pointer target stays usable (pins are 8px apart, so the extended areas must not overlap the neighbours).
- The selects repeat the same information as text so the picture is never the only cue.

## Example

Alignment and constraints:

```tsx
const labels: ConstraintsControlLabels = {
  group: 'Constraints',
  pins: { top: 'Top', bottom: 'Bottom', left: 'Left', right: 'Right', centerX: 'Center X', centerY: 'Center Y' },
  horizontal: 'Horizontal constraint',
  vertical: 'Vertical constraint',
  horizontalOptions: { left: 'Left', right: 'Right', 'left-right': 'Left & right', center: 'Center', scale: 'Scale' },
  verticalOptions: { top: 'Top', bottom: 'Bottom', 'top-bottom': 'Top & bottom', center: 'Center', scale: 'Scale' },
  mixed: 'Mixed',
};

<>
  <div className="flex items-center justify-between gap-8">
    <ButtonGroup aria-label="Align">
      <IconButton label="Align left"><AlignStartVertical /></IconButton>
      <IconButton label="Align horizontal centers"><AlignCenterVertical /></IconButton>
      <IconButton label="Align right"><AlignEndVertical /></IconButton>
      <ButtonGroupSeparator />
      <IconButton label="Align top"><AlignStartHorizontal /></IconButton>
      <IconButton label="Align vertical centers"><AlignCenterHorizontal /></IconButton>
      <IconButton label="Align bottom"><AlignEndHorizontal /></IconButton>
    </ButtonGroup>
    <Badge>3 frames</Badge>
  </div>
  <div className="flex flex-wrap items-center gap-8">
    <Button variant="outline" size="xs" iconStart={<AlignHorizontalDistributeCenter />}>Distribute H</Button>
    <Button variant="outline" size="xs" iconStart={<AlignVerticalDistributeCenter />}>Distribute V</Button>
    <Button variant="ghost" size="xs" iconStart={<Scan />}>Fit to selection</Button>
  </div>
  {/* The constraints are their own section: a divider and room above it (owner 2026-10-27). */}
  <div className="mt-6 border-t border-border pt-20">
    <ConstraintsControl
      labels={labels}
      defaultValue={{ horizontal: 'left-right', vertical: 'center' }}
      note="Resizing the parent stretches width and keeps the frame centered vertically."
    />
  </div>
</>
```

## Related

Built from [picker-trigger](picker-trigger.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
