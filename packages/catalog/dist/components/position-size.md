# PositionSize

> The geometry block of an inspector: X and Y, width and height with Fixed, Hug or Fill, ratio lock, rotation and flips.

- Import: `import { PositionSize } from '@caustic/react';`
- Copy the source instead: `npx @caustic/cli add position-size`
- Id: `position-size`, category inspector
- Roles: `property.editor`, `property.panel`
- Placement: inspector
- Also known as: transform, dimensions, coordinates, frame size, rotation, resize, hug contents, fill container

## When to use

- A Hug or Fill dimension shows a number that layout computes. It is read-only unless you set derivedReadOnly to false.
- The section heading and its alignment buttons belong to the surrounding InspectorSection.
- Often placed with [side-panel](side-panel.md), [constraints-control](constraints-control.md), [auto-layout](auto-layout.md), [corner-radius](corner-radius.md).

## When not to use

- Use [number-field](number-field.md) instead when only one or two geometry values are needed outside an inspector.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Props of `PositionSize`

- `children`: `ReactNode`. Extra rows from the host app, appended after the last row (flips and constraints) and spaced by the same gap. Examples: size limits, a constraints popover, a details popover trigger, a transform matrix. They sit outside every field contract and render nothing by default.
- `commitMode`: `'live' | 'release'`, default `live`. live (default): every step and scrub commits at once, and a typed value is clamped to its range on Enter or blur. release: every numeric field uses NumberField release mode, and each continuous gesture commits once.
- `defaultValue`: `Geometry`, default `{"x":null,"y":null,"width":null,"height":null,"rotation":null}`. Uncontrolled initial geometry.
- `derivedReadOnly`: `boolean`, default `true`. Hug and fill make the number read-only (default). false keeps it editable; typing then raises onFieldCommit, and the host app switches the mode to fixed.
- `describedBy`: `Partial<Record<PositionSizeField, string>>`. The id of the error or hint text the host app sets for each field. Sets aria-describedby on the field input.
- `disabled`: `boolean | PositionSizeFieldFlags`, default `false`. true disables every control (a locked or mixed-type selection); a record disables the named fields only.
- `flipX`: `boolean | null`, default `false`. Horizontal flip is on.
- `flipY`: `boolean | null`, default `false`. Vertical flip is on.
- `heightMode`: `'fixed' | 'hug' | 'fill'`, default `fixed`. Vertical sizing.
- `invalid`: `PositionSizeFieldFlags`. Fields the host app marks invalid, for example after a rejected commit or for a bound value that needs an explicit local edit. Sets aria-invalid="true", data-invalid and the danger edge on that field only. Its draft and value stay. Separate from a rejection the component tracks itself when onFieldCommit returns false.
- `labels`: `PositionSizeLabels`, required. Every text and accessible name. Required, with no built-in English text. x, y, width, height and rotation are the aria-labels. xShort, yShort, widthShort and heightShort are the scrub letters ("X", "Y", "W", "H"). flipXShort and flipYShort are the chip text ("H", "V"). mode is the pill text. widthSizing and heightSizing give the aria-label of a pill (for example "Width sizing: Fill"). mixed is the mixed placeholder.
- `limits`: `Partial<Record<PositionSizeDraftField, PositionSizeLimit>>`. Min, max and step for each field, keyed by x, y, width, height or rotation. The component sets no limits by default. A typed value outside the range reports a range error in release mode and is clamped in live mode.
- `lockRatio`: `boolean | null`, default `false`. Aspect-ratio lock. While on, editing W changes H by the same ratio and vice versa.
- `mixed`: `PositionSizeFieldFlags`. Fields whose selection values differ; each shows labels.mixed in place of a value (text fields as placeholder, toggles with aria-pressed "mixed", selects as the select value) and never shows the first value instead. A null in value is the same as mixed for that number.
- `modeControl`: `'pill' | 'select'`, default `pill`. pill (default) shows the pill only for hug and fill. Pressing it opens the sizing menu and raises onModeOpen. select renders a Select trigger (role combobox, aria-label labels.widthSizing(mode) or labels.heightSizing(mode)) under the W and H field, always rendered, listing sizingModes. Choosing an option raises onModeChange and onFieldCommit. A mixed mode shows labels.mixed.
- `readOnly`: `PositionSizeFieldFlags`. Fields being written or held by another window.
- `sizingModes`: `Partial<Record<SizeAxis, SizingMode[]>>`. The sizing modes the menu or select offers for each axis. The host app filters Hug and Fill per selection. The current mode is always listed. Default: all three. With a single mode the control is not interactive.
- `value`: `Geometry`. Controlled geometry. null shows Mixed in that field (multi-selection with differing values).
- `widthMode`: `'fixed' | 'hug' | 'fill'`, default `fixed`. Horizontal sizing. hug and fill show the pill and, while derivedReadOnly is true, make the field read-only (the number is then the computed size).

## Events

