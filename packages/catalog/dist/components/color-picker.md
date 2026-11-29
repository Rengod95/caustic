# ColorPicker

> Pick one paint in a popover: a saturation and brightness plane, hue and alpha, eyedropper, hex fields and page swatches.

- Import: `import { ColorPicker, ColorPickerPopover, ColorPickerPlane, ColorPickerSwatches } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add color-picker`
- Id: `color-picker`, category inspector
- Roles: `input.color`, `overlay.anchored`, also fits `property.editor`
- Placement: overlay, inspector
- Also known as: colour picker, color chooser, eyedropper, swatches, hsv, paint picker, fill picker

## When to use

- Open it from a ColorWell or PaintWell; inside a popover of your own use embedded so the chrome does not stack.
- Use commitMode "release" so one drag on the plane or a slider is one undo step.
- Often placed with [color-well](color-well.md), [paint-well](paint-well.md), [gradient-editor](gradient-editor.md), [popover](popover.md).

## When not to use

- Use [channel-slider](channel-slider.md) instead when a token colour is tuned precisely, channel by channel.
- Use [gradient-editor](gradient-editor.md) instead when the paint is a gradient rather than a flat colour.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `embedded`: false*, true.
- `variant`: solid*, soft, outline, ghost. The picker surface. solid (default for the dialog) = the thick floating material with its elevation; outline = surface.base with a border.default inset hairline; soft = neutral.track; ghost = no surface (the default when embedded).
- `shadow`: none, sm, md, lg*. Elevation: on the solid material it sets the material shadow (glass-shadow), on the other variants the elevation shadow. Default 4 (the dialog); none flattens it.
- `mixed`: true, false*.
- `radius`: none, xs, sm, md*, lg, xl. Corner radius token of the dialog. Default 2xl.
- `size`: xs, sm, md*, lg.

## Props of `ColorPicker`

- `commitMode`: `'live' | 'release'`, default `live`. live (default): each drag step commits at once. release: every numeric field uses the NumberField value model, and each continuous gesture commits once. The plane, hue, and alpha sliders preview while dragging and commit on release. The hex and alpha fields are drafts. A swatch, a paint type, a tab, and the eyedropper commit at once.
- `defaultValue`: `ColorValue`, default `{"h":22,"s":0.72,"v":0.89,"a":1}`. Uncontrolled initial color. Defaults to hue 22, saturation 0.72, brightness 0.89, alpha 1.
- `describedBy`: `| Partial<Record<'hex' | 'alphaField' | 'hsvH' | 'hsvS' | 'hsvV', string>>`. The id of your error or hint text for each field. Sets aria-describedby on the field input.
- `disabled`: `| boolean
    | Partial<
        Record<
          | 'plane'
          | 'hue'
          | 'alpha'
          | 'hex'
          | 'alphaField'
          | 'hsvH'
          | 'hsvS'
          | 'hsvV'
          | 'paintType'
          | 'mode'
          | 'eyedropper'
          | 'swatches',
          boolean
        >
      >`, default `false`. true disables every control; a record disables the named parts (for example paintType while the paint type cannot change).
- `invalid`: `Partial<Record<'hex' | 'alphaField' | 'hsvH' | 'hsvS' | 'hsvV', boolean>>`. Fields your code marks as invalid, for example after it rejects a commit, or a bound value that needs an explicit local edit. Sets aria-invalid="true", data-invalid and the danger edge on that field only. The draft and value stay. This is separate from the rejection the part tracks itself when onFieldCommit returns false.
- `labels`: `ColorPickerLabels`, required. Every text and accessible name of the part and of its parts (the ColorPicker.Plane label and valueText); no English default. The example values: "Color picker", Custom, Tokens, Close, Solid, Linear, Radial, Angular, Diamond, Image, "Saturation and brightness", Eyedropper, Hue, Alpha, Hex, "On this page", "Add swatch", Mixed. The swatch labels already come from swatches[].label.
- `mode`: `'custom' | 'tokens'`, default `custom`. Header tab: custom or tokens. Defaults to custom. The picker draws no body for the Tokens tab, except when embedded.
- `paintType`: `'solid' | 'linear' | 'radial' | 'angular' | 'diamond' | 'image'`. Selected paint type. When omitted, no type is selected. The examples pass "solid".
- `readOnly`: `| Partial<
        Record<
          | 'plane'
          | 'hue'
          | 'alpha'
          | 'hex'
          | 'alphaField'
          | 'hsvH'
          | 'hsvS'
          | 'hsvV'
          | 'paintType'
          | 'mode'
          | 'eyedropper'
          | 'swatches',
          boolean
        >
      >`. Parts being written or held by another window.
