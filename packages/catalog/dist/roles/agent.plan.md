# agent.plan

> What an agent intends or did: plans, timelines, activity, checkpoints.

## Components

- [ActivityTree](../components/activity-tree.md): Show an agent run as its plan steps with each tool call nested under the step that made it.
- [Timeline](../components/timeline.md): A newest-first history on one spine: checkpoints, a revision to pick, or a feed of who did what.

## Also fits

- [ChangeDetail](../components/change-detail.md): List the changes in one revision: modified, added or deleted, on which layer or property, with the old and new values.
- [ContextAnalytics](../components/context-analytics.md): Show how much of the model context window a session uses, per round and by what fills it.
- [NavList](../components/nav-list.md): A sidebar column of nav items, canvas pages or agent sessions, with groups, counts and nesting.

## Used in recipes

- [Agent session](../recipes/agent-session.md)
- [Design to code](../recipes/design-to-code.md)

Compare the components before you pick one: read the "When not to use" list of each.
