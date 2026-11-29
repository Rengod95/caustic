# PolicyFindings

> The result of a policy or lint check: counts of errors, warnings and passes, then one row per finding with its action.

- Import: `import { PolicyFindings, PolicyFindingsSummary, PolicyFindingsList, PolicyFindingsItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add policy-findings`
- Id: `policy-findings`, category inspector
- Roles: `feedback.findings`, also fits `agent.suggestion`, `collection.list`, `feedback.inline`
- Placement: end, page, card, transcript
- Also known as: lint, audit, design linter, violations, rule check, issues, problems, validation report

## When to use

- Give the Fix action only to findings an agent can repair; the rest get a quiet Show or Migrate.
- List violations first and passes last.
- PolicyFindingsSummary and PolicyFindingsList are separate parts: render only the counts, only the list, or both inside PolicyFindings.
- Often placed with [alert](alert.md), [chip](chip.md).

## When not to use

- Use [alert](alert.md) instead when there is a single message rather than a list of findings.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

On `PolicyFindingsItem`:
- `severity`: error*, warning, pass. Row prop (PolicyFindingsItem). Finding severity: the colour of the severity line (danger, warning, success solid) and the hidden word.

## Props of `PolicyFindings`

- `aria-label`: `string`. PolicyFindingsList prop. Accessible name of the findings list.
- `title`: `string`. PolicyFindingsItem prop. Finding title.

## Parts

- `PolicyFindingsSummary` (inside `PolicyFindings`). The counts of errors, warnings and passes as three chips. Props: `counts`.
- `PolicyFindingsList` (inside `PolicyFindings`). The findings, one PolicyFindingsItem per row. Size steps every row; the rows enter with a stagger by their index. Props: `children`, `size`.
- `PolicyFindingsItem`. One finding: a severity mark, the title with where it happens, and an optional action. Props: `action`, `location`, `severity`, `title`.

## Keyboard

- `Tab`: moves through the action buttons in row order (rows are not focusable)
- `Enter / Space`: activates the action

## Pointer and motion

- Fix asks the agent to repair the finding. Show selects and reveals it. Migrate replaces a deprecated token. Your code handles the click on each action button

## Accessibility

- A list of findings; the severity is a visually hidden word before the title, so the line colour is redundant ("Error: Literal color in a component").
- The summary chips state the number in text ("1 error"); their tint is redundant.
- Each action button needs a name that includes its target when several look alike: aria-label "Fix: Literal color in a component".
- The chip text keeps 4.5:1 on its soft fill in both themes. The severity line is decorative (the hidden word carries it).

## Examples

Policy findings:

```tsx
const counts = { errors: 1, warnings: 2, passes: 38 };

const findings = (severity?: PolicyFindingsItemProps['severity']) => (
  <>
    <PolicyFindingsItem
      severity={severity}
      title="Literal color in a component"
      location="Button / Ghost › hover › fill"
      action={
        <Button variant="soft" size="xs" aria-label="Fix: Literal color in a component">
          Fix
        </Button>
      }
    />
    <PolicyFindingsItem
      severity="warning"
      title="Radius not concentric"
      location="Card › Media, 16 inside 12"
      action={
        <Button tone="neutral" variant="soft" size="xs" aria-label="Show: Radius not concentric">
          Show
        </Button>
      }
    />
    <PolicyFindingsItem
      severity="warning"
      title="Deprecated token in use"
      location="color/brand/legacy × 4"
      action={
        <Button
          tone="neutral"
          variant="soft"
          size="xs"
          aria-label="Migrate: Deprecated token in use"
        >
          Migrate
        </Button>
      }
    />
    <PolicyFindingsItem severity="pass" title="All text meets AA" location="42 pairs, 3 themes" />
  </>
);

<PolicyFindings>
  <PolicyFindingsSummary counts={counts} />
  <PolicyFindingsList aria-label="Policy findings">{findings()}</PolicyFindingsList>
</PolicyFindings>
```

Policy findings parts:

```tsx
const counts = { errors: 1, warnings: 2, passes: 38 };

const findings = (severity?: PolicyFindingsItemProps['severity']) => (
  <>
    <PolicyFindingsItem
      severity={severity}
      title="Literal color in a component"
      location="Button / Ghost › hover › fill"
      action={
        <Button variant="soft" size="xs" aria-label="Fix: Literal color in a component">
          Fix
        </Button>
      }
    />
    <PolicyFindingsItem
      severity="warning"
      title="Radius not concentric"
      location="Card › Media, 16 inside 12"
      action={
        <Button tone="neutral" variant="soft" size="xs" aria-label="Show: Radius not concentric">
          Show
        </Button>
      }
    />
    <PolicyFindingsItem
      severity="warning"
      title="Deprecated token in use"
      location="color/brand/legacy × 4"
      action={
        <Button
          tone="neutral"
          variant="soft"
          size="xs"
          aria-label="Migrate: Deprecated token in use"
        >
          Migrate
        </Button>
      }
    />
    <PolicyFindingsItem severity="pass" title="All text meets AA" location="42 pairs, 3 themes" />
  </>
);

<div className="grid gap-24">
  <PolicyFindingsSummary counts={counts} />
  <PolicyFindingsList aria-label="Findings without the summary">
    {findings()}
  </PolicyFindingsList>
</div>
```

## Related

Built from [chip](chip.md).

## What to check

- Place each part inside its parent: `PolicyFindingsSummary` in `PolicyFindings`, `PolicyFindingsList` in `PolicyFindings`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
