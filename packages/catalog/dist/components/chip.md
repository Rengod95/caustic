# Chip

> A compact token for a filter, a quick option, a toggle or a removable reference to a frame or file.

- Import: `import { Chip } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add chip`
- Id: `chip`, category primitive
- Roles: `choice.multi`, `display.status`, also fits `choice.toggle`, `action.secondary`, `agent.request`
- Placement: inline, toolbar, transcript, form, card
- Also known as: filter chip, tag, pill, token, quick reply, suggestion chip, attachment, reference

## When to use

- Make a chip either a toggle or removable; a remove control inside a pressable chip is nested interaction.
- The rounded surface form suits removable references; the pill form suits filters, quick options and toggles.
- Often placed with [tag-input](tag-input.md), [composer](composer.md), [calendar](calendar.md), [badge](badge.md).

## When not to use

- Use [badge](badge.md) instead when the label is read-only status or a count.
- Use [tag-input](tag-input.md) instead when the user types the values in.
- Use [segmented-control](segmented-control.md) instead when exactly one of a few options is chosen.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, subtle, soft*, outline, ghost, dashed, surface. The emphasis (common axis). solid = ink fill (surface-inverse, text-inverse); subtle = muted fill plus a 1px inside edge in the tone (border when neutral); soft = muted fill; outline = 1px inner edge; ghost = no fill or edge until hover. dashed and surface are the chip's own: dashed is the add-new affordance, a dashed edge in text-tertiary that reads quieter than the outline; surface is the token form's face, an opaque surface with a hairline edge. A neutral on chip inverts to ink; surface inverts in every status tone. A category chip never inverts: on, it keeps its hue.
- `tone`: neutral*, success, warning, danger, info, category. Status hue (common axis). neutral is ink and carries no status. category is one of the nine category hues, chosen with category, for a plugin kind or group, never for a status. A hued chip keeps its hue in every state: soft and ghost on take the wash, outline on takes the wash and a 1.5px mark edge, dashed on takes the wash and mark dashes.
- `live`: true, false*.
- `size`: xs, sm*, md, lg.

## Props of `Chip`

- `category`: `CategoryIndex | CategoryKind`. Hue of tone category: 1 green, 2 yellow, 3 coral, 4 blue, 5 purple, 6 cobalt, 7 teal, 8 orange, 9 pink, or a kind: inject cobalt, hook yellow, drive purple, tool green, block neutral. Unset is blue. Ignored unless tone is category.
- `children`: `ReactNode`, required. Label.
- `count`: `ReactNode`. Trailing count inside the chip (a filter with a number). A count beside a title is text, not a chip.
- `defaultPressed`: `boolean`, default `false`. Uncontrolled initial on state. Also makes the chip a toggle.
- `dot`: `boolean`, default `false`. Leading status dot. With live it is the live orb of a running item.
- `icon`: `ReactNode`. Leading icon.
- `pressed`: `boolean`. Controlled on state. Makes the chip a toggle button (aria-pressed). On = the variant's on cell plus a leading check: neutral chips (and surface) invert to ink; hued chips keep their tone's wash.
- `radius`: `'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'`, default `full`. Corner radius (common axis); full is the pill, any smaller value is the token form.
- `removeLabel`: `string`, default `Remove`. aria-label of the × button; the chip label is appended: "Remove Button.tsx".

## Events

- `onClick(MouseEvent<HTMLButtonElement, MouseEvent>)`: an interactive chip is activated
- `onPressedChange(boolean)`: a toggle chip is activated; the argument is the new on state
- `onRemove(MouseEvent<HTMLButtonElement, MouseEvent>)`: the × button is activated

## Keyboard

- `Enter`: activate an interactive chip, or the × button when it has focus
- `Space`: activate an interactive chip, or the × button when it has focus

## Pointer and motion

- clicking a toggle chip flips pressed
- clicking × calls onRemove

## Accessibility

- The × is a real button named "Remove <label>"; its icon is aria-hidden.
- Toggle chips expose aria-pressed; the on state is carried by aria-pressed and the leading check, not by fill alone.
- Targets are 20px (xs) to 32px (lg) high, and the xs × is 16px, below the 24px default; minHit is lowered to 16 to match.

## Example

Chips and segmented:

```tsx
<>
  <div className="flex flex-wrap items-center gap-8">
    <Chip>Soft</Chip>
    <Chip variant="subtle">Subtle</Chip>
    <Chip variant="outline">Outline</Chip>
    <Chip variant="solid">Solid</Chip>
    <Chip variant="dashed" icon={<Plus />}>
      Dashed
    </Chip>
  </div>
  <div className="flex flex-wrap items-center gap-8">
    <Chip tone="info" dot>
      Review
    </Chip>
    <Chip tone="success" icon={<Check />}>
      Passed
    </Chip>
    <Chip tone="warning">Draft</Chip>
    <Chip tone="danger">Broken ref</Chip>
    <Chip variant="outline" count="14">
      Frames
    </Chip>
  </div>
  <div className="flex flex-wrap items-center gap-8">
    <Chip size="xs">xs</Chip>
    <Chip>sm</Chip>
    <Chip variant="outline" defaultPressed>
      Toggle on
    </Chip>
    <Chip variant="outline" defaultPressed={false}>
      Toggle off
    </Chip>
  </div>
  <div className="flex flex-wrap items-start gap-12">
    <div className="grid gap-8">
      <SegmentedControl aria-label="Outline" variant="outline" defaultValue="a">
        <SegmentedControlItem value="a">Outline</SegmentedControlItem>
        <SegmentedControlItem value="b">B</SegmentedControlItem>
      </SegmentedControl>
      <SegmentedControl aria-label="Subtle" variant="ghost" defaultValue="a">
        <SegmentedControlItem value="a">Subtle</SegmentedControlItem>
        <SegmentedControlItem value="b">B</SegmentedControlItem>
      </SegmentedControl>
    </div>
    <SegmentedControl aria-label="Library" orientation="vertical" defaultValue="color">
      <SegmentedControlItem value="color" icon={<Palette />}>
        Color
      </SegmentedControlItem>
      <SegmentedControlItem value="type" icon={<Type />}>
        Type
      </SegmentedControlItem>
      <SegmentedControlItem value="space" icon={<Ruler />} count="14">
        Space
      </SegmentedControlItem>
    </SegmentedControl>
  </div>
</>
```

## Related

Used by [calendar](calendar.md), [policy-findings](policy-findings.md), [position-size](position-size.md), [tag-input](tag-input.md).

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
