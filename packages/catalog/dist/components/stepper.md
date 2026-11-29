# Stepper

> Show progress through a sequence of steps, such as a wizard or onboarding.

- Import: `import { Stepper, StepperCount, StepperHeader, StepperTitle } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add stepper`
- Id: `stepper`, category navigation
- Roles: `navigation.steps`, also fits `feedback.progress`
- Placement: page, overlay, card, transcript, end
- Also known as: steps, wizard, step indicator, progress steps, onboarding

## When to use

- It only shows progress; pair it with buttons or tabs for moving between steps.
- Pass live to show the app's own working mark on the current step; that mark moves only while the step is busy.
- Often placed with [dialog](dialog.md), [button](button.md), [card](card.md), [progress](progress.md).

## When not to use

- Use [activity-tree](activity-tree.md) instead when it is the live run of the agent, with its tool calls under each step.
- Use [tabs](tabs.md) instead when the user moves freely between sections in any order.
- Use [timeline](timeline.md) instead when it records what already happened, newest first.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `stepGap`: auto*, none, xs, sm, md, lg, xl.
- `orientation`: horizontal*, vertical. Equal columns with the rail over the heads, or a column with the rail down the start edge.
- `size`: xs, sm, md*, lg.

## Props of `Stepper`

- `children`: `ReactNode`. A custom header built from StepperHeader, StepperTitle and StepperCount; replaces the one title renders. Point aria-labelledby at the title.
- `countLabel`: `(done: number, total: number) => string`. Text of the count (e.g. (d, t) => `${d} of ${t}`). Supplied by the consumer so it can be translated and pluralized; no built-in default.
- `live`: `(moving: boolean) => ReactNode`. The live mark of the current step, drawn in a box as wide as the size's live mark (12 to 20px): e.g. the app's own thinking orbs, so the stepper and the rest of the app share one "working" mark. Called with whether the step is busy. Without it the default particles.
- `statusLabels`: `Partial<Record<StepperStatus, string>>`. Visually hidden status word read with each step (e.g. "Done", "In progress", "To do", "Failed", "Skipped"). Without it the steps keep "completed" / "failed" / "skipped" on those states.
- `steps`: `StepperStep[]`, required. The steps in order. status overrides the value index for that step; busy marks the current step as working (its live mark moves, a glint runs through its grooves).
- `title`: `ReactNode`. Heading of the steps: renders StepperHeader with StepperTitle (and StepperCount when countLabel is set) and names the root group.
- `value`: `number`, default `0`. Current step, 1-based, for steps without a status. Earlier steps are done, later ones upcoming. 0 = none started. State probes: checked = first item done (value 2), selected = first item current (value 1), unchecked = first item upcoming (value 0).

## Events

- `onStepClick(number)`: a pressable step is pressed

## Parts

- `StepperCount` (inside `StepperHeader`). "3 of 6": done steps over all steps.
- `StepperHeader`. The title row of the steps.
- `StepperTitle` (inside `StepperHeader`). The name of the steps; give it an id and point the Stepper's aria-labelledby at it.

## Pointer and motion

- not interactive

## Accessibility

- The current item has aria-current="step".
- Colour is never the only cue: done shows a check, current the live mark and semibold weight, todo the two-digit index, failed a cross, skipped a dash and a strike-through; the rail repeats it in shape (failed light stops a third in, skipped grooves are half as many and short).
- Busy: the current item has aria-busy="true"; the motion (the glint through the grooves, the particles) stops under reduced motion and the marks keep their still shape.
- Narrow horizontal row: the labels the row hides stay in the accessibility tree (visually hidden).
- Each mark carries a visually hidden status word (statusLabels, else "completed" / "failed" / "skipped"); the rail, glyphs, index and live mark are aria-hidden.
- With a header the root is role="group" named by the title (aria-labelledby).

## Examples

Stepper:

```tsx
const horizontal = [
  { label: 'Brief', description: 'Done' },
  { label: 'Theme', description: 'Harbor' },
  { label: 'Screens', description: 'In progress' },
  { label: 'Review', description: 'Next' },
];

const vertical = [
  { label: 'Connect a provider', description: 'Provider connected.' },
  {
    label: 'Pick a starting theme',
    description: 'Choose from 128 themes or generate one from a prompt.',
  },
  {
    label: 'Describe your first screen',
    description: 'The agent drafts it; you review every change.',
  },
];

<>
  <Stepper value={3} steps={horizontal} />
  <Stepper orientation="vertical" value={2} steps={vertical} />
</>
```

Stepper sizes:

```tsx
const horizontal = [
  { label: 'Brief', description: 'Done' },
  { label: 'Theme', description: 'Harbor' },
  { label: 'Screens', description: 'In progress' },
  { label: 'Review', description: 'Next' },
];

const vertical = [
  { label: 'Connect a provider', description: 'Provider connected.' },
  {
    label: 'Pick a starting theme',
    description: 'Choose from 128 themes or generate one from a prompt.',
  },
  {
    label: 'Describe your first screen',
    description: 'The agent drafts it; you review every change.',
  },
];

const sizes = ['xs', 'sm', 'md', 'lg'] as const;

<div className="grid gap-24">
  {sizes.map((size) => (
    <Stepper key={size} size={size} value={3} steps={horizontal} />
  ))}
  <div className="flex flex-wrap items-start gap-32">
    {sizes.map((size) => (
      <Stepper
        key={size}
        size={size}
        orientation="vertical"
        value={2}
        steps={vertical.slice(0, 2)}
        className="w-240"
      />
    ))}
  </div>
</div>
```

More examples: Stepper gap. Read them with `npx @caustic-ui/cli show stepper --depth full`.

## What to check

- Place each part inside its parent: `StepperCount` in `StepperHeader`, `StepperTitle` in `StepperHeader`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
