# SystemRow

> Show something the system did in a chat transcript as one quiet line with a muted icon and at most one action.

- Import: `import { SystemRow } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add system-row`
- Id: `system-row`, category agent
- Roles: `agent.conversation`
- Placement: transcript
- Also known as: system message, event row, transcript event, signal, handover, notice line

## When to use

- Keep it to one line; the detail belongs in what the single action opens.
- Often placed with [message](message.md), [activity-tree](activity-tree.md).

## When not to use

- Use [message](message.md) instead when the line is spoken by a person or the agent.
- Use [alert](alert.md) instead when the notice needs attention and should stay visible above the transcript.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Props of `SystemRow`

- `actionLabel`: `ReactNode`. Label of the single action. Unset renders no action.
- `children`: `ReactNode`. The one line of text.
- `icon`: `ReactNode`. The glyph before the text (an icon element); drawn muted.

## Events

- `onAction()`: The action is pressed.

## Accessibility

- The line is plain text in reading order; the icon is decorative and never the only carrier of the meaning.

## Related

Built from [button](button.md).

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
