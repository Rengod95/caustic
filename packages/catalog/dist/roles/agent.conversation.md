# agent.conversation

> The exchange with an agent: messages, the composer, thinking, tool calls.

## Components

- [Composer](../components/composer.md): The box where a person writes to the agent: attachments inside the box above the text, attach, footer chips (model, effort) and send or stop.
- [Message](../components/message.md): One turn of the agent conversation: the person in a bubble, the agent in prose with a meta row to copy or retry.
- [SystemRow](../components/system-row.md): Show something the system did in a chat transcript as one quiet line with a muted icon and at most one action.
- [Thinking](../components/thinking.md): Show the agent reasoning as one quiet line that opens into the thought, with a moving orb and a shimmering word while the agent is still thinking.
- [ToolCall](../components/tool-call.md): One tool the agent ran, shown in the transcript as a single quiet line: running, waiting, done, failed or blocked, opening to its result.

## Also fits

- [CanvasComment](../components/canvas-comment.md): A comment pinned to a spot on the canvas, by a person or the agent, that opens into a speech bubble.
- [ShimmerText](../components/shimmer-text.md): Quiet text with a light band sweeping across it, for the live verb beside a working indicator.
- [SidePanel](../components/side-panel.md): The frame of a side region: a header, a scrolling body and a footer, with resize and collapse.

## Used in recipes

- [Agent session](../recipes/agent-session.md)
- [Design to code](../recipes/design-to-code.md)

Compare the components before you pick one: read the "When not to use" list of each.
