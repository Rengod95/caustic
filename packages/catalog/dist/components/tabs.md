# Tabs

> Switch between sibling panels of content under the same heading.

- Import: `import { Tabs, TabsList, TabsTrigger, TabsContent } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add tabs`
- Id: `tabs`, category navigation
- Roles: `navigation.local`, also fits `choice.single`, `layout.container`
- Placement: page, end, start, inspector, overlay
- Also known as: tab bar, tab strip, tabbed panel, pivot, sections, view switcher

## When to use

- Switch between sibling panels of content under the same heading.
- Often placed with [badge](badge.md), [section-header](section-header.md), [breadcrumb](breadcrumb.md), [scroll-area](scroll-area.md).

## When not to use

- Use [segmented-control](segmented-control.md) instead when the choice switches a view or mode of the same content.
- Use [nav-list](nav-list.md) instead when there are many sections listed in a side column.
- Use [breadcrumb](breadcrumb.md) instead when the user moves up a hierarchy rather than across siblings.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: subtle, soft, ghost, underline*. underline (the default): text tabs on a hairline, with a 2px bar under the selected one. subtle = the selected pill on surface.muted plus a 1px inside edge (border). soft = the selected pill on surface.muted. ghost = the selected pill with no fill. Pills show fill.hover on hover.
- `gap`: none, xs, sm, md, lg, xl, auto*. Space between triggers. auto: 20 on underline, 4 between pills; a token sets it: none 0, xs 4, sm 8, md 12, lg 16, xl 24.
- `radius`: none, xs, sm*, md, lg, xl. Pill corner: sm (8) is the built-in corner of a pill. Underline tabs draw none.
- `size`: sm, md*, lg.

## Props of `Tabs`

- `activationMode`: `'manual' | 'automatic'`. Whether a tab is activated automatically or manually.
- `asChild`: `boolean`.
- `children`: `ReactNode`. A list of triggers and optional panels.
- `defaultValue`: `string`, default ``. Uncontrolled initial value.
- `disabled`: `boolean`, default `false`. Disables every trigger.
- `orientation`: `'horizontal' | 'vertical'`. The orientation the tabs are layed out. Mainly so arrow navigation is done accordingly (left & right vs. up & down)
- `value`: `string`. Controlled value.

## Events

- `onValueChange(string)`: a tab is activated by click or arrow key

## Parts

- `TabsList` (inside `Tabs`). Row of triggers; give it an aria-label when a page has more than one tab list. Props: `asChild`, `loop`.
- `TabsTrigger` (inside `TabsList`). One tab; selecting it shows its panel. Props: `asChild`, `count`, `value`.
- `TabsContent` (inside `Tabs`). Panel shown while its tab is selected. Props: `asChild`, `forceMount`, `value`.

## Keyboard

- `ArrowRight`: focus and activate next tab
- `ArrowLeft`: focus and activate previous tab
- `Home`: first tab
- `End`: last tab

## Pointer and motion

- click activates a tab
- the selected bar (or pill) slides to the clicked tab with duration-snappy and ease-snappy; a keyboard activation is instant

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Give the tab list an aria-label when more than one tab list is on the page.
- Triggers are 28px or taller, so the target meets the minimum at every size.

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `TabsList` in `Tabs`, `TabsTrigger` in `TabsList`, `TabsContent` in `Tabs`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