- `onConstraintsClick()`: the constraints button is pressed
- `onDraftChange(PositionSizeDraft)`: a numeric field text changes. The payload follows NumberField: error is empty, syntax or range, and dirty is true while the text differs from the committed value. field names the field.
- `onFieldBlur({ field: PositionSizeField; dirty: boolean; })`: Focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it, so the host app keeps the reservation and the selection guard.
- `onFieldCommit(PositionSizeChange)`: Exactly one field commits (valid Enter or blur, release of a scrub, an arrow step, a discrete choice). Raised before onValueChange. The handler may return false to reject: the component keeps the draft, marks that field invalid until the next edit, Escape or a new value prop, shows the value prop again for a discrete control, and does not raise onValueChange.
- `onFieldFocus({ field: PositionSizeField; })`: Focus enters a field, or a scrub or drag starts on its label (NumberField onScrubStart). The host app takes the field reservation here. Not raised while the field is reserved or disabled.
- `onFlipChange({ axis: "x" | "y"; on: boolean; })`: a flip chip is toggled
- `onLockChange(boolean)`: the lock is toggled
- `onModeChange({ axis: SizeAxis; mode: SizingMode; })`: a sizing mode is chosen from the menu or the select
- `onModeOpen(SizeAxis)`: a sizing-mode pill is pressed; the sizing menu opens
- `onPreviewChange(Geometry | null)`: commitMode release only: a scrub or drag gesture is in progress, with the value being previewed (not a commit); null when it ends or Escape cancels it. onValueChange follows once on release. With lockRatio the paired size field changes in the same payload.
- `onValueChange(Geometry)`: a field is stepped, scrubbed or committed; with lockRatio the paired size field changes in the same payload

## Keyboard

- `Tab`: moves through X, Y, rotation, W, mode, H, mode, lock, flips, constraints in reading order
- `ArrowUp / ArrowDown`: step the focused field (Shift ×10), as NumberField

## Pointer and motion

- drag a scrub label (X, Y, W, H, rotation) horizontally to change the value, one step per 2px
- pressing a mode pill opens the sizing menu below the field: Fixed width, Hug contents, Fill container (the current one is selected and Fixed shows its number), then Add min width…
- with the lock on, changing W or H keeps the width : height ratio

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Each NumberField has its own aria-label (X, Y, Width, Height, Rotation); the scrub labels are aria-hidden.
- The mode pill is a button named "Width sizing: Fill" / "Height sizing: Hug".
- Flip chips need aria-labels ("Flip horizontal", "Flip vertical"): the visible "H" and "V" are abbreviations.

## Example

Position and size:

```tsx
const value = { x: 360, y: 96, width: 640, height: 420, rotation: 0 };

const labels: PositionSizeLabels = {
  x: 'X',
  y: 'Y',
  width: 'Width',
  height: 'Height',
  rotation: 'Rotation',
  xShort: 'X',
  yShort: 'Y',
  widthShort: 'W',
  heightShort: 'H',
  lockRatio: 'Lock aspect ratio',
  flipX: 'Flip horizontal',
  flipY: 'Flip vertical',
  flipXShort: 'H',
  flipYShort: 'V',
  constraints: 'Constraints',
  mode: { fixed: 'Fixed', hug: 'Hug', fill: 'Fill' },
  widthSizing: mode => `Width sizing: ${mode === 'fill' ? 'Fill' : mode === 'hug' ? 'Hug' : 'Fixed'}`,
  heightSizing: mode => `Height sizing: ${mode === 'fill' ? 'Fill' : mode === 'hug' ? 'Hug' : 'Fixed'}`,
  mixed: 'Mixed',
};

<div role="region" aria-label="Inspector" className="w-full overflow-clip rounded-md bg-surface text-text shadow-md">
  <section className="grid content-start gap-8 border-b border-border-subtle p-12">
    <div className="flex items-center justify-between text-caption font-medium text-text-tertiary uppercase">
      <span>Frame</span>
      <ButtonGroup size="sm" aria-label="Align">
        <IconButton label="Align left"><AlignStartVertical /></IconButton>
        <IconButton label="Align center"><AlignCenterVertical /></IconButton>
        <IconButton label="Align right"><AlignEndVertical /></IconButton>
      </ButtonGroup>
    </div>
    <PositionSize defaultValue={value} labels={labels} widthMode="fill" heightMode="hug" lockRatio />
  </section>
  <section className="grid content-start gap-8 p-12">
    <Menu inline aria-label="Width sizing" className="min-w-0 glass-shadow-md">
      <MenuItem icon={<MoveHorizontal />} end={<span className="tabular-nums">640</span>}>Fixed width</MenuItem>
      <MenuItem icon={<Minimize2 />}>Hug contents</MenuItem>
      <MenuItem selected icon={<Check />}>Fill container</MenuItem>
      <MenuSeparator />
      <MenuItem icon={<Plus />}>Add min width…</MenuItem>
    </Menu>
  </section>
</div>
```

## Related

Built from [chip](chip.md), [icon-button](icon-button.md), [menu](menu.md), [number-field](number-field.md), [select](select.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
