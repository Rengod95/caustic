# ColorTile

> Show a colour token as a swatch with its value and its contrast against white and black.

- Import: `import { ColorTile } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add color-tile`
- Id: `color-tile`, category data
- Roles: `display.token`, also fits `display.status`, `display.data`
- Placement: page, card, inspector
- Also known as: swatch, color chip, palette, contrast check, wcag, color token

## When to use

- Colours are runtime data passed as props, never as class names; tiles read best in a grid.
- Often placed with [alias-chain](alias-chain.md).

## When not to use

- Use [color-well](color-well.md) instead when people should pick or edit the colour.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `radius`: none, xs, sm, md, lg*, xl. Corner of the tile.
- `size`: xs, sm, md*, lg.

## Props of `ColorTile`

- `audit`: `ColorTileAudit[]`, required. Contrast results: against = label ("White"), ratio, pass = ratio >= 4.5.
- `color`: `string`, required. CSS color of the whole tile (a hex or a token var); set as --tile-bg.
- `name`: `string`, required. Token name.
- `onColor`: `string`. Text color on the tile; set as --tile-fg. Unset: white or black, whichever contrasts more with a hex color (white for any other CSS color).
- `value`: `string`, required. Value text ("#B4532A").

## Pointer and motion

- read-only

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The audit is text: "White ✓ 5.0 passes", "Black ✗ 4.2 fails"; a fail is also struck through, so the result never depends on colour, and the hidden word makes it explicit.
- The tile picks the text colour (light or dark) that contrasts more with the color, so the name and value are always the readable pair; if neither reaches 4.5 the tile still shows both results.

## Example

Color tiles:

```tsx
const linear = (c: number) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

const lum = ([r, g, b]: Rgb) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);

const contrast = (a: Rgb, b: Rgb) => {
  const la = lum(a);
  const lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};

const channel = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);

const rgb = (hex: string): Rgb => [channel(hex, 1), channel(hex, 3), channel(hex, 5)];

const tile = (name: string, hex: string) => {
  const c = rgb(hex);
  const w = contrast(c, [255, 255, 255]);
  const k = contrast(c, [0, 0, 0]);
  return (
    <ColorTile
      key={name}
      name={name}
      color={hex}
      value={hex}
      audit={[
        { against: 'White', ratio: w, pass: w >= 4.5 },
        { against: 'Black', ratio: k, pass: k >= 4.5 },
      ]}
    />
  );
};

<div className="grid grid-cols-[repeat(auto-fill,minmax(calc(var(--spacing)*176),1fr))] justify-items-start gap-8">
  {tile('brand/600', '#B4532A')}
  {tile('brand/200', '#F7D0A1')}
  {tile('ink/900', '#191C20')}
  {tile('sky/400', '#56A6D9')}
</div>
```

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
