# ThemeGallery

> A grid of theme cards, each a miniature app in the theme's own colours and radius, to pick a theme to preview.

- Import: `import { ThemeGallery, ThemeGalleryItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add theme-gallery`
- Id: `theme-gallery`, category inspector
- Roles: `choice.single`, `collection.list`, also fits `input.pick`
- Placement: page, stage, overlay
- Also known as: themes, theme picker, skins, color schemes, presets, templates, style picker

## When to use

- Selecting only previews; apply the theme in your own confirm step.
- Put search and filters above the grid with Input and SegmentedControl.
- Often placed with [input](input.md), [segmented-control](segmented-control.md), [dialog](dialog.md).

## When not to use

- Use [segmented-control](segmented-control.md) instead when switching between two or three modes such as light and dark.
- Use [select](select.md) instead when the themes need no visual preview.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, soft, outline*, ghost. Card look, set on ThemeGallery for every card: outline = surface.base with a border.subtle hairline (the default); solid = surface.raised, no hairline; soft = neutral.well, no hairline; ghost = no fill, no hairline. Hover, checked and focus are the same in every variant.
- `radius`: none, xs, sm, md*, lg, xl. Card corner; 2xl is the built-in radius.
- `shadow`: none*, sm, md, lg. Card elevation at rest; none is the default (the hairline is the one depth cue); hover still raises the shadow to elevation 3.
- `size`: xs, sm, md*, lg.

## Props of `ThemeGallery`

- `aria-label`: `string`. Accessible name of the group.
- `defaultValue`: `string`, default ``. Uncontrolled initial selection.
- `value`: `string`. Controlled id of the selected theme.

## Events

- `onValueChange(string)`: a different theme is picked (click, Space, Enter or an arrow key). It previews only; your code applies it.

## Parts

- `ThemeGalleryItem` (inside `ThemeGallery`). One theme card, selectable like a radio. Props: `checked`, `description`, `name`, `preview`, `themeId`.

## Keyboard

- `Tab`: enters the group on the selected card (or the first) and leaves it; the group is one tab stop
- `ArrowRight / ArrowDown`: select the next card (wraps) and move focus to it
- `ArrowLeft / ArrowUp`: select the previous card (wraps) and move focus to it
- `Home / End`: select the first / last card
- `Space / Enter`: select the focused card

## Pointer and motion

- pressing a card selects it (press 0.98); hover raises its shadow
- selecting a theme only previews it; applying the theme is a separate action in your code

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- A radio group of buttons: role radiogroup > role radio with aria-checked and roving tabindex. The accessible name of a card is the theme name (aria-labelledby the name); the caption is its description (aria-describedby).
- The mini app and the color dots are decorative (aria-hidden): the colors are not described, so do not rely on them to tell themes apart; the name does.
- Selection is the 2px selection-ink outline plus a check badge and aria-checked, never the focus ring and not only a shadow.
- Hover changes only the shadow; the press scale is removed under reduced motion.

## Example

Theme gallery:

```tsx
<div className="grid gap-14">
  <div className="flex items-center justify-between gap-8">
    <Input
      variant="outline"
      size="xs"
      containerClassName="max-w-240"
      prefix={<Search />}
      placeholder="Search 128 themes"
      aria-label="Search themes"
    />
    <SegmentedControl size="xs" aria-label="Theme filter" defaultValue="all">
      <SegmentedControlItem value="all">All</SegmentedControlItem>
      <SegmentedControlItem value="isms">Isms</SegmentedControlItem>
      <SegmentedControlItem value="brands">Brands</SegmentedControlItem>
      <SegmentedControlItem value="mine">Mine</SegmentedControlItem>
    </SegmentedControl>
  </div>
  <Gallery />
</div>
```

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `ThemeGalleryItem` in `ThemeGallery`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
