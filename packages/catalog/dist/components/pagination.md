# Pagination

> Move between pages of a long result, with page numbers and Prev and Next.

- Import: `import { Pagination } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add pagination`
- Id: `pagination`, category navigation
- Roles: `navigation.local`, also fits `collection.list`
- Placement: page, card, end
- Also known as: pager, page numbers, next page, previous page, paging, results

## When to use

- Move between pages of a long result, with page numbers and Prev and Next.
- Often placed with [table](table.md), [list](list.md), [card](card.md).

## When not to use

- Use [scroll-area](scroll-area.md) instead when the result reads better as one continuous scroll.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, subtle, soft, outline, ghost*. Button emphasis (Pagination passes it to every button). ghost (default) = no fill until hover; soft = neutral.track; outline = a 1px border; solid = ink. The current page keeps the thumb; disabled drops to bare disabled text.
- `radius`: none, xs, sm*, md, lg, xl, full. Corner radius of every button by radius token. Default md. The root is a bare row.
- `stepLabel`: text*, icon. Prev and Next. text = chevron and word; icon = the chevron alone in a square button the height of the page buttons. The aria-labels stay.
- `size`: xs, sm, md*, lg.

## Props of `Pagination`

- `defaultValue`: `number`, default `1`. Uncontrolled initial page.
- `pageCount`: `number`, default `1`. Total pages.
- `siblingCount`: `number`, default `1`. Page numbers shown on each side of the current page.
- `value`: `number`. Controlled current page, 1-based.

## Events

- `onValueChange(number)`: a page number or Prev / Next changes the page

## Keyboard

- `Tab`: moves through the buttons in order
- `Enter`: activates the focused button
- `Space`: activates the focused button

## Pointer and motion

- click on a page number selects it
- Prev / Next step one page and are disabled at the ends

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The current page has aria-current="page"; other numbers have aria-label "Page N".
- Prev and Next keep their accessible names when their text is shortened.
- The disabled end button uses the disabled attribute.

## Examples

Pagination:

```tsx
<Pagination pageCount={12} value={2} />
```

Pagination icon steps:

```tsx
<>
  <Pagination aria-label="Pagination, text steps" pageCount={12} value={2} />
  <Pagination aria-label="Pagination, icon steps" pageCount={12} value={2} stepLabel="icon" />
</>
```

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
