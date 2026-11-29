# Caption

> One or two sentences of description under a section title or beside a control, muted for hints and meta.

- Import: `import { Caption } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add caption`
- Id: `caption`, category primitive
- Roles: `layout.form`, `layout.structure`, also fits `feedback.inline`
- Placement: form, page, card, inspector, inline
- Also known as: helper text, subtitle, footnote, help text, muted text, secondary text, meta text, paragraph, body text

## When to use

- Keep the default colour for what a control does; set muted for a count, a timestamp or a format hint.
- Pass maxWidth to hold a long description near 60 characters; leave it off a one-line label.
- For error text that appears after an action fails, pass role="alert"; it keeps the same caption colour.
- Often placed with [field](field.md), [settings-list](settings-list.md), [switch](switch.md), [number-field](number-field.md).

## When not to use

- Use [section-header](section-header.md) instead when the text is a section title rather than a sentence under one.
- Use [alert](alert.md) instead when the message is a result or a problem that needs its own box and an icon.
- Use [tooltip](tooltip.md) instead when the help belongs behind an icon and shows on demand instead of taking room on the page.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `muted`: true, false*.
- `maxWidth`: true, false*.
- `size`: sm, md*.

## Props of `Caption`

- `as`: `'p' | 'div' | 'span'`, default `p`. Element to render. Default p.
- `children`: `ReactNode`. The text: one or two sentences.
- `role`: `AriaRole`. Passes through to the element. role="alert" for error text that appears after an action; it follows the same colour rule.

## Example

Captions:

```tsx
<div className="grid justify-items-start gap-gap-xs">
  <span className="text-body font-semibold text-text">Sync</span>
  <Caption>Keeps this workspace in step with the server.</Caption>
  <Caption size="sm">Last synced two minutes ago.</Caption>
  <Caption muted>Changes apply after the next restart.</Caption>
</div>
```

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
