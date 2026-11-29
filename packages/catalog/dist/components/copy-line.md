# CopyLine

> Text the person copies in one go: a command, a URL or a key name on one line, or a block of code.

- Import: `import { CopyLine, CodeBlock } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add copy-line`
- Id: `copy-line`, category form
- Roles: `display.code`, also fits `display.data`
- Placement: form, card, transcript, inline
- Also known as: clipboard, copy button, code block, snippet, monospace, copy to clipboard, code well, terminal line, config block, copy text

## When to use

- Use CodeBlock for config or several lines of output; it scrolls past maxHeight and keeps the copy button in view.
- onCopy runs with the text on every copy, and the text also goes to the clipboard where the API is available.
- Pass a translated copiedLabel: it names the button after a copy and is the text the status region announces.
- Often placed with [list-description](list-description.md), [field](field.md), [button](button.md), [alert](alert.md), [card](card.md).

## When not to use

- Use [input](input.md) instead when the value is edited or selected around, not only copied in one go.
- Use [kbd](kbd.md) instead when the text is a key or a shortcut the person presses, not text to copy.
- Use [code-diff](code-diff.md) instead when the lines show a change to review rather than text to copy.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: subtle, soft*, outline, ghost. Well emphasis, strongest first. subtle = the sunken well with a 1px inside border (neutral: border). soft (default) = the sunken well, no edge. outline = the surface with a 1px inside border. ghost = no face and no edge, the text sits on the page. There is no solid: an ink well would hide the mono text. Both components take it.
- `radius`: none, xs, sm, md*, lg, xl, full. Corner radius of the well (a container takes no full corner). CopyLine also accepts full, because it is a single piece: a pill. CodeBlock takes the block set only.
- `size`: xs, sm, md*, lg.

## Props of `CopyLine`

- `aria-label`: `string`. CodeBlock prop. Accessible name of the scroll region that holds the code.
- `copiedLabel`: `string`, default `Copied`. Accessible name of the copy button after a copy, and the text the live region announces. The copied state lasts 1.5 seconds.
- `copyLabel`: `string`, default `Copy`. Accessible name of the copy button before a copy.
- `text`: `string`, required. The text shown and copied. CopyLine: one line that never wraps. CodeBlock: several lines.

## Events

- `onCopy(string)`: the copy button is activated; the argument is the text. The component also writes the text to the clipboard when the API is available.

## Keyboard

- `Tab`: moves to the copy button; a scrollable text or code area is also a tab stop, so its content can be scrolled with the arrow keys
- `Enter / Space`: activates the focused copy button and reports onCopy

## Pointer and motion

- pressing the copy button copies the text and reports onCopy; the icon turns to Check and the label to copiedLabel for 1.5 seconds

## Accessibility

- The copy button is an IconButton with aria-label copyLabel; after a copy it reads copiedLabel. Its icon is aria-hidden.
- The status span is a role status live region. It holds copiedLabel while the copied state lasts, so a screen reader announces the copy once.
- A scrollable text or code area takes focus (tabIndex 0). CodeBlock names its scroll region with aria-label (default Code), because role region needs a name.
- The copy button is 24px (IconButton xs), which meets minHit. The well is at least 32px high.

## Related

Built from [icon-button](icon-button.md).

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
