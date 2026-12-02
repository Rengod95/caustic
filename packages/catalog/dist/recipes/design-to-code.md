# Design to code

> An agent turns a frame into code: its phases, the rendered result against the design, and the code it wrote.

Recipe id: `design-to-code`. Get a prompt for it with `npx @caustic-ui/cli prompt design-to-code`.

## Regions

### transcript

The request and the agent’s progress, with tool calls as they run.

- Roles: `agent.conversation`, `agent.plan`, `feedback.progress`
- Usually filled by: [message](../components/message.md), [tool-call](../components/tool-call.md), [thinking](../components/thinking.md)

### stage

The design frame next to the rendered code, to judge fidelity.

- Roles: `canvas.surface`, `display.change`
- Usually filled by: [frame-label](../components/frame-label.md)

### end

The generated code as a diff the user accepts or rejects, and the accept action.

- Roles: `display.code`, `display.change`, `agent.request`
- Usually filled by: [side-panel](../components/side-panel.md), [code-diff](../components/code-diff.md), [agent-request](../components/agent-request.md)

## Notes

- Keep the accept action on the diff itself so the decision sits next to the code.
- Spatial profile (Product/Agent): T5 phases 32-48px, T4 panes 24px, T3 cards 24px / inner 16px, T0 lockup 4px; cap transcript prose at measure-prose (68ch).

Start from this layout and change it to fit the brief. Do not keep a region that the screen does not need.
