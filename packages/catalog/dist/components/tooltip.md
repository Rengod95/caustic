# Tooltip

> Name an icon-only control and show its keyboard shortcut on hover or focus.

- Import: `import { Tooltip } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add tooltip`
- Id: `tooltip`, category overlay
- Roles: `overlay.hint`
- Placement: overlay, toolbar, inline, titlebar
- Also known as: hint, hover text, info tip, title text, label tip

## When to use

- It opens after 250 ms, and a neighbouring tooltip opens at once while you move along a toolbar (skipDelayDuration).
- Pass the shortcut prop instead of building Kbds by hand.
- The trigger keeps its own aria-label; the tooltip only adds to it. Keep essential instructions out of it; touch users never see a tooltip.
- Often placed with [icon-button](icon-button.md), [kbd](kbd.md), [button-group](button-group.md).

## When not to use

- Use [popover](popover.md) instead when the content is longer or holds links or controls.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `size`: xs, sm, md*, lg.

## Props of `Tooltip`

- `align`: `'start' | 'center' | 'end'`, default `center`. Alignment against the trigger.
- `alignOffset`: `number`.
- `aria-label`: `string`. A more descriptive label for accessibility purpose
- `arrow`: `boolean`, default `false`. Show the 8px arrow. Off by default. The bubble sits 6px from the trigger without the arrow, and 10px with it.
- `arrowPadding`: `number`.
- `asChild`: `boolean`.
- `avoidCollisions`: `boolean`.
- `children`: `ReactElement`, required. The trigger element.
- `collisionBoundary`: `Element | Boundary[]`.
- `collisionPadding`: `number | Partial<Record<"top" | "bottom" | "left" | "right", number>>`.
- `content`: `ReactNode`, required. The text.
- `defaultOpen`: `boolean`, default `false`. Uncontrolled initial open state.
- `delayDuration`: `number`, default `250`. Hover delay in ms before opening. Default 250, so a hint appears as the pointer settles, not after a pause.
- `forceMount`: `true`. Used to force mounting when more control is needed. Useful when controlling animation with React animation libraries.
- `hideWhenDetached`: `boolean`.
- `inline`: `boolean`, default `false`. Render the bubble in place without a portal (docs, previews).
- `open`: `boolean`. Controlled open state.
- `shortcut`: `string`. Chord shown in a Kbd after the text, e.g. ⌘Z.
- `side`: `'top' | 'right' | 'bottom' | 'left'`, default `top`. Preferred side; flips on collision.
- `sideOffset`: `number`. Distance between trigger and bubble in px: 6 without the arrow, 10 with it (includes the 4px arrow).
- `skipDelayDuration`: `number`, default `300`. After one tooltip closes, the window in ms in which the next tooltip opens with no delay (moving along a toolbar).
- `sticky`: `'always' | 'partial'`.
- `updatePositionStrategy`: `'always' | 'optimized'`.

## Events

- `onEscapeKeyDown(KeyboardEvent)`: 
- `onOpenChange(boolean)`: the bubble opens or closes
- `onPointerDownOutside(PointerDownOutsideEvent)`: 

## Keyboard

- `Escape`: close
- `Tab`: focus shows the tooltip; leaving focus hides it

## Pointer and motion

- hover opens after delayDuration (250 ms); moving to another tooltip within skipDelayDuration (300 ms) opens it at once; leaving the trigger or the bubble closes it
- the bubble is not interactive but stays open while the pointer is over it

## Accessibility

- The trigger keeps its own accessible name; the tooltip only supplements it (aria-describedby).
- Text must not be the only place information appears; no links or buttons inside.

## Related

Built from [kbd](kbd.md).
Used by [toggle-group](toggle-group.md).

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
