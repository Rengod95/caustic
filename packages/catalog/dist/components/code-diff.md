# CodeDiff

> Let a person review code the agent wrote as a unified diff with line numbers and Accept or Reject.

- Import: `import { CodeDiff, CodeDiffComment, CodeDiffHunk, CodeDiffLine, CodeDiffToken } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add code-diff`
- Id: `code-diff`, category agent
- Roles: `display.change`, `display.code`, also fits `agent.request`
- Placement: transcript, end, stage, overlay
- Also known as: patch, changes, unified diff, pull request, code review, changeset, added removed lines

## When to use

- Inside a hunk put removed lines before added ones; removed lines carry the old number, others the new one.
- Often placed with [tool-call](tool-call.md), [agent-request](agent-request.md), [message](message.md).

## When not to use

- Use [token-diff](token-diff.md) instead when the change is a set of token values rather than lines of code.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: outline*, ghost. Card emphasis. outline (default) = surface with the 1px inset edge (border.subtle); ghost = no fill and no edge. The card has no tone.
- `radius`: none, xs, sm, md*, lg, xl. Card corner radius (BlockRadius2: a container takes no full). Default md.
- `size`: xs, sm, md*, lg.

On `CodeDiffLine`:
- `kind`: context*, add, remove. CodeDiffLine kind. add = success wash with a + sign; remove = danger wash with a − sign.

On `CodeDiffToken`:
- `syntax`: keyword*, string, property, comment. CodeDiffToken kind.

## Props of `CodeDiff`

- `actions`: `boolean`, default `true`. CodeDiff: show Reject and Accept in the header. CodeDiffHunk: show them in the hunk header.
- `added`: `number`. Added line count for "+N". Derived from the lines when omitted.
- `aria-label`: `string`, required. Accessible name of the figure.
- `children`: `ReactNode`. CodeDiffLine elements.
- `filename`: `ReactNode`, required. File name.
- `removed`: `number`. Removed line count for "−N". Derived from the lines when omitted.

## Events

- `onAccept(MouseEvent<HTMLButtonElement, MouseEvent>)`: Accept is activated
- `onReject(MouseEvent<HTMLButtonElement, MouseEvent>)`: Reject is activated

On `CodeDiffHunk`:
- `onDecide("accepted" | "rejected")`: a hunk Reject or Accept is activated

On `CodeDiffLine`:
- `onComment()`: the add-comment button of a line is activated

## Parts

- `CodeDiffComment` (inside `CodeDiffHunk`). A review comment under a line, in the interface voice. Props: `author`.
- `CodeDiffHunk` (inside `CodeDiff`). One hunk of a diff: a header with the hunk's own Reject / Accept, then its lines (and comments). Props: `actions`, `children`, `decision`, `header`, `onDecide`.
- `CodeDiffLine` (inside `CodeDiffHunk`). One unified diff line: number, sign and content. Props: `children`, `commentLabel`, `kind`, `number`, `onComment`.
- `CodeDiffToken`. A syntax span inside a line. Syntax colours only; the diff tints never change. Props: `syntax`.

## Keyboard

- `Tab`: moves to Reject, then Accept; the body scrolls with the arrow keys when it has focus (tabindex 0 when it overflows)
- `Enter / Space`: activates the focused button

## Pointer and motion

- pressing Reject discards the realization; pressing Accept applies it (the caller records a checkpoint)

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Added and removed lines are told apart by the sign column text (+ / −), not by the wash alone; added and removed lines carry a visually hidden "added" / "removed" prefix for screen readers.
- Line numbers and the sign are not selectable (user-select none) so copied code is clean.
- Text on the added and removed washes passes 7:1. Syntax colours (syntax-*) and the sign colours (success-text, danger-text, semibold) pass 4.5:1 on both washes.
- The body is a pre; when it scrolls horizontally it is focusable (tabindex 0) with role="region" and the figure label.

## Example

Realization review:

```tsx
const lines = (kind?: CodeDiffKind, syntax?: CodeDiffSyntax) => (
  <>
    <CodeDiffLine number={12} {...defined({ kind })}>
      <T {...defined({ syntax })}>export function</T> PricingCard({'{ plan }'}) {'{'}
    </CodeDiffLine>
    <CodeDiffLine number={13} kind="remove">
      {'  '}
      <T syntax="keyword">return</T> &lt;Card <T syntax="property">radius</T>=
      <T syntax="string">"lg"</T> <T syntax="property">padding</T>=<T syntax="string">"6"</T>&gt;
    </CodeDiffLine>
    <CodeDiffLine number={14} kind="remove">
      {'    '}&lt;Price <T syntax="property">size</T>=<T syntax="string">"md"</T> /&gt;
    </CodeDiffLine>
    <CodeDiffLine number={13} kind="add">
      {'  '}
      <T syntax="keyword">return</T> &lt;Card <T syntax="property">radius</T>=
      <T syntax="string">"card"</T> <T syntax="property">padding</T>=<T syntax="string">"card"</T>
      &gt;
    </CodeDiffLine>
    <CodeDiffLine number={14} kind="add">
      {'    '}&lt;Price <T syntax="property">size</T>=<T syntax="string">"lg"</T>{' '}
      <T syntax="property">badge</T>={'{plan.badge}'} /&gt;
    </CodeDiffLine>
    <CodeDiffLine number={15} kind="add">
      {'    '}
      <T syntax="comment">{'{/* agent: tokens bound, no literals */}'}</T>
    </CodeDiffLine>
    <CodeDiffLine number={16}>
      {'    '}&lt;Features <T syntax="property">items</T>={'{plan.features}'} /&gt;
    </CodeDiffLine>
  </>
);

<CodeDiff aria-label="Changes to PricingCard.tsx" filename="PricingCard.tsx">
  {lines()}
</CodeDiff>
```

## Related

Built from [button](button.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `CodeDiffComment` in `CodeDiffHunk`, `CodeDiffHunk` in `CodeDiff`, `CodeDiffLine` in `CodeDiffHunk`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
