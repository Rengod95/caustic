# ToolCall

> One tool the agent ran, shown in the transcript as a single quiet line: running, waiting, done, failed or blocked, opening to its result.

- Import: `import { ToolCall, ToolCallOutput } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add tool-call`
- Id: `tool-call`, category agent
- Roles: `agent.conversation`, `feedback.progress`, also fits `display.code`, `display.status`
- Placement: transcript, end
- Also known as: function call, tool use, action, step, command run, api call

## When to use

- Put the elapsed time in statusLabel while running. Each status has its own bare icon (spinner, clock, check, stop bars), no chip.
- Put the result (a diff, ToolCallOutput, the failure detail) in children to make the row open.
- Often placed with [message](message.md), [thinking](thinking.md), [code-diff](code-diff.md), [activity-tree](activity-tree.md).

## When not to use

- Use [activity-tree](activity-tree.md) instead when many calls are grouped under the plan steps that made them.
- Use [progress](progress.md) instead when the work is not an agent tool, just a running task.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `status`: running, waiting, done*, failed, blocked. The state of the call. Each has its own bare icon.

## Props of `ToolCall`

- `children`: `ReactNode`. The result. With it the row opens it.
- `defaultOpen`: `boolean`, default `false`. Uncontrolled initial state.
- `icon`: `ReactNode`. The tool glyph, 14px.
- `meta`: `ReactNode`. Text after the target: a diff count, an exit code, a duration.
- `open`: `boolean`. Controlled open state.
- `statusLabel`: `string`. Text beside the status icon: elapsed time while running or waiting; the reason when failed or blocked (required for those).
- `target`: `string`. A path, a command or a short text.
- `targetKind`: `'text' | 'path' | 'command'`, default `text`. How the target is drawn.
- `verb`: `string`, required. What the tool does, one word.

## Events

- `onOpenChange(boolean)`: the row is pressed

## Parts

- `ToolCallOutput` (inside `ToolCall`). The raw output of a call, for the result of a ToolCall. Props: `failed`.

## Keyboard

- `Enter`: toggles the result
- `Space`: toggles the result

## Pointer and motion

- pressing the row toggles the result when there is one

## Accessibility

- The row label is "verb, target, status text"; the status icon and the glyph are aria-hidden.
- A row with a result is a disclosure button with aria-expanded.

## Examples

States:

```tsx
<div className="grid w-480 max-w-full gap-2">
  <ToolCall
    icon={<FileText />}
    verb="Read"
    target="packages/react/src/components/composer/composer.tsx"
    targetKind="path"
  />
  <ToolCall
    icon={<SquarePen />}
    verb="Edit"
    target="tokens.mjs"
    targetKind="path"
    meta="+12 -3"
  >
    <ToolCallOutput>{'- radius: 12\n+ radius: 14'}</ToolCallOutput>
  </ToolCall>
  <ToolCall
    icon={<Terminal />}
    verb="Run"
    target="pnpm build"
    targetKind="command"
    status="running"
    statusLabel="12s"
  />
  <ToolCall
    icon={<Globe />}
    verb="Fetch"
    target="docs.example.com"
    status="waiting"
    statusLabel="Waiting"
  />
  <ToolCall
    icon={<Terminal />}
    verb="Run"
    target="rm -rf dist"
    targetKind="command"
    status="blocked"
    statusLabel="Denied"
  />
  <ToolCall
    icon={<Terminal />}
    verb="Run"
    target="pnpm test"
    targetKind="command"
    status="failed"
    statusLabel="Failed"
    defaultOpen
  >
    <ToolCallOutput failed>{'FAIL  composer.test\nExpected 84, received 96'}</ToolCallOutput>
  </ToolCall>
</div>
```

Statuses:

```tsx
<div className="grid w-480 max-w-full gap-2">
  <ToolCall icon={<Terminal />} verb="Run" target="running, no label" status="running" />
  <ToolCall icon={<Terminal />} verb="Run" target="waiting, no label" status="waiting" />
  <ToolCall icon={<Terminal />} verb="Run" target="done" status="done" />
  <ToolCall icon={<Terminal />} verb="Run" target="failed, no label" status="failed" />
  <ToolCall icon={<Terminal />} verb="Run" target="blocked, no label" status="blocked" />
</div>
```

More examples: Overflow. Read them with `npx @caustic-ui/cli show tool-call --depth full`.

## What to check

- Place each part inside its parent: `ToolCallOutput` in `ToolCall`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
