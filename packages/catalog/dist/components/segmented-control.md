# SegmentedControl

> Switch between two to five short, mutually exclusive views or modes in place.

- Import: `import { SegmentedControl, SegmentedControlItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add segmented-control`
- Id: `segmented-control`, category form
- Roles: `choice.single`, also fits `navigation.local`, `input.pick`
- Placement: toolbar, inspector, titlebar, form
- Also known as: mode switch, view switch, toggle buttons, pill switch

## When to use

- The default radius fits both a mode switch (Ask, Plan, Build) and a view switch.
- Icon-only segments (an icon with no label) each need an aria-label.
- Often placed with [tabs](tabs.md), [section-header](section-header.md).

## When not to use

- Use [tabs](tabs.md) instead when the choice swaps a whole panel of content under it.
- Use [select](select.md) instead when there are more than five options or the labels are long.
- Use [toggle-group](toggle-group.md) instead when several options can be on at once.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid*, subtle, soft, outline, ghost. Track and selection: solid = sunken track with a border-subtle edge and the raised thumb (default); subtle = soft plus a 1px tone edge (neutral: border) on the track only (the selection looks the same as in soft, outline and ghost); soft = sunken track without the edge, tone wash selection; outline = transparent track with a border edge and a flat selection; ghost = no track, flat selection.
- `orientation`: horizontal*, vertical.
- `radius`: none, xs, sm, md*, lg, xl. Track radius. md (default) is the track at every size, with sm segments inside its 4px inset. Another value sets the track; none also sets the segments.
- `size`: xs, sm, md*, lg.

## Props of `SegmentedControl`

- `asChild`: `boolean`.
- `children`: `ReactNode`. The segments (item elements with a value).
- `defaultValue`: `string`, default ``. Uncontrolled initial value.
- `disabled`: `boolean`, default `false`. Disables every segment.
- `form`: `string`.
- `loop`: `boolean`.
- `name`: `string`.
- `required`: `boolean`.
- `value`: `string`. Controlled value.

## Events

- `onValueChange(string)`: a segment is selected by click or arrow key

## Parts

- `SegmentedControlItem` (inside `SegmentedControl`). One segment: text, an icon or both. An icon with no text makes an icon-only segment. Props: `asChild`, `checked`, `children`, `count`, `icon`, `required`, `value`.

## Keyboard

- `ArrowRight`: select next (horizontal)
- `ArrowLeft`: select previous (horizontal)
- `ArrowDown`: select next
- `ArrowUp`: select previous
- `Home`: select first
- `End`: select last
- `Tab`: moves focus to the selected segment, then out

## Pointer and motion

- click selects a segment
- the selected thumb slides to the clicked segment with duration-snappy and ease-snappy; a keyboard selection is instant

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Icon-only segments need aria-label.
- Roving tabindex: only the selected segment is in the tab order.
- xs segments are 22px tall; the 2px gap and 4px track inset keep the targets separated.
- Forced colours (Windows high contrast): the track gets a ButtonBorder edge, and the checked segment is the system Highlight with HighlightText and a CanvasText outline, since the browser drops the fills and shadows there.

## Example

Segmented and tabs:

```tsx
<>
  <SegmentedControl aria-label="View" defaultValue="design">
    <SegmentedControlItem value="design">Design</SegmentedControlItem>
    <SegmentedControlItem value="prototype">Prototype</SegmentedControlItem>
    <SegmentedControlItem value="code">Code</SegmentedControlItem>
  </SegmentedControl>
  <SegmentedControl aria-label="Mode" defaultValue="build">
    <SegmentedControlItem value="ask">Ask</SegmentedControlItem>
    <SegmentedControlItem value="plan">Plan</SegmentedControlItem>
    <SegmentedControlItem value="build">Build</SegmentedControlItem>
  </SegmentedControl>
  <SegmentedControl aria-label="Device" defaultValue="desktop">
    <SegmentedControlItem value="desktop" aria-label="Desktop" icon={<Monitor />} />
    <SegmentedControlItem value="tablet" aria-label="Tablet" icon={<Tablet />} />
    <SegmentedControlItem value="phone" aria-label="Phone" icon={<Smartphone />} />
  </SegmentedControl>
  <Tabs defaultValue="tokens">
    <TabsList aria-label="Library">
      <TabsTrigger value="tokens" count="128">
        Tokens
      </TabsTrigger>
      <TabsTrigger value="components" count="42">
        Components
      </TabsTrigger>
      <TabsTrigger value="assets">Assets</TabsTrigger>
    </TabsList>
    <TabsContent value="tokens" className="sr-only">
      Tokens
    </TabsContent>
    <TabsContent value="components" className="sr-only">
      Components
    </TabsContent>
    <TabsContent value="assets" className="sr-only">
      Assets
    </TabsContent>
  </Tabs>
</>
```

## Related

Used by [auto-layout](auto-layout.md), [channel-slider](channel-slider.md), [color-picker](color-picker.md), [gradient-editor](gradient-editor.md), [stroke-editor](stroke-editor.md), [text-properties](text-properties.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `SegmentedControlItem` in `SegmentedControl`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
