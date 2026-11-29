# CanvasComment

> A comment pinned to a spot on the canvas, by a person or the agent, that opens into a speech bubble.

- Import: `import { CanvasComment, CanvasCommentBubble } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add canvas-comment`
- Id: `canvas-comment`, category canvas
- Roles: `canvas.annotation`, also fits `agent.conversation`, `display.identity`, `feedback.inline`
- Placement: canvas, overlay
- Also known as: comment pin, annotation, sticky note, review note, feedback pin, thread, callout

## When to use

- Set author="agent" for agent comments so the two authors read apart on the canvas.
- Often placed with [frame-label](frame-label.md), [avatar](avatar.md), [message](message.md).

## When not to use

- Use [message](message.md) instead when the remark belongs to the conversation, not to a place on the design.
- Use [tooltip](tooltip.md) instead when the text is a short hint on a control rather than an authored note.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `author`: human*, agent. human = coral pin with initials; agent = ink pin with the orb.
- `variant`: solid*, soft, outline, ghost. Fill of a human pin. solid (default) = the author identity colour (identity.coral with identity.on-coral); soft = neutral.track with text.primary; outline = surface.base with text.primary (the ring is the edge); ghost = no fill, only the ring. The agent pin stays ink with the orb in every variant. On CanvasCommentBubble: the surface (solid = thick floating material; outline = surface.base with a border.default inset hairline, flat; soft = neutral.track, flat; ghost = none).
- `shadow`: none, sm, md*, lg. Elevation under the ring. Default 3; none leaves only the ring. On CanvasCommentBubble: the material shadow on solid (default 3), added elevation on the other surfaces.
- `size`: xs, sm, md*, lg.

## Props of `CanvasComment`

- `authorName`: `string`. Author name, on its own line in the bubble.
- `body`: `ReactNode`. The message in the bubble. Without body or children the pin has no bubble.
- `children`: `ReactNode`. A custom bubble part (CanvasCommentBubble with its own variant, tone or rect), shown in place of the default bubble when open. On CanvasCommentBubble: the message.
- `defaultOpen`: `boolean`, default `false`. Uncontrolled initial open state.
- `initials`: `string`, default `MK`. Initials for the human pin (two letters).
- `label`: `string`. Accessible name of the pin, rendered as aria-label ("Comment by Mina Kim"). Defaults to "Comment by {authorName}", or "Comment by agent" for an agent pin without a name.
- `open`: `boolean`. The thread is open: the bubble shows beside the pin. Controlled with onOpenChange; clicking the pin toggles it.
- `radius`: `'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'`. Corner radius token; 2xl keeps the 14px (toolbar) radius; the tail corner stays xs on the pin, square on the bubble.
- `rect`: `OverlayRect`. Position in px from the canvas host origin ({ left, top }). Convert percentages of the frame width to px in your code. Applied as CSS custom properties. On CanvasCommentBubble: a place relative to the root instead of beside the pin.

## Events

- `onClick(MouseEvent<HTMLButtonElement, MouseEvent>)`: the pin is activated; then the thread toggles unless the handler calls preventDefault
- `onOpenChange(boolean)`: the pin toggles the thread

## Keyboard

- `Enter`: toggle the thread
- `Space`: toggle the thread

## Pointer and motion

- click on the pin toggles the thread

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The author is carried by the label text and by color: an agent pin is named "Comment by agent" by default (not just the orb).
- The initials and orb are decorative.
- The coral pin and the ink-with-orb pin distinguish human from agent without reading the label.
- The bubble can be the visible part of a thread dialog that your app opens from the pin. The component draws the visual only. Author and message are text; no color alone.

## Example

Comments and frame labels:

```tsx
const at = cssVars;

<div className="relative block h-150 overflow-hidden rounded-md bg-bg-sunken">
  <FrameLabel
    kind="frame"
    name="Checkout / iOS"
    dimensions="390 × 844"
    rect={{ left: 16, top: 12 }}
  />
  <div className="absolute top-32 right-16 bottom-16 left-16 rounded-sm bg-canvas-artboard shadow-[0_0_0_1px_var(--cs-color-border-subtle)]" />
  <CanvasComment
    label="Comment by Mina Kim"
    initials="MK"
    open
    authorName="Mina"
    body="Total should be bold, not the label."
    className="absolute top-(--rect-t) left-(--rect-l)"
    style={at({ '--rect-l': '60%', '--rect-t': '46px' })}
  />
  <CanvasComment
    label="Comment by agent"
    author="agent"
    className="absolute top-(--rect-t) left-(--rect-l)"
    style={at({ '--rect-l': '28%', '--rect-t': '80px' })}
  />
</div>
```

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
