# Breadcrumb

> Show where the current page sits in a hierarchy, with links back up to its ancestors.

- Import: `import { Breadcrumb, BreadcrumbItem, BreadcrumbEllipsis, BreadcrumbCurrent } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add breadcrumb`
- Id: `breadcrumb`, category navigation
- Roles: `navigation.local`, also fits `navigation.global`
- Placement: titlebar, page, toolbar, start
- Also known as: breadcrumbs, path, trail, location, crumbs, hierarchy

## When to use

- Compose the trail from items, an ellipsis and the current page; the separators are added for you.
- Collapse a long middle path into the ellipsis control rather than truncating labels.
- Often placed with [tabs](tabs.md), [section-header](section-header.md), [icon-button](icon-button.md).

## When not to use

- Use [tabs](tabs.md) instead when the user moves between siblings rather than up the hierarchy.
- Use [nav-list](nav-list.md) instead when a side column lists the places to go.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: ghost*, soft, outline, solid. The face of the whole row (the nav): ghost = no face (own); soft = a muted surface; outline = a 1px border; solid = a raised bar (surface, hairline and a small shadow). The row gets 2px padding when it has a face.
- `radius`: none, xs, sm*, md, lg, xl. Item and current-page corner radius; default sm. The row corners sit one step up.
- `size`: xs, sm, md*, lg.

## Props of `Breadcrumb`

- `aria-label`: `string`, required. Landmark label (e.g. "Breadcrumb"). Required; no built-in English default.
- `children`: `ReactNode`. The trail: BreadcrumbItem, BreadcrumbEllipsis and one BreadcrumbCurrent.

## Events

On `BreadcrumbEllipsis`:
- `onPressedChange(boolean)`: 

## Parts

- `BreadcrumbItem` (inside `Breadcrumb`). An ancestor link in tertiary text; the parent of the current page in secondary text. Props: `icon`.
- `BreadcrumbEllipsis` (inside `Breadcrumb`). Collapsed middle path. Revealing the hidden entries is the consumer's job. Props: `defaultPressed`, `disabled`, `label`, `onPressedChange`, `pressed`, `radius`, `variant`.
- `BreadcrumbCurrent` (inside `Breadcrumb`). The current page: primary text, not a link.

## Keyboard

- `Tab`: moves through the links and the ellipsis control
- `Enter`: follows the focused link

## Pointer and motion

- hover on an ancestor link fills it with neutral.hover and raises the text to primary

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The current page carries aria-current="page" and is not a link.
- Separators are aria-hidden; the list semantics convey the order.
- The ellipsis control needs an accessible name that says how many entries it hides.

## Example

Trail:

```tsx
<>
  <Breadcrumb aria-label="Breadcrumb">
    <BreadcrumbItem href="#" icon={<House />}>
      Home
    </BreadcrumbItem>
    <BreadcrumbItem href="#">Pricing refresh</BreadcrumbItem>
    <BreadcrumbItem href="#">Pages</BreadcrumbItem>
    <BreadcrumbCurrent>Pricing / Desktop</BreadcrumbCurrent>
  </Breadcrumb>
  <Breadcrumb aria-label="Breadcrumb">
    <BreadcrumbItem href="#">Home</BreadcrumbItem>
    <BreadcrumbEllipsis label="Show 3 more" />
    <BreadcrumbCurrent>Button / Primary</BreadcrumbCurrent>
  </Breadcrumb>
</>
```

## Related

Built from [icon-button](icon-button.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `BreadcrumbItem` in `Breadcrumb`, `BreadcrumbEllipsis` in `Breadcrumb`, `BreadcrumbCurrent` in `Breadcrumb`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
