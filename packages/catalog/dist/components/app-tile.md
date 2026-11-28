# AppTile

> A tile card for one app, plugin or link: glyph, name, two-line description. Free trailing slot (put a Menu there) and meta slot.

- Import: `import { AppTile } from '@caustic/react';`
- Copy the source instead: `npx @caustic/cli add app-tile`
- Id: `app-tile`, category card
- Roles: `navigation.local`, also fits `collection.list`, `display.status`
- Placement: page, stage
- Also known as: app tile, plugin tile, link card, clickable card, launcher, app grid, home grid

## When to use

- Put actions in a Menu in the trailing slot; the Menu owns its open state. Nothing interactive goes inside the tile target.
- Put marks and status in the trailing and meta slots, and say the state in text as well as colour.
- Often placed with [badge](badge.md), [menu](menu.md), [icon-button](icon-button.md).

## When not to use

- Use [card](card.md) instead when the card carries more content than a glyph, a name and two lines, or is not a target.
- Use [choice-group](choice-group.md) instead when pressing the tile selects it among options instead of leaving.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `muted`: true, false*.

## Props of `AppTile`

- `asChild`: `boolean`, default `false`. Renders the tile as its single child (for example an a with href); the tile content is placed inside it.
- `children`: `ReactNode`. With asChild: the element to render as.
- `description`: `ReactNode`. The description, two lines then clamped.
- `icon`: `ReactNode`. The glyph: an icon, a monogram or an image, centred in the 36px box.
- `meta`: `ReactNode`. Free content on its own line under the description (slot meta).
- `title`: `ReactNode`, required. The name, one line.
- `trailing`: `ReactNode`. Free content at the top right beside the tile (slot trailing): a Menu that owns its open state, a mark or a Badge.

## Events

- `onClick(MouseEvent<HTMLButtonElement, MouseEvent>)`: the tile is activated by pointer, Enter or Space

## Keyboard

- `Tab`: the tile and a Menu trigger in trailing are two separate tab stops
- `Enter`: activates the focused tile or opens the focused Menu trigger
- `Space`: activates the focused tile or opens the focused Menu trigger
- `Escape`: closes an open Menu

## Pointer and motion

- clicking the tile calls onClick
- a Menu in trailing opens from its own trigger without calling onClick

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The tile is a button whose name is its title and description. A Menu in trailing is a separate sibling with its own labelled trigger, so no interactive element is nested.
- Focus draws the focus ring on the face and on a trigger in trailing; the ring is never the only state cue. Whatever the caller puts in trailing or meta must carry its state in text as well as colour.

## Examples

App tile slots:

```tsx
const grid = 'grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*220)),1fr))] items-start gap-12';

const menuFor = (name: string) => (
  <Menu size="sm" align="end" aria-label={`More actions for ${name}`} trigger={<IconButton size="xs" variant="ghost" label={`More actions for ${name}`}><Ellipsis aria-hidden /></IconButton>}>
    <MenuItem icon={<Settings aria-hidden />}>Manage</MenuItem>
    <MenuItem icon={<MessageSquare aria-hidden />}>Ask to change</MenuItem>
  </Menu>
);

<div className={grid}>
  <AppTile icon={<FileText aria-hidden />} title="Notes" description="Write and search notes next to the conversation, kept in your project folder." trailing={menuFor('Notes')} />
  <AppTile icon={<Calendar aria-hidden />} title="Calendar" description="See today's events and add one without leaving the chat." trailing={menuFor('Calendar')} meta={<Badge tone="info" dot>New</Badge>} />
  <AppTile icon={<Globe aria-hidden />} title="Warehouse" description="Run read-only queries. The connection needs a new key." meta={<Badge tone="warning" dot>Needs attention</Badge>} trailing={menuFor('Warehouse')} />
  <AppTile icon={<Settings aria-hidden />} title="Build watcher" description="Switched off. Turn it on in Manage." muted meta="Off" trailing={menuFor('Build watcher')} />
  <AppTile icon={<Globe aria-hidden />} title="Status page" description="A badge in the trailing slot instead of a menu." trailing={<Badge tone="success" dot>Live</Badge>} />
</div>
```

App tile menu:

```tsx
const menuFor = (name: string) => (
  <Menu size="sm" align="end" aria-label={`More actions for ${name}`} trigger={<IconButton size="xs" variant="ghost" label={`More actions for ${name}`}><Ellipsis aria-hidden /></IconButton>}>
    <MenuItem icon={<Settings aria-hidden />}>Manage</MenuItem>
    <MenuItem icon={<MessageSquare aria-hidden />}>Ask to change</MenuItem>
  </Menu>
);

<div className="w-240">
  <AppTile icon={<FileText aria-hidden />} title="Notes" description="The Menu in the trailing slot opens from its own button; the tile does not open it." trailing={menuFor('Notes')} />
</div>
```

More examples: App tile link; App tile plain. Read them with `npx @caustic/cli show app-tile --depth full`.

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
