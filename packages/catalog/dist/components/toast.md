# Toast

> A short confirmation or error that floats in at the bottom end of the screen and leaves on its own.

- Import: `import { Toast, Toaster, ToastViewport } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add toast`
- Id: `toast`, category overlay
- Roles: `feedback.transient`
- Placement: overlay
- Also known as: snackbar, notification, flash message, notice, popup message

## When to use

- Mount one Toaster, then call toast({ tone, variant, title, description, actionLabel }) from anywhere.
- One title, one line of detail and at most one action.
- Often placed with [button](button.md).

## When not to use

- Use [alert](alert.md) instead when the message must stay until the situation changes.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid*, subtle, soft, outline. Look of the panel. solid = the raised surface (default); subtle = the tone wash with a 1px inside edge in the tone (neutral: border); soft = the tone wash; outline = the raised surface with a 1px rim in the tone edge (neutral: border). No ghost: a floating panel is never see-through.
- `tone`: neutral, success*, warning, danger, info. success = something finished; info = neutral news; warning = finished with a caveat; danger = a failure (role alert, never auto-dismisses); neutral = plain text, no glyph. Tone colours the glyph (and the detail on danger), and the wash or rim of the subtle, soft and outline variants.
- `action`: true, false*.
- `radius`: none, xs, sm, md*, lg, xl. Corner of the panel. md (14) is the default.
- `shadow`: none, sm, md*, lg. Height shadow of the floating panel: md (default) for a toast; lg for a larger panel; none is flat.
- `size`: xs, sm, md*, lg.

## Props of `Toast`

- `actionLabel`: `string`. Label of the action button (ghost xs Button, calls onAction); omit for none.
- `description`: `ReactNode`. One line of detail.
- `dismissLabel`: `string`. aria-label of an optional trailing close button (IconButton xs) for pointer users; omit for none (the default: Escape and the timer still dismiss). Clicking it calls onDismiss.
- `duration`: `number`. Milliseconds before auto-dismiss; 0 keeps it until dismissed. Default by tone: 4000, or 8000 for warning and for a toast with an action; danger never auto-dismisses. Paused while the pointer moves over it or focus is inside; a toast that appears under a resting pointer keeps counting.
- `iconAlign`: `'start' | 'center'`, default `start`. Vertical alignment of the leading glyph. start centres it on the first text line (the title); center centres it on the whole text block (title and detail). Same as start without a description; neutral has no glyph.
- `inline`: `boolean`, default `false`. Render in place (no Toaster, no fixed positioning, no auto-dismiss).
- `statusLabel`: `string`. Hidden status word read before the title, e.g. "Failed". Use it with tone="danger".
- `title`: `ReactNode`, required. What happened.

## Events

- `onAction()`: the action button is activated
- `onDismiss()`: the duration elapses, Escape is pressed on a focused toast, or the close button is clicked

## Parts

- `Toaster`. Mount once near the app root; toast() feeds it. Newest at the bottom, at most `max` open; a new or removed toast slides the others to their new place (useFlip). Props: `label`, `max`.
- `ToastViewport`. The fixed region that stacks toasts at the bottom end: a polite live region named by `label`. Props: `label`.

## Keyboard

- `Escape`: dismiss a focused toast
- `Tab`: reaches the action and close buttons in DOM order

## Pointer and motion

- moving the pointer over the toast, or focus inside it, pauses the auto-dismiss timer; a toast that appears under a resting pointer keeps counting down
- leaving resumes the countdown with the time that was left
- clicking the action calls onAction
- clicking the close button (when dismissLabel is set) calls onDismiss

## Accessibility

- The Toaster region is a polite live region named by its label prop (examples: "Notifications"); each toast is role="status". Never move focus to a toast.
- Auto-dismiss pauses while the pointer moves over the toast and on focus-within; a toast with an action gets the longer default (8000ms).
- The title uses text and the detail uses text-secondary (danger-text on a danger toast), both over surface-raised. The glyph uses the status -text token.

## Examples

Toast failed:

```tsx
<Toast
  inline
  tone="danger"
  statusLabel="Failed"
  title="Publish failed"
  description="orbit-pay.caustic.app is unreachable"
  actionLabel="Retry"
/>
```

Toast tones:

```tsx
<>
  <Toast
    inline
    title="Published v2.4"
    description="orbit-pay.caustic.app"
    actionLabel="Open"
  />
  <Toast
    inline
    tone="info"
    title="Sync paused"
    description="Reconnects when you are back online"
    actionLabel="Details"
  />
  <Toast
    inline
    tone="warning"
    title="2 tokens fail AA in dark"
    description="text/tertiary on surface is 3.9 : 1"
    actionLabel="Fix"
  />
  <Toast
    inline
    tone="danger"
    statusLabel="Failed"
    title="Publish failed"
    description="orbit-pay.caustic.app is unreachable"
    actionLabel="Retry"
  />
</>
```

More examples: Toast variants; Toast icon align; Toast action; Toast dismiss; Toasts. Read them with `npx @caustic-ui/cli show toast --depth full`.

## Related

Built from [button](button.md), [icon-button](icon-button.md).

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