- `sections`: `ColorPickerSection[]`. Which blocks render. The dialog shows all but hsv by default; embedded shows plane, hue, alpha, and fields by default. hsv adds three NumberFields H, S and V (0 to 360, 0 to 100, 0 to 100) under the hex row (labels.hsv). The order is fixed.
- `swatches`: `SwatchItem[]`, default `[]`. Colors used on the page, shown in the footer strip.
- `value`: `ColorValue | null`. Controlled color: hue 0–360, saturation and brightness 0–1, alpha 0–1. null is a mixed selection (no thumb, mixed hex and alpha, hatched preview); the first change sets a value for the whole selection.

## Events

- `onClose()`: the close button is pressed or Escape
- `onDraftChange(ColorPickerDraft)`: The text of a numeric field changes. error is empty, syntax, or range. dirty is true while the text differs from the committed value. field names the field. For hex, value is the uppercase digits (a string).
- `onFieldBlur({ field: "hex" | "alphaField" | "hsvH" | "hsvS" | "hsvV"; dirty: boolean; })`: Focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it, so your code keeps the reservation and the selection guard.
- `onFieldCommit(ColorPickerChange)`: Exactly one field commits: a valid Enter or blur, the release of a scrub, an arrow step, or a discrete choice. Raised before onValueChange. The handler may return false to reject. The part then keeps the draft, marks that field invalid until the next edit, Escape, or a new value prop, shows the value prop again for a discrete control, and does not raise onValueChange.
- `onFieldFocus({ field: "hex" | "alphaField" | "hsvH" | "hsvS" | "hsvV"; })`: Focus enters a field, or a scrub or drag starts on its label (NumberField onScrubStart). Your code takes the reservation for that field here. Not raised while the field is reserved or disabled.
- `onModeChange(PickerMode)`: a header tab is chosen
- `onPaintTypeChange(PaintType)`: a paint type is chosen
- `onPreviewChange(ColorValue | null)`: Only with commitMode "release": a drag is in progress, and the value previews without a commit. The payload is null when the drag ends or Escape cancels it. onValueChange follows once on release. Applies to plane, hue, and alpha drags and the eyedropper pick.
- `onValueChange(ColorValue)`: the plane, a slider, the hex field, the alpha field, a swatch or the eyedropper changes the color

On `ColorPickerPopover`:
- `onOpenChange(boolean)`: 

On `ColorPickerPlane`:
- `onValueCommit(PlaneValue)`: 

## Parts

- `ColorPickerPopover`. ColorPicker anchored to an element: opens on press, closes on Escape or outside press. Props: `align`, `anchor`, `commitMode`, `defaultOpen`, `defaultValue`, `describedBy`, `disabled`, `embedded`, `invalid`, `labels`, `mixed`, `mode`, ....
- `ColorPickerPlane`. ColorPicker.Plane: saturation (horizontal) and brightness (vertical) of one hue; drag the thumb or use the arrow keys. ColorPicker renders it for the plane section; it also works on its own. Props: `defaultValue`, `disabled`, `hue`, `label`, `onValueChange`, `onValueCommit`, `pickedColor`, `radius`, `size`, `value`, `valueText`, `variant`.
- `ColorPickerSwatches`. ColorPicker.Swatches: a radio group of equal palette swatches; the checked one is marked by a 2px ink outline set 2px off the swatch (no ring), token swatches carry a token dot. ColorPicker renders it in the swatches section; it also works on its own. Props: `columns`, `defaultValue`, `items`, `onValueChange`, `radius`, `size`, `value`, `variant`.

## Keyboard

