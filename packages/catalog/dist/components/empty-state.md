# EmptyState

> What a region shows when it has nothing yet or no results: why it is empty and what to do next.

- Import: `import { EmptyState } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add empty-state`
- Id: `empty-state`, category structure
- Roles: `feedback.empty`, also fits `agent.request`, `canvas.surface`
- Placement: stage, page, card, start, canvas
- Also known as: blank slate, zero state, no results, placeholder, first run, onboarding

## When to use

- Say why it is empty, then give the next step; keep to one primary action.
- On a blank canvas, pair the icon mark with a short prompt that asks what to make.
- Often placed with [button](button.md), [card](card.md), [list](list.md), [table](table.md).

## When not to use

- Use [skeleton](skeleton.md) instead when the content is on its way and only needs a loading shape.
- Use [alert](alert.md) instead when the region has content but something about it needs a notice.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: plain*, dashed. Outline of the region. plain (default) = no outline and no fill; dashed = a 1px dashed border-strong outline drawn inside the edge. The empty region has no emphasis scale, so the emphasis values (solid, subtle, soft, outline, ghost) do not apply.
- `radius`: none, xs, sm, md*, lg, xl. Corner radius of the region (the dashed outline, when set, follows it). A container takes a block radius; full is not offered. Unset = md.
- `tone`: neutral*, success, warning, danger, info. Colour of the icon glyph: neutral is text-secondary; a status tone takes its -text colour.
- `size`: xs, sm, md*, lg.

## Props of `EmptyState`

- `actions`: `ReactNode | EmptyStateActions`. One to three actions. Button elements, or 1–3 action objects { label: ReactNode; icon?: ReactNode } plus any Button prop: by position ink (neutral solid), secondary (neutral outline), quiet (neutral ghost), at the size's button step. An object's own tone, variant or size wins.
- `description`: `ReactNode`. One or two sentences.
- `icon`: `ReactNode`. The glyph above the title, drawn bare (no tile or fill).
- `mark`: `EmptyStateMark | Exclude<ReactNode, string>`. What sits above the title: 'icon' (the bare glyph of icon), an element (drawn in the media row, like media) or null (nothing).
- `media`: `ReactNode`. Replaces the icon: icons or images (one or several, a fragment) drawn bare. Wins over mark and icon. Decorative images take alt="".
- `title`: `ReactNode`, required. Short statement of what is missing.

## Accessibility

- The glyph is decorative (aria-hidden); the title carries the meaning.
- Not a live region; when results change after typing, announce the count elsewhere.
- The primary action is the first ink button; the quiet ghost action is never the only path forward.

## Examples

Empty state:

```tsx
<>
  <EmptyState
    variant="dashed"
    icon={<FolderOpen />}
    title="No projects yet"
    description="Projects hold your frames, themes and agent sessions. Start from a theme or describe a screen."
    actions={
      <>
        <Button size="sm" iconStart={<Plus />}>
          New project
        </Button>
        <Button variant="outline" size="sm" iconStart={<WandSparkles />}>
          Describe a screen
        </Button>
      </>
    }
  />
  <EmptyState
    size="sm"
    variant="dashed"
    icon={<SearchX />}
    title="No tokens match “brnd”"
    description="Check the spelling or clear the filter."
    actions={
      <Button variant="outline" size="xs">
        Clear filter
      </Button>
    }
  />
</>
```

Empty state media:

```tsx
<EmptyState
  variant="dashed"
  media={
    <>
      <Frame />
      <Shapes />
      <FileImage />
    </>
  }
  title="No frames on this page"
  description="Add a frame, import a design, or start from a template."
  actions={[
    { label: 'New frame', icon: <Plus /> },
    { label: 'Import', icon: <Upload /> },
    { label: 'Browse templates', icon: <LayoutTemplate /> },
  ]}
/>
```

More examples: Canvas empty empty canvas; Canvas empty empty canvas media; Empty state mixed. Read them with `npx @caustic-ui/cli show empty-state --depth full`.

## Related

Built from [button](button.md).

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
