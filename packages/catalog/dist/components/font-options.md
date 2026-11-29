# FontOptions

> Tune a font's variable axes, with a live sample set in the current face.

- Import: `import { FontOptions } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add font-options`
- Id: `font-options`, category inspector
- Roles: `property.editor`
- Placement: inspector, overlay
- Also known as: variable font, font axes, weight axis, optical size, typography

## When to use

- Axes come from your font data; list only those the face actually supports. OpenType feature toggles are not part of it: compose Switch yourself.
- Often placed with [text-properties](text-properties.md), [side-panel](side-panel.md), [combobox](combobox.md).

## When not to use

- Use [text-properties](text-properties.md) instead when editing weight, size, spacing and alignment of the text layer.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `radius`: none, xs, sm, md, lg*, xl. Corner radius of the sample stage.

## Props of `FontOptions`

- `axes`: `FontAxis[]`, required. Variable axes of the font. label names the axis for assistive tech ("Weight", "Optical size").
- `cssFamily`: `string`, default `inherit`. font-family of the sample (data), e.g. "Newsreader, serif".
- `defaultValue`: `FontOptionsValue`, default `{"axes":{"wght":600,"opsz":36}}`. Uncontrolled initial value. Defaults to wght 600 and opsz 36.
- `disabled`: `boolean`, default `false`. Disables the controls: the sliders, the axis fields (NumberField disabled: disabled fill and text, not the locked look). Colour, not opacity.
- `sample`: `ReactNode`, default `Quiet glass, 0.5 fl oz`. Sample text.
- `value`: `FontOptionsValue`. Controlled axis values.

## Events

- `onValueChange(FontOptionsValue)`: an axis changes

## Keyboard

- `Tab`: slider, then field, per axis
- `Arrow keys`: on an axis slider: ± one step (Shift: ten)

## Pointer and motion

- dragging an axis slider updates the field and the sample live; typing a value in the field moves the slider

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Each axis slider has an aria-label ("Weight axis") shared with its field.
- The sample is decorative: it repeats text that already exists in the preview; mark it aria-hidden or give it a role="img" label.

## Example

Variable axes and opentype:

```tsx
const axes: FontAxis[] = [
  { tag: 'wght', label: 'Weight', min: 200, max: 800 },
  { tag: 'opsz', label: 'Optical size', min: 6, max: 72 },
];

<FontOptions cssFamily="Newsreader, serif" axes={axes} />
```

## Related

Built from [number-field](number-field.md), [slider](slider.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
