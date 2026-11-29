# ColorWell

> A swatch of the current paint: flat colour, gradient or translucent colour, with a mixed look for multi-selections.

- Import: `import { ColorWell } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add color-well`
- Id: `color-well`, category inspector
- Roles: `input.color`, also fits `display.status`, `display.data`, `action.icon`
- Placement: inspector, inline, card
- Also known as: swatch, color chip, color sample, color preview, paint swatch

## When to use

- The paint is data: pass any CSS colour or gradient, not a theme token, so user colours show exactly.
- Often placed with [color-picker](color-picker.md), [paint-well](paint-well.md), [stack-row](stack-row.md).

## When not to use

- Use [color-tile](color-tile.md) instead when showing a palette colour with its name and value.
- Use [paint-well](paint-well.md) instead when the row also needs the hex digits and alpha.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `size`: xs, sm, md*, lg.

## Props of `ColorWell`

- `asChild`: `boolean`, default `false`. Render the child (a popover trigger) with swatch styling.
- `color`: `string | null`. CSS color or gradient to paint, e.g. "#e2763f", "linear-gradient(90deg, #e2763f, #5f4994)" or "var(--cs-color-surface-inverse)". Set as the --cs-well-color custom property.
- `radius`: `'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'`. Corner radius token. md (the default) keeps the size radius (xs xs, sm sm, md md, lg lg); any other value wins.
- `selected`: `boolean`, default `false`. This swatch is the active one: a 2px selection.fill (ink) outline set 2px off the swatch (the gap is transparent, so it reads on any surface and follows the corner). As a button it reports aria-pressed. Never the focus ring; a focused selected swatch shows the focus ring on the swatch inside the outline. The paint is the content, so the swatch never inverts.
- `variant`: `'solid' | 'soft' | 'outline' | 'ghost'`. The swatch edge. outline (default) = the 1px inset hairline; solid = a 2px edge; soft = a 3px mat around the paint; ghost = no edge. Disabled always draws the disabled.border hairline.

## Events

- `onClick(MouseEvent<HTMLSpanElement, MouseEvent>)`: pressed; providing the handler makes the swatch a button with a pointer cursor

## Keyboard

- `Enter`: open the picker (button form)
- `Space`: open the picker (button form)

## Pointer and motion

- press opens the picker owned by the parent control

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- When interactive, give it an aria-label that names the paint ("Fill color E2763F"); a swatch that is only decoration is aria-hidden.
- A swatch never carries information alone: the hex or token name sits next to it.
- The sm swatch is 20px, below the 24px default target; inside a stack row the whole row is the larger target.

## Example

Color well states:

```tsx
<div className="flex items-center gap-12 p-4">
  <ColorWell
    aria-label="Fill 40 percent"
    color="color-mix(in oklab, #5f4994 40%, transparent)"
  />
  {['#e2763f', '#5f4994', '#2b8a6e'].map((c, i) => (
    <ColorWell
      key={c}
      aria-label={`Choice ${c}`}
      color={c}
      selected={i === 1}
      onClick={() => {}}
    />
  ))}
</div>
```

## Related

Used by [gradient-editor](gradient-editor.md), [paint-well](paint-well.md), [property-stack](property-stack.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
