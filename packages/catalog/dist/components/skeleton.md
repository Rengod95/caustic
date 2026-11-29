# Skeleton

> Hold the place of loading content with a soft shimmering block of the same shape.

- Import: `import { Skeleton } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add skeleton`
- Id: `skeleton`, category primitive
- Roles: `feedback.progress`
- Placement: card, page, end, start, transcript
- Also known as: shimmer, placeholder, loading state, ghost content, content loader, skeleton screen

## When to use

- Match the shape and size of the content it replaces: lines for text, tiles for avatars and thumbnails.
- Keep one loading signal per region; a skeleton and a spinner read as two.
- Often placed with [card](card.md), [list](list.md), [avatar](avatar.md), [table](table.md).

## When not to use

- Use [progress](progress.md) instead when the amount is known or a task is running.
- Use [thinking](thinking.md) instead when the wait is for the agent to reply.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `radius`: none, xs, sm, md, lg, xl, full*. Corner token: full (text lines, so the placeholder reads as text) by default, md for tiles.

## Props of `Skeleton`

- `height`: `number | string`. Pixels or any CSS length. Without it the block is a 10px line.
- `width`: `number | string`, default `100%`. Pixels or any CSS length such as "70%"; applied through a CSS variable.

## Accessibility

- Decorative: aria-hidden="true". The loading region around skeletons carries aria-busy="true" or a visible status; skeletons never announce.
- Under prefers-reduced-motion the shimmer stops and the block stays at fill-pressed.

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
