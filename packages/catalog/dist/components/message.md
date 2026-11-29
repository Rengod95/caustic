# Message

> One turn of the agent conversation: the person in a bubble, the agent in prose with a meta row to copy or retry.

- Import: `import { Message, MessageCode } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add message`
- Id: `message`, category agent
- Roles: `agent.conversation`, also fits `display.identity`
- Placement: transcript, end
- Also known as: chat bubble, reply, turn, chat message, response, assistant message, transcript

## When to use

- Place Thinking as its own component between the person message and the agent reply.
- Write inline code in agent prose with MessageCode so it takes the mono voice.
- Often placed with [thinking](thinking.md), [tool-call](tool-call.md), [composer](composer.md), [agent-request](agent-request.md).

## When not to use

- Use [canvas-comment](canvas-comment.md) instead when the remark belongs to a spot on the canvas rather than the conversation.
- Use [timeline](timeline.md) instead when the turns are a feed of who did what, not a conversation.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, soft*, subtle, outline. The shared look of the bubble. soft (default) = fill-pressed face, no edge; subtle = the soft face plus a 1px border edge; outline = no face and a 1px border-strong edge; solid = the ink face (surface-inverse) with text-inverse. ghost is not offered.
- `radius`: none, xs, sm, md*, lg, xl. Corner radius of the bubble. A container radius: full is not offered.
- `streaming`: true, false*.
- `size`: sm, md*, lg.

## Props of `Message`

- `children`: `ReactNode`, required. The text: paragraphs (<p>), inline text and <code>.
- `copyLabel`: `string`, default ``. aria-label of the copy button (e.g. "Copy"). Required whenever onCopy is given; no built-in default.
- `meta`: `ReactNode`. Summary text of the meta row; the row (and its mark) renders when this or an action handler is given.
- `retryLabel`: `string`, default ``. aria-label of the retry button (e.g. "Retry"). Required whenever onRetry is given; no built-in default.

## Events

- `onCopy()`: the copy IconButton is activated
- `onRetry()`: the retry IconButton is activated

## Parts

- `MessageCode` (inside `Message`). Inline code inside agent prose.

## Pointer and motion

- copy and retry are plain IconButtons; copy does not toggle a checkmark.

## Accessibility

- The copy and retry buttons are named by the copyLabel and retryLabel props; there is no built-in name. The example passes "Copy" and "Retry".
- The transcript container is the live region (role="log"); a streaming message sets aria-busy so only the finished text is announced, not every token.
- The DotOrb is aria-hidden; the summary text states who and the work done.

## Example

Messages and thinking:

```tsx
<div className="grid gap-12">
  <Message>Generate a dark variant of the theme. Keep the buttons recognizable.</Message>
  <Thinking defaultOpen>
    Dark surfaces need the text colour to flip. Moving the fill from surface-inverse to
    text-inverse keeps the contrast on the surface.
  </Thinking>
  <Message
    meta="Agent, 3 tool calls, 12s"
    onCopy={() => {}}
    onRetry={() => {}}
    copyLabel="Copy"
    retryLabel="Retry"
  >
    <p>
      I derived 14 tokens for dark. The fill moves from{' '}
      <MessageCode>surface-inverse</MessageCode> to <MessageCode>text-inverse</MessageCode>,
      so buttons stay recognizable and pass AA on every surface.
    </p>
  </Message>
</div>
```

## Related

Built from [icon-button](icon-button.md).

## What to check

- Place each part inside its parent: `MessageCode` in `Message`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