- `Escape`: close
- `Tab`: tabs, close, paint types, plane thumb, eyedropper, hue, alpha, format, hex, alpha field, add, swatches (roving tabindex: the picked swatch, then out)
- `Arrow keys`: on the types row: previous / next type; on the plane thumb: Right / Left saturation ±1 %, Up / Down brightness ±1 % (Shift: 10 %), Home / End saturation 0 / 100 %; on the swatches: previous / next swatch, picking it; on the sliders: see Slider

## Pointer and motion

- the plane, hue and alpha move the color live; hex and alpha fields update with them unless focused
- typing a hex of 6 digits recolors the plane and sliders; typing an alpha percentage moves the alpha slider
- pressing a swatch loads its color (a token swatch loads its resolved color)
- the eyedropper samples a color from the screen (browser EyeDropper API); it is disabled where the API is missing

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The popover has aria-label "Color picker" and moves focus to the first control when it opens; Escape returns it to the ColorWell.
- Paint types are a radio group (arrow keys); each button is labelled by its name because the glyph is decorative.
- The plane and sliders have their own slider semantics; the hex and alpha fields repeat the value as text.
- The plane thumb is role="slider" with aria-label "Saturation and brightness" and aria-valuetext like "Saturation 95 %, brightness 89 %".
- Every swatch needs an aria-label with the colour or token name; the token dot is not announced, so token labels should say it ("accent token"). Swatches are about 22px at 9 columns, just under 24px; the 6px gaps keep them apart. The check is decorative; aria-checked carries the state.

## Examples

Picker popover:

```tsx
const orange = { ...(hexToHsv('E2763F') ?? { h: 22, s: 0.72, v: 0.89 }), a: 1 };

const labels: ColorPickerLabels = {
  dialog: 'Color picker',
  tabsGroup: 'Color source',
  tabs: { custom: 'Custom', tokens: 'Tokens' },
  close: 'Close',
  typesGroup: 'Paint type',
  types: {
    solid: 'Solid',
    linear: 'Linear',
    radial: 'Radial',
    angular: 'Angular',
    diamond: 'Diamond',
    image: 'Image',
  },
  plane: 'Saturation and brightness',
  planeValueText: (saturation, brightness) =>
    `Saturation ${saturation} %, brightness ${brightness} %`,
  eyedropper: 'Eyedropper',
  hue: 'Hue',
  alpha: 'Alpha',
  format: 'Color format',
  hex: 'Hex',
  alphaField: 'Alpha',
  swatchesTitle: 'On this page',
  addSwatch: 'Add swatch',
  mixed: 'Mixed',
};

<div className="canvas-grid grid place-items-center rounded-md px-14 py-20 [background-size:var(--cs-space-16)_var(--cs-space-16)]">
  <ColorPicker
    defaultValue={orange}
    paintType="solid"
    swatches={specimenSwatches}
    labels={labels}
  />
</div>
```

Color plane part:

```tsx
const labels: ColorPickerLabels = {
  dialog: 'Color picker',
  tabsGroup: 'Color source',
  tabs: { custom: 'Custom', tokens: 'Tokens' },
  close: 'Close',
  typesGroup: 'Paint type',
  types: {
    solid: 'Solid',
    linear: 'Linear',
    radial: 'Radial',
    angular: 'Angular',
    diamond: 'Diamond',
    image: 'Image',
  },
  plane: 'Saturation and brightness',
  planeValueText: (saturation, brightness) =>
    `Saturation ${saturation} %, brightness ${brightness} %`,
  eyedropper: 'Eyedropper',
  hue: 'Hue',
  alpha: 'Alpha',
  format: 'Color format',
  hex: 'Hex',
  alphaField: 'Alpha',
  swatchesTitle: 'On this page',
  addSwatch: 'Add swatch',
  mixed: 'Mixed',
};

<div className="w-248">
  <ColorPicker.Plane
    label={labels.plane}
    valueText={labels.planeValueText}
    hue={22}
    pickedColor="#E2763F"
    defaultValue={{ s: 0.72, v: 0.89 }}
  />
</div>
```

More examples: Swatch strip part. Read them with `npx @caustic-ui/cli show color-picker --depth full`.

## Related

Built from [icon-button](icon-button.md), [input](input.md), [number-field](number-field.md), [segmented-control](segmented-control.md), [slider](slider.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
