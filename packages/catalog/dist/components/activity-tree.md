# ActivityTree

> Show an agent run as its plan steps with each tool call nested under the step that made it.

- Import: `import { ActivityTree } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add activity-tree`
- Id: `activity-tree`, category agent
- Roles: `agent.plan`, `collection.tree`, also fits `feedback.progress`, `display.data`
- Placement: end, transcript, card
- Also known as: run log, trace, execution tree, task tree, agent steps, worker status

## When to use

- Pass nodes in run order; a call that matches no step stays where it ran and reads as unassigned.
- Only live work shimmers, so a finished run shows no active step and no worker line.
- Often placed with [tool-call](tool-call.md), [message](message.md), [timeline](timeline.md).

## When not to use

- Use [stepper](stepper.md) instead when people only need the steps and their progress, not the calls behind them.
- Use [tool-call](tool-call.md) instead when one call is shown on its own in the transcript, with its result.
- Use [timeline](timeline.md) instead when the view is a history of finished checkpoints or revisions.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: subtle, soft, outline, ghost*. ghost (default) = the bare tree, no box. soft = the surface.muted fill, 12px padding. subtle = the soft face plus a 1px inside border; use it when the box needs its edge. outline = no fill, a 1px border edge. The rows keep their own text colours. The tree has no tone. solid is not offered: a tree box is a tint or an edge, never a solid face.
- `radius`: none, xs, sm, md*, lg, xl. Box corner radius (BlockRadius2: a container takes no full). Default md. It shows on a boxed variant; a bare tree has no box.
- `gap`: auto*, none, xs, sm, md, lg, xl. Space between the rows. auto keeps the rows flush; a token sets it: none 0, xs 4, sm 8, md 12, lg 16, xl 24. Calls under a step are rows too.
- `size`: xs, sm, md*, lg.

## Props of `ActivityTree`

- `aria-label`: `string`, default `Agent activity`. Accessible name.
- `bare`: `boolean`, default `false`. Drops the box whatever variant says (the ghost look), for use inside a well or panel that already draws one.
- `failedLabel`: `string`, default `Failed`. Visually hidden status word before a failed step or call.
- `nodes`: `ActivityNode[]`, required. In order: { id; kind: "step" | "call"; label: ReactNode (step text, or call "name: argument"); meta?: ReactNode; status?: "done" | "active" | "failed" | "pending" | "skipped" (steps); collapsible?: boolean, defaultOpen?: boolean (default true), onOpenChange?: (open: boolean) => void (steps: fold the calls that follow); running?: boolean (calls); failed?: boolean (calls); unassigned?: boolean (calls) }. Calls follow the step they belong to; an unassigned call sits in run order with the others.
- `pendingLabel`: `string`, default `Pending`. Visually hidden status word before a pending step.
- `skippedLabel`: `string`, default `Skipped`. Visually hidden status word before a skipped step.
- `worker`: `{ name: ReactNode; meta?: ReactNode }`. Shows the worker line.

## Keyboard

- `Enter / Space`: on a focused toggle: folds or opens the step

## Pointer and motion

- read-only unless a step is collapsible: only its toggle button is focusable and folds the calls that follow the step; other rows are not focusable

## Accessibility

- A flat list: call rows carry data-depth="1" and follow their step, and a visually hidden "Tool call" prefix names the row kind.
- Status is text or a glyph, never colour alone: check for done, the working DotOrb plus the medium label for active, the word "running", the help glyph plus the word "Unassigned".
- The tree is not a live region by itself; the transcript announces progress. aria-busy is set while a step is active.
- A collapsible step exposes aria-expanded on its toggle button; pending and skipped are an empty circle or a minus plus a hidden word (pendingLabel, skippedLabel), never colour alone.
- Reduced motion stops the DotOrb and the row rise.

## Examples

Activity tree:

```tsx
const nodes: ActivityNode[] = [
  { id: 's1', kind: 'step', status: 'done', label: 'Read theme tokens' },
  { id: 'c1', kind: 'call', label: 'read_tokens: theme/harbor', meta: '128' },
  { id: 's2', kind: 'step', status: 'done', label: 'Audit contrast' },
  { id: 'c2', kind: 'call', label: 'audit_contrast: 42 pairs', meta: '0 fail' },
  { id: 's3', kind: 'step', status: 'active', label: 'Apply spacing and radius', meta: 'step 3' },
  { id: 'c3', kind: 'call', running: true, label: 'edit_layers: Pricing / Team', meta: 'running' },
  {
    id: 'c4',
    kind: 'call',
    unassigned: true,
    label: 'screenshot_frame: Checkout',
    meta: 'Unassigned',
  },
];

const worker = { name: 'Worker: canvas-editor', meta: 'round 4' };

<ActivityTree nodes={nodes} worker={worker} />
```

Activity tree failed:

```tsx
const nodes: ActivityNode[] = [
  { id: 's1', kind: 'step', status: 'done', label: 'Read theme tokens' },
  { id: 'c1', kind: 'call', label: 'read_tokens: theme/harbor', meta: '128' },
  { id: 's2', kind: 'step', status: 'done', label: 'Audit contrast' },
  { id: 'c2', kind: 'call', label: 'audit_contrast: 42 pairs', meta: '0 fail' },
  { id: 's3', kind: 'step', status: 'active', label: 'Apply spacing and radius', meta: 'step 3' },
  { id: 'c3', kind: 'call', running: true, label: 'edit_layers: Pricing / Team', meta: 'running' },
  {
    id: 'c4',
    kind: 'call',
    unassigned: true,
    label: 'screenshot_frame: Checkout',
    meta: 'Unassigned',
  },
];

const failedNodes: ActivityNode[] = [
  { id: 's1', kind: 'step', status: 'done', label: 'Read theme tokens' },
  { id: 'f1', kind: 'step', status: 'failed', label: 'Apply spacing and radius' },
  {
    id: 'fc1',
    kind: 'call',
    failed: true,
    label: 'edit_layers: Pricing / Team',
    meta: 'timed out',
  },
];

const worker = { name: 'Worker: canvas-editor', meta: 'round 4' };

<ActivityTree nodes={failedNodes} worker={worker} />
```

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
