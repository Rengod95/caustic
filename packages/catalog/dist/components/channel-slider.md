# ChannelSlider

> Edit a colour channel by channel in OKLCH, HSL or hex, each track painting the real range of its channel.

- Import: `import { ChannelSlider } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add channel-slider`
- Id: `channel-slider`, category inspector
- Roles: `input.color`, `property.editor`
- Placement: inspector, end, form
- Also known as: color sliders, oklch, lch, hsl, color channels, lightness, chroma, hue, token color

## When to use

- The value is always OKLCH; HSL and hex edits clamp into sRGB, so out-of-gamut colours move when edited there.
- Often placed with [color-well](color-well.md), [input](input.md), [alias-chain](alias-chain.md).

## When not to use

- Use [color-picker](color-picker.md) instead when picking a paint visually on a plane with page swatches.
- Use [input](input.md) instead when only the hex digits need editing (prefix "#").
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid*, soft, outline, ghost. Variant of the space switch (SegmentedControl variant): solid (default, the raised segment), soft, outline or ghost.
- `size`: xs, sm, md*, lg.

## Props of `ChannelSlider`

- `defaultSpace`: `'oklch' | 'hsl' | 'hex'`, default `oklch`. Uncontrolled initial color space.
- `defaultValue`: `OklchValue`, default `{"l":0.66,"c":0.17,"h":42}`. Uncontrolled initial color.
- `disabled`: `boolean`, default `false`. Disables all rows.
- `note`: `ReactNode`. Footnote under the rows.
- `space`: `'oklch' | 'hsl' | 'hex'`. Controlled color space of the rows.
- `spaceLabel`: `string`, default `Color space`. Accessible name of the space switch.
- `spaces`: `ChannelSpace[]`, default `["oklch","hsl","hex"]`. The spaces the switch offers, in order; a single space hides the switch.
- `value`: `OklchValue`. Controlled color: l 0–1, c 0–0.37, h 0–360.

## Events

- `onSpaceChange(ChannelSpace)`: a space is chosen in the switch
- `onValueChange(OklchValue)`: any channel changes by slider or field, or a hex is committed; HSL and hex edits are converted to OKLCH

## Keyboard

- `ArrowRight`: channel +step on the focused slider
- `Home`: channel min
- `End`: channel max

## Pointer and motion

- moving a slider recolors the swatch, the readout and the other two tracks
- choosing a space in the switch swaps the rows; the colour stays

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Rows are labelled Lightness, Chroma and Hue (the visible L, C, H are abbreviations).
- The readout is a polite live region so value changes are announced once per commit.
- Track gradients leave sRGB at high chroma; the browser maps the out-of-gamut part, which is why a numeric field is always present.

## Examples

Oklch:

```tsx
<ChannelSlider
  className="gap-14"
  defaultValue={{ l: 0.66, c: 0.17, h: 42 }}
  note={
    <span className="block leading-17">
      Each track paints the real color range of its channel, with the other two channels held
      fixed. Ranges outside sRGB are mapped by the browser.
    </span>
  }
/>
```

Hsl space:

```tsx
<div className="w-384">
  <ChannelSlider defaultSpace="hsl" defaultValue={{ l: 0.66, c: 0.17, h: 42 }} />
</div>
```

More examples: Hex space. Read them with `npx @caustic-ui/cli show channel-slider --depth full`.

## Related

Built from [input](input.md), [segmented-control](segmented-control.md), [slider](slider.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
