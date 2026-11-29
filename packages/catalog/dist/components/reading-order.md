# ReadingOrder

> Show and reorder the order a screen reader reads the elements of a frame, flagging items read out of visual order.

- Import: `import { ReadingOrder, ReadingOrderItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add reading-order`
- Id: `reading-order`, category inspector
- Roles: `collection.list`, also fits `feedback.inline`, `property.editor`
- Placement: end, inspector, card
- Also known as: accessibility, a11y, tab order, focus order, screen reader, dom order, reorder

## When to use

- It reports the new order; you store it and recompute which items read out of visual order.
- Often placed with [policy-findings](policy-findings.md), [badge](badge.md).

## When not to use

- Use [list](list.md) instead when reordering a list that is not about reading order.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, soft, outline, ghost*. Row emphasis, set on the list: ghost = no fill until hover (default); soft = muted rows; outline = a 1px border edge; solid = raised control rows with the control edge.
- `radius`: none, xs, sm*, md, lg, xl. Row radius; unset keeps md.
- `size`: xs, sm, md*, lg.

## Props of `ReadingOrder`

- `aria-label`: `string`, required. Accessible name of the list.
- `children`: `ReactNode`. ReadingOrderItem prop. Element description.
- `defaultOrder`: `string[]`. Uncontrolled initial order. Defaults to the order of the children.
- `order`: `string[]`. Controlled order: the item ids from first to last.

## Events

- `onReorder(ReadingOrderEvent)`: an item is dropped at a new position (pointer drop or keyboard drop). from and to are zero-based; order is the full new order. Not called for a drop in place or a cancel.

## Parts

- `ReadingOrderItem` (inside `ReadingOrder`). One element in reading order: position badge, description, and a grip or a warning badge. Props: `children`, `dragging`, `itemId`, `note`, `warning`.

## Keyboard

- `Tab`: moves through the rows in DOM order
- `ArrowUp / ArrowDown (not picked up)`: move focus to the previous or next row
- `Space / Enter`: pick the item up; pressing again drops it at its current position
- `ArrowUp / ArrowDown (picked up)`: move the item one position up or down; stops at the ends
- `Home / End (picked up)`: move the item to the first or last position
- `Escape`: cancel: the item returns to where it was picked up; onReorder is not called
- `Blur`: losing focus while picked up cancels, same as Escape

## Pointer and motion

- pressing and moving the pointer on a row drags it (pointer events, so touch works); the dragged row previews semi-transparent at the slot where it would land (the list reorders live)
- releasing over another row drops there and reports onReorder; releasing outside the list cancels

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Dragging is never the only way: every row is a real button; aria-pressed while picked up; aria-describedby points to a hidden instruction ("Press Space to pick up, arrow keys to move, Space to drop, Escape to cancel").
- The live region announces "Picked up Plan name, position 1 of 5", "Moved to position 2 of 5", "Dropped at position 2 of 5" and "Cancelled, back at position 1 of 5".
- The warning is text ("Reads after price") in a Badge, not only the tinted number.
- The list is an ordered list: the number is also the position for assistive technology; the visual badge is decorative (aria-hidden).

## Example

Reading order:

```tsx
<ReadingOrder aria-label="Screen reader order">
  <ReadingOrderItem itemId="plan">Plan name, Pro</ReadingOrderItem>
  <ReadingOrderItem itemId="price">Price, $24 / month</ReadingOrderItem>
  <ReadingOrderItem itemId="badge" warning note="Reads after price">
    Popular badge
  </ReadingOrderItem>
  <ReadingOrderItem itemId="features">Feature list, 3 items</ReadingOrderItem>
  <ReadingOrderItem itemId="cta">Upgrade to Pro</ReadingOrderItem>
</ReadingOrder>
```

## Related

Built from [badge](badge.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `ReadingOrderItem` in `ReadingOrder`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
