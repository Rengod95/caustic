# Thinking

> Show the agent reasoning as one quiet line that opens into the thought, with a moving orb and a shimmering word while the agent is still thinking.

- Import: `import { Thinking } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add thinking`
- Id: `thinking`, category agent
- Roles: `agent.conversation`, `feedback.progress`, also fits `layout.container`
- Placement: transcript
- Also known as: reasoning, chain of thought, thoughts, scratchpad, deliberation, working

## When to use

- Switch to status="done" as soon as the thought ends, so nothing finished moves.
- Often placed with [message](message.md), [tool-call](tool-call.md).

## When not to use

- Use [tool-call](tool-call.md) instead when the agent is running a tool rather than reasoning.
- Use [accordion](accordion.md) instead when the collapsible text is ordinary content, not agent reasoning.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Props of `Thinking`

- `children`: `string`. The thought text. Without it the line cannot be opened.
- `defaultOpen`: `boolean`, default `false`. Uncontrolled initial state.
- `label`: `string`, default `Thinking`. The word of the head.
- `open`: `boolean`. Controlled open state.
- `status`: `'thinking' | 'done'`, default `done`. thinking moves the orb and shimmers the word.

## Events

- `onOpenChange(boolean)`: the head is pressed

## Keyboard

- `Enter`: toggles the thought
- `Space`: toggles the thought

## Pointer and motion

- pressing the head toggles the thought

## Accessibility

- The head is a disclosure button; a closed body is inert and aria-hidden.
- The orb and chevron are aria-hidden; the word is the name.

## Example

States:

```tsx
const thought =
  'Dark surfaces need a lighter accent step to hold contrast.\nMoving accent/solid from 600 to 400 keeps the hue and passes on surface.';

<div className="grid w-420 max-w-full gap-8">
  <Thinking status="thinking" />
  <Thinking status="thinking" label="Thinking">
    {thought}
  </Thinking>
  <Thinking>{thought}</Thinking>
  <Thinking defaultOpen>{thought}</Thinking>
</div>
```

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
