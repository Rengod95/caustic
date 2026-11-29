# SectionHeader

> Open a page, section or grouped list with a title, one sentence of description and one action.

- Import: `import { SectionHeader, SectionHeaderLink } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add section-header`
- Id: `section-header`, category structure
- Roles: `layout.structure`
- Placement: page, card, form, inspector, end
- Also known as: page header, section title, heading, list header, eyebrow, title row

## When to use

- lg opens a page, md a section, sm a list group; pick headingLevel from the page outline, not the size.
- Keep to one action on the right, such as See all, Add or a filter.
- Often placed with [button](button.md), [list](list.md), [card](card.md), [segmented-control](segmented-control.md).

## When not to use

- No closer alternative is listed.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `divided`: true, false*.
- `size`: sm*, md, lg.

## Props of `SectionHeader`

- `action`: `ReactNode`. One action on the right, on the title baseline.
- `count`: `ReactNode`. Muted count after the title, on its baseline.
- `description`: `ReactNode`. One sentence under the title row.
- `eyebrow`: `ReactNode`. Kicker above the title, always muted.
- `headingLevel`: `1 | 2 | 3 | 4 | 5 | 6`, default `2`. Heading element level, independent of size.
- `info`: `ReactNode`. Slot after the title for an IconButton with a Tooltip or other small help control.
- `title`: `ReactNode`, required. Heading text.

## Parts

- `SectionHeaderLink` (inside `SectionHeader`). Text link for the SectionHeader action. Ink, medium weight, with the chevron in a centred icon box. Props: `chevron`.

## Accessibility

- The title is a real heading; pick headingLevel from the page outline, not from size.
- The action must keep its own accessible name.

## Example

Sizes:

```tsx
<div className="grid w-full gap-28">
  <SectionHeader
    size="lg"
    title="Projects"
    headingLevel={1}
    description="Everything your team is designing, newest first."
    action={
      <Button size="sm" iconStart={<Plus />}>
        New project
      </Button>
    }
  />
  <SectionHeader
    size="md"
    eyebrow="Recommended"
    title="Start from a theme"
    description="Prebuilt themes pass AA in light and dark."
    action={<SectionHeaderLink href="#">See all</SectionHeaderLink>}
  />
  <SectionHeader
    divided
    title="Recent sessions"
    headingLevel={3}
    description="Agent work from the last 7 days."
    action={
      <SegmentedControl size="xs" aria-label="Sessions" defaultValue="all">
        <SegmentedControlItem value="all">All</SegmentedControlItem>
        <SegmentedControlItem value="mine">Mine</SegmentedControlItem>
      </SegmentedControl>
    }
  />
</div>
```

## What to check

- Place each part inside its parent: `SectionHeaderLink` in `SectionHeader`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
