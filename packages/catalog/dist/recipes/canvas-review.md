# Canvas review

> Review a design change on the canvas: before and after, comments, where the agent worked, and the findings.

Recipe id: `canvas-review`. Get a prompt for it with `npx @caustic-ui/cli prompt canvas-review`.

## Regions

### canvas

The frames under review, with comment pins and the selection over what changed.

- Roles: `canvas.surface`, `canvas.annotation`
- Usually filled by: [frame-label](../components/frame-label.md), [canvas-comment](../components/canvas-comment.md), [canvas-selection](../components/canvas-selection.md)

### stage

A before and after comparison of one frame, side by side or with a split divider.

- Roles: `canvas.surface`, `display.change`
- Usually filled by: [segmented-control](../components/segmented-control.md)

### overlay

Floating review tools: comment, compare, zoom.

- Roles: `canvas.control`
- Usually filled by: [floating-bar](../components/floating-bar.md), [number-stepper](../components/number-stepper.md), [tooltip](../components/tooltip.md)

### end

What changed and what to decide: structural and token changes, policy and contrast findings, the approval.

- Roles: `display.change`, `display.token`, `feedback.findings`, `agent.request`
- Usually filled by: [side-panel](../components/side-panel.md), [change-detail](../components/change-detail.md), [token-diff](../components/token-diff.md), [policy-findings](../components/policy-findings.md), [reading-order](../components/reading-order.md), [agent-request](../components/agent-request.md)

## Notes

- Token changes read best in TokenDiff; line-level code changes belong in CodeDiff.
- Approve or reject through AgentRequest in the panel, close to the findings it depends on.
- Spatial profile (Compact/Inspector): T5 panel bands 24-32px, T4 groups 16px, T3 cards 12-16px, T0 lockup 2px; use data-density="compact" for tool chrome.

Start from this layout and change it to fit the brief. Do not keep a region that the screen does not need.
