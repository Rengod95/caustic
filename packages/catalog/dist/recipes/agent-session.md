# Agent session

> A coding or design session with an agent: past sessions, the live transcript and a review pane for what changed.

Recipe id: `agent-session`. Get a prompt for it with `npx @caustic-ui/cli prompt agent-session`.

## Regions

### start

Sessions grouped by day, with run status, plus the checkpoints of the session.

- Roles: `navigation.local`, `display.change`, `action.icon`
- Usually filled by: [side-panel](../components/side-panel.md), [nav-list](../components/nav-list.md), [timeline](../components/timeline.md), [icon-button](../components/icon-button.md)

### stage

A slim header over the transcript: session title, where it runs, its live status and options.

- Roles: `layout.structure`, `display.status`, `action.icon`
- Usually filled by: [chip](../components/chip.md), [icon-button](../components/icon-button.md), [menu](../components/menu.md)

### transcript

The exchange itself: messages, reasoning, tool calls, the plan, diffs and requests for approval.

- Roles: `agent.conversation`, `agent.plan`, `agent.request`, `display.code`
- Usually filled by: [scroll-area](../components/scroll-area.md), [message](../components/message.md), [thinking](../components/thinking.md), [tool-call](../components/tool-call.md), [activity-tree](../components/activity-tree.md), [agent-request](../components/agent-request.md), [choice-group](../components/choice-group.md), [code-diff](../components/code-diff.md)

### transcript

The prompt area pinned under the transcript: the composer with context chips.

- Roles: `agent.conversation`
- Usually filled by: [composer](../components/composer.md), [chip](../components/chip.md)

### end

Review of the agent work: preview, revisions, structural changes, policy findings, context use and model.

- Roles: `display.change`, `feedback.findings`, `agent.plan`, `input.pick`
- Usually filled by: [side-panel](../components/side-panel.md), [timeline](../components/timeline.md), [change-detail](../components/change-detail.md), [policy-findings](../components/policy-findings.md), [context-analytics](../components/context-analytics.md), [combobox](../components/combobox.md), [button](../components/button.md)

## Notes

- Keep the transcript in one centred column (about 42rem) so prose, tool calls and diffs share one reading line.
- Questions the agent asks inline use ChoiceGroup layout="answer"; approvals use AgentRequest, not a dialog.
- Hide the side panels at narrow widths before shrinking the transcript.
- Spatial profile (Product/Agent): T5 turns 32-48px, T4 panes 24px, T3 message padding 24px / inner 16px, T0 lockup 4px; cap prose at measure-prose (68ch).

Start from this layout and change it to fit the brief. Do not keep a region that the screen does not need.
