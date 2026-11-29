# Avatar

> Show who someone is with an identity colour and initials, or mark the agent with its spectrum core.

- Import: `import { Avatar } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add avatar`
- Id: `avatar`, category primitive
- Roles: `display.identity`, also fits `agent.presence`, `display.status`
- Placement: card, transcript, titlebar, inline, canvas
- Also known as: profile picture, user icon, initials, persona, avatar stack, collaborators, facepile

## When to use

- People get identity colours; the spectrum core is for the agent.
- Overlapping stacks touch without a ring; give the stack its own gap when it needs separation.
- Often placed with [message](message.md), [list](list.md), [badge](badge.md), [canvas-comment](canvas-comment.md), [tooltip](tooltip.md).

## When not to use

- No closer alternative is listed.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `kind`: person*, agent.
- `color`: coral*, iris, mint, amber, slate. Identity color for people.
- `variant`: solid*, soft, outline, ghost. solid with tone neutral = the identity colour. soft = tone soft fill with tone text; outline = a 1px tone border, no fill; ghost = the initials alone in the tone text. These replace the identity fill.
- `tone`: neutral*, accent, success, warning, danger, info, agent. neutral keeps the identity colour in the solid variant; any other tone replaces it with the tone family (solid = tone solid with on initials).
- `radius`: none, xs, sm, md, lg, xl, full*. Corner shape: full (circle, default), md (rounded square) or none (square). The agent core follows it.
- `size`: xs, sm*, md, lg.

## Props of `Avatar`

- `name`: `string`, required. Accessible name; initials derive from it.
- `presence`: `boolean`, default `false`. Presence dot.

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
