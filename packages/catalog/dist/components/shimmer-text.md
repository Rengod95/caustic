# ShimmerText

> Quiet text with a light band sweeping across it, for the live verb beside a working indicator.

- Import: `import { ShimmerText } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add shimmer-text`
- Id: `shimmer-text`, category primitive
- Roles: `feedback.progress`, also fits `agent.conversation`, `display.status`
- Placement: transcript, inline, toolbar, card
- Also known as: loading text, shine effect, text sweep, animated text, working verb, busy label, status verb, live label, pending text, moving text

## When to use

- Keep it to one short phrase on one line, such as Searching or Running tests.
- Set active to false when the work ends so the words stop moving; the text stays in place.
- It takes size and weight from its parent; set a type class through className.
- Often placed with [thinking](thinking.md), [tool-call](tool-call.md), [loading-indicator](loading-indicator.md).

## When not to use

- Use [skeleton](skeleton.md) instead when a longer text or a block of content is loading and has a shape to hold.
- Use [progress](progress.md) instead when the wait is measured, so the amount done can be shown.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Props of `ShimmerText`

- `active`: `boolean`, default `true`. false shows the plain text without the band (the work is done). Reduced motion does the same.
- `children`: `string`, required. The words. A string, because the band repeats it.
- `className`: `string`. Extra classes on the root, e.g. a type role.

## Accessibility

- Screen readers read the text once; the band is aria-hidden.
- Reduced motion (app setting or OS) shows plain text with no band.

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
