# Alert

> A message about the current context that stays on the page, inline in a card, panel or form.

- Import: `import { Alert } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add alert`
- Id: `alert`, category structure
- Roles: `feedback.inline`, also fits `display.status`, `agent.request`
- Placement: page, card, form, inspector
- Also known as: banner, callout, notice, message bar, inline message, warning

## When to use

- A dismissible alert needs dismissLabel; the dismiss button has no name otherwise.
- Often placed with [button](button.md), [card](card.md), [field](field.md).

## When not to use

- Use [toast](toast.md) instead when the message confirms an action and can go away on its own.
- Use [empty-state](empty-state.md) instead when the region has nothing in it yet and needs a way forward.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: outline*, subtle, soft, ghost. outline (the default) = the surface fill with a 1px status -edge border, text ink and the status icon; subtle = the status -wash fill with -text ink and a 1px status -edge (neutral: border), with soft buttons inside; soft = the status -wash fill with -text ink and no edge, and the buttons inside are soft buttons. The default is a bordered surface. Solid and ghost values are not offered.
- `tone`: neutral, success, warning, danger, info*. Status. Sets the edge (-edge), the icon colour, and on soft the wash fill and -text ink. neutral uses border-strong, text-tertiary and surface-muted.
- `size`: xs, sm, md*, lg.

## Props of `Alert`

- `action`: `ReactNode`. Free action content (e.g. a Button xs), rendered after actions. The alert provides a tone scope (ToneScopeContext): a Button or IconButton without tone takes the alert tone. Popover, Menu and Dialog content opened from it reset the scope.
- `actions`: `AlertAction[]`. AlertAction = { label: ReactNode; onClick?: () => void; href?: string; primary?: boolean }. One or two actions the alert draws in its tone (Button xs): primary = tone solid (e.g. Upgrade), the others tone soft (e.g. Learn more). href renders a link.
- `children`: `ReactNode`. The message.
- `dismissible`: `boolean`, default `false`. Shows the dismiss button. The alert does not hide itself; your code removes it in onDismiss.
- `dismissLabel`: `string`. aria-label of the dismiss button (e.g. "Dismiss"). Required whenever dismissible is true; no built-in default. Optional in the type only because it is unused when dismissible is false.
- `icon`: `ReactNode`. Replaces the default tone icon.

## Events

- `onDismiss()`: the dismiss button is activated

## Keyboard

- `Enter`: activates a focused action or dismiss button
- `Space`: activates a focused action or dismiss button

## Pointer and motion

- clicking dismiss calls onDismiss

## Accessibility

- Info, success and warning render role="status" (polite); danger renders role="alert" (assertive).
- The tone is carried by the message text, not by color alone; the icon is aria-hidden.
- The message uses the text ink on the surface (default) or the status -text on its -wash (soft and subtle); the status icon is the 3 : 1 mark. Actions from the actions prop are Buttons in the alert tone (solid / soft keep their own text contrast); controls without a tone in the free action content and the dismiss button take the alert tone through the tone scope.

## Examples

Alert tones:

```tsx
<>
  <Alert tone="info">Theme changes apply to all 3 themes.</Alert>
  <Alert tone="success">
    <b>Published v2.4.</b> 42 pairs still meet AA.
  </Alert>
  <Alert tone="warning">
    <b>2 tokens fail AA in dark.</b> text/tertiary on surface is 3.9 to 1.
  </Alert>
  <Alert tone="danger">
    <b>Export failed.</b> The token file could not be written.
  </Alert>
</>
```

Alert notice:

```tsx
<>
  <Alert tone="info" dismissible dismissLabel="Dismiss" actions={[{ label: 'Open review' }]}>
    <b>2 plugins are waiting for review.</b> They do not run until you approve them.{' '}
    <IconButton size="xs" variant="ghost" label="Why do they wait?">
      <Info aria-hidden />
    </IconButton>
  </Alert>
  <Alert
    tone="warning"
    actions={[{ label: 'Try again' }, { label: 'Start in safe mode', primary: true }]}
  >
    <b>The app failed to start 3 times.</b> Start in safe mode to turn plugins off and find
    the cause.
  </Alert>
</>
```

More examples: Alert ghost; Alert dismissible; Feedback. Read them with `npx @caustic-ui/cli show alert --depth full`.

## Related

Built from [button](button.md), [icon-button](icon-button.md).

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
