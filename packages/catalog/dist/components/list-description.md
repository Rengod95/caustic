# ListDescription

> Show facts about one object as label and value pairs, with an optional copy button.

- Import: `import { ListDescription, ListDescriptionRow } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add list-description`
- Id: `list-description`, category list
- Roles: `display.data`, also fits `property.panel`
- Placement: card, end, inspector, page
- Also known as: key value, description list, definition list, metadata, details, properties

## When to use

- Use code for IDs and other machine values; copyValue adds the copy button on hover.
- Often placed with [badge](badge.md), [card](card.md), [section-header](section-header.md).

## When not to use

- Use [table](table.md) instead when there are many facts or several objects to compare.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, subtle, soft, outline*, ghost. Surface emphasis, strongest first. outline (default) = the List surface: surface fill with a border-subtle hairline; subtle = soft face with a 1px inside border; soft = soft face (surface-muted), no edge; solid = surface, no edge; ghost = no fill or edge (the row dividers stay). The component has no tone.
- `termWidth`: auto*, sm, md, lg. Width of the term column. auto = 140 (size-list-term); sm 96, md 128, lg 160, built from space tokens. Below 480px the term still sits on its own line.
- `flush`: true, false*.
- `radius`: none, xs, sm, md*, lg, xl. Corner radius of the surface. A container takes no full corner. Unset keeps md, as List.
- `size`: xs, sm, md*, lg.

## Props of `ListDescription`

- `aria-label`: `string`. Accessible name of the list when it needs one.
- `children`: `ReactNode`. ListDescriptionRow prop. The value content.

## Events

- `onCopy(ClipboardEvent<HTMLDListElement>)`: the copy button is activated; the argument is copyValue. The component also writes it to the clipboard when the API is available (ListDescriptionRow prop)

## Parts

- `ListDescriptionRow` (inside `ListDescription`). One term/value group; the third column holds the copy button when copyValue is set. Props: `children`, `code`, `copyValue`, `onCopy`, `term`.

## Keyboard

- `Tab`: moves to the copy buttons; focusing one shows it (focus within the row reveals the action)
- `Enter / Space`: activates the focused copy button

## Pointer and motion

- hovering a row fills it with the fill-hover band and reveals its copy button (quick duration)
- pressing the copy button copies the value and reports onCopy

## Accessibility

- Native dl with term and value in div groups; assistive technology reads term then value. Do not replace dt and dd with spans.
- The copy button is an IconButton xs with aria-label "Copy <term>"; reveal on hover must also work on focus-within and be visible on touch devices.
- Meta text on the surface is text-tertiary at 4.5:1; the value is text.
- A truncated value keeps its full text in the DOM; offer a Tooltip or title for long ones.

## Example

Description list:

```tsx
const theme = (
  <Badge token size="md" swatch="var(--cs-color-category-teal)">
    Lagoon
  </Badge>
);

<div className="mx-auto w-full max-w-[calc(var(--spacing)*480)] py-[1em] text-body">
  <ListDescription>
    <ListDescriptionRow term="Workspace ID" code copyValue="ws_8f2a91c4">
      ws_8f2a91c4
    </ListDescriptionRow>
    <ListDescriptionRow term="Plan">Team, billed yearly</ListDescriptionRow>
    <ListDescriptionRow term="Default theme">{theme}</ListDescriptionRow>
    <ListDescriptionRow term="Created">Mar 14, 2026 by Mina Kang</ListDescriptionRow>
  </ListDescription>
</div>
```

## Related

Built from [icon-button](icon-button.md).

## What to check

- Place each part inside its parent: `ListDescriptionRow` in `ListDescription`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
