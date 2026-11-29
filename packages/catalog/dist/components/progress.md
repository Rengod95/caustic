# Progress

> Show how far a known amount has gone: work that is running, or a measurement against a limit such as a budget or a quota.

- Import: `import { Progress } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add progress`
- Id: `progress`, category data
- Roles: `feedback.progress`, `display.metric`
- Placement: inline, toolbar, card, page, transcript
- Also known as: progress bar, gauge, meter, budget bar, quota, usage meter, limit, ring progress

## When to use

- Use kind="meter" for a measurement against a limit; pass high as 50% of max for a budget so half spent reads warning and the full budget reads danger.
- For work with no known amount use LoadingIndicator; never invent a number.
- The tone colours the bar only; keep the label and value as neutral text.
- Often placed with [button](button.md), [file-upload](file-upload.md), [alert](alert.md).

## When not to use

- Use [loading-indicator](loading-indicator.md) instead when the amount is unknown.
- Use [stepper](stepper.md) instead when the progress is a sequence of named steps.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `layout`: bar*, ring. Inner shape. bar = horizontal track (default); ring = compact arc for inline use.
- `tone`: neutral*, success, warning, danger, info. Status colour of the fill. neutral (default) is the ink: surface-inverse on a bar, the same ink arc on a ring. success = finished, warning = at risk, danger = failed, info = informational; each fills with its status solid.
- `variant`: solid*, subtle, soft, outline, ghost. Track emphasis: solid = fill-pressed track (a bar adds a 1px border-subtle edge); subtle = the soft track with a 1px edge in the tone (border for neutral); soft = the tone wash track (surface-muted for neutral); outline = the tone edge (bar) or edge track (ring), no fill; ghost = no track. The fill keeps the tone solid.
- `size`: xs, sm, md*, lg.

## Props of `Progress`

- `decorative`: `boolean`, default `false`. aria-hidden with no role; use inside a control that already says it is busy (e.g. a loading Button).
- `high`: `number`. Meter only: a value at or over this reads warning (a budget half spent: pass 50% of max).
- `kind`: `'progress' | 'meter'`. progress is work that is running (role progressbar). meter is a measurement against a limit (role meter): its tone follows low, high and max unless tone is set.
- `label`: `string`. Accessible name (aria-label); or use aria-labelledby.
- `low`: `number`. Meter only: a value at or under this reads warning (a quota that is running out).
- `max`: `number`, default `100`. Upper bound. With kind="meter", a value at or over max reads danger.
- `value`: `number`, required. Current amount, 0 to max. For an unknown amount use LoadingIndicator; never invent a number.
- `valueText`: `string`. Human text for the value (aria-valuetext), e.g. "6.2 of 10 hours". Pass it for a meter so the state is in words.

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Name every Progress (label or aria-labelledby); announce completion elsewhere.
- Colour alone never carries a meter tone: pass valueText that states the state in words when it matters (for example "9 of 10 hours, near limit").

## Examples

Progress ring:

```tsx
<div className="grid gap-16">
  <div className="flex flex-wrap items-center gap-16">
    <Progress layout="ring" label="Upload" value={64} size="xs" />
    <Progress layout="ring" label="Upload" value={64} size="sm" />
    <Progress layout="ring" label="Upload" value={64} />
    <Progress layout="ring" label="Upload" value={64} size="lg" />
    <Progress layout="ring" label="Upload" value={64} tone="info" />
    <Progress layout="ring" label="Upload" value={90} tone="success" />
  </div>
  <div className="flex flex-wrap items-center gap-16">
    <Progress layout="ring" label="Upload" value={64} variant="soft" tone="info" />
    <Progress layout="ring" label="Upload" value={64} variant="outline" tone="success" />
    <Progress layout="ring" label="Upload" value={64} variant="ghost" tone="danger" />
  </div>
</div>
```

Progress meter:

```tsx
<div className="grid w-240 gap-16">
  <Progress
    kind="meter"
    label="Budget"
    value={30}
    high={50}
    valueText="30 of 100, within budget"
  />
  <Progress
    kind="meter"
    label="Budget"
    value={60}
    high={50}
    valueText="60 of 100, over half"
  />
  <Progress kind="meter" label="Budget" value={100} high={50} valueText="100 of 100, spent" />
  <Progress
    kind="meter"
    label="Quota"
    value={8}
    low={10}
    size="sm"
    valueText="8 left, running out"
  />
</div>
```

## Related

Used by [file-upload](file-upload.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
