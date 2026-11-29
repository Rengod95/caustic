# TagInput

> Enter a list of short free values as removable tags, such as keywords or email addresses.

- Import: `import { TagInput } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add tag-input`
- Id: `tag-input`, category form
- Roles: `input.text`, `choice.multi`, also fits `input.pick`
- Placement: form, inspector, overlay
- Also known as: tags, token input, chips input, multi-value, recipients, labels, keywords field

## When to use

- Say in the Field hint what the tags are used for.
- Often placed with [field](field.md), [chip](chip.md), [button](button.md).

## When not to use

- Use [combobox](combobox.md) instead when values come from a fixed list rather than free text.
- Use [badge](badge.md) instead when the tags are only shown, not edited.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: outline*, subtle, soft. The field face. outline (default) = surface face and a 1px border edge; subtle = the soft face plus a 1px inside border; soft = the surface-muted face, no edge. Focus is a fill change in every variant (outline turns bg-sunken, subtle and soft surface-raised).
- `radius`: none, xs, sm, md*, lg, xl, full. Field corner by radius token. The field is one input, so full is a pill; the tags sit one step under it.
- `gap`: auto*, none, xs, sm, md, lg, xl. Space between the tags. auto is 4 (gap-xs); a token sets it: none 0, xs 4, sm 8, md 12, lg 16, xl 24.
- `size`: xs, sm, md*, lg.

## Props of `TagInput`

- `allowDuplicates`: `boolean`, default `false`. When false, adding an existing tag is ignored.
- `containerClassName`: `string`. Class names for the outer container.
- `defaultValue`: `string[]`, default `[]`. Uncontrolled initial tags.
- `delimiters`: `Delimiter | readonly Delimiter[]`, default `["Enter",","]`. Keys that commit the typed text as a tag.
- `disabled`: `boolean`, default `false`. Disables the control and the remove buttons; disabled face, edge and text. The tags take text-disabled and a border-subtle edge, the remove glyph included.
- `invalid`: `boolean`, default `false`. Danger edge (danger-edge); also taken from an enclosing Field with an error. Dropped while disabled.
- `placeholder`: `string`. Placeholder of the control; shown only while it is empty (text-placeholder).
- `value`: `string[]`. Controlled tags.

## Events

- `onValueChange(string[])`: a tag is added or removed

## Keyboard

- `Enter`: commit the trimmed text as a tag; ignored when empty or a duplicate
- `,`: same as Enter; the comma is not inserted
- `Backspace`: with an empty control, remove the last tag

## Pointer and motion

- pressing anywhere in the container focuses the control
- pressing a tag x removes that tag and keeps focus in the control
- pasting comma- or newline-separated text adds one tag per piece

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Wrap in Field; the Field label targets the control (htmlFor).
- The Chip remove button is 16px (below 24px); Backspace gives an equivalent keyboard path.
- Announce additions and removals politely (aria-live region), for example "pricing added".

## Example

Tag input:

```tsx
<div className="grid w-full max-w-[calc(var(--cs-size-dialog-md)-var(--spacing-control-xl))] gap-16">
  <Field label="Keywords" hint="The agent uses keywords to find related frames.">
    <TagInput defaultValue={['pricing', 'checkout', 'dark mode']} placeholder="Add keyword" />
  </Field>
</div>
```

## Related

Built from [chip](chip.md), [field](field.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- It owns its focus look: do not add a focus ring around it.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
