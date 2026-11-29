# Timeline

> A newest-first history on one spine: checkpoints, a revision to pick, or a feed of who did what.

- Import: `import { Timeline, TimelineItem, TimelineStrong } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add timeline`
- Id: `timeline`, category agent
- Roles: `agent.plan`, `display.change`, also fits `collection.list`, `choice.single`
- Placement: end, start, page, card
- Also known as: version history, checkpoints, revision history, activity feed, audit log, changelog, undo history

## When to use

- Use one layout per timeline: give every entry a marker or none, so the spine stays continuous.
- With selectionMode="single", the rows are options of a listbox: put no buttons inside a row.
- Often placed with [avatar](avatar.md), [side-panel](side-panel.md).

## When not to use

- Use [activity-tree](activity-tree.md) instead when the view is a live run with tool calls nested under plan steps.
- Use [list](list.md) instead when the items have no time order worth a spine.
- Use [stepper](stepper.md) instead when the items are steps still to come rather than things that happened.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `radius`: none*, xs, sm, md, lg, xl. Corner radius of the frame. A composite, so it never takes full. Shows only with a frame; the rows keep sm.
- `variant`: solid, subtle, soft, outline, ghost. Emphasis of the selected mark, strongest first. Node, selected: solid = ink node with the on-colour orb; subtle = soft node with an edge; soft = soft node; outline = 1.5px ink ring around the orb; ghost = the orb alone. Row (selectionMode="single"): the look of the chosen row, the same in every variant; other rows stay plain with a hover fill. solid = ink inverted row, detail and time at 75% paper; subtle = surface-muted face with a 1px edge; soft = surface-muted face; outline = a 1px edge, no face; ghost = fill-selected. Marker icon disc: solid = ink disc with the on glyph; subtle = soft disc with an edge; soft = surface-muted disc with a secondary glyph; outline = the glyph in an edge; ghost = the glyph alone. Unset: outline (node), solid (row), soft (marker).
- `size`: xs, sm, md*, lg.

## Props of `Timeline`

- `aria-label`: `string`, required. Accessible name of the list ("Project history", "Revisions", "Activity").
- `children`: `ReactNode`. TimelineItem prop. The sentence of a feed entry; wrap the actor and the object in TimelineStrong.
- `defaultValue`: `string`, default ``. Uncontrolled initial choice.
- `itemGap`: `'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'auto'`. Space between entries: auto (layout and size) or a gap token none 0, xs 4, sm 8, md 12, lg 16, xl 24.
- `selectionMode`: `'none' | 'single'`, default `none`. none = a read-only list; single = a single-choice listbox of row entries (selection follows focus).
- `title`: `string`. TimelineItem prop. Title.
- `value`: `string`. Controlled itemId of the chosen entry.

## Events

- `onValueChange(string)`: a different entry is chosen in selectionMode="single" (click, Enter / Space, or the arrow keys, where selection follows focus)

## Parts

- `TimelineItem` (inside `Timeline`). One entry; its look follows the layout (node, row or marker). Props: `children`, `dateTime`, `detail`, `icon`, `itemId`, `marker`, `quote`, `running`, `selected`, `time`, `title`.
- `TimelineStrong`. The actor or the object inside a feed sentence.

## Keyboard

- `Tab`: none: nothing to focus (rows are not interactive). single: enters the list on the chosen entry (or the first) and leaves it
- `ArrowDown / ArrowUp`: single: move focus and choose the next / previous entry (selection follows focus, wrapping)
- `Home / End`: single: choose the first / last entry
- `Enter / Space`: single: choose the focused entry

## Pointer and motion

- single: pressing an entry chooses it

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- selectionMode none: an ordered list, newest first; the selected entry has aria-current="true" in addition to its mark. single: a single-select listbox of options with roving tabindex; choosing is shown by aria-selected, the inverted fill, the check and the node together (not colour alone).
- Who made an entry is stated in the title or the sentence ("Ana: …", "Mina commented …"), not only by the mark. The spine, node, status dot and icon disc are decorative. An Avatar marker keeps its own name, which repeats the actor: mark it aria-hidden at the call site to avoid reading the name twice.
- Time is a time element with a datetime where known.
- The status dot (DotOrb) moves only while the entry is running, and stops under reduced motion.
- If entries are added live, put the timeline in a region with aria-live="polite" at the call site.

## Examples

Checkpoint timeline timeline:

```tsx
const checkpoints = ({ selected, running = true }: First = {}) => (
  <>
    <TimelineItem
      {...defined({ selected, running })}
      title="Caustic: spacing and radius"
      detail="6 tokens, 3 layers"
      time="now"
    />
    <TimelineItem selected title="Mina: Pro card copy" detail="2 layers" time="2m" />
    <TimelineItem title="Caustic: contrast fixes" detail="2 tokens" time="14m" />
    <TimelineItem title="Published v2.3" detail="orbit-pay.caustic.app" time="1h" />
  </>
);

<Timeline aria-label="Project history">{checkpoints()}</Timeline>
```

Revision history revisions:

```tsx
const Revisions = ({ selected, running, ...props }: Partial<TimelineProps> & First) => (
  <Timeline aria-label="Revisions" selectionMode="single" defaultValue="pro-card-copy" {...props}>
    <TimelineItem
      itemId="spacing-radius"
      {...defined({ selected, running })}
      title="Caustic: spacing and radius"
      detail="6 tokens, 3 layers"
      time="2:41"
    />
    <TimelineItem
      itemId="pro-card-copy"
      title="Mina: Pro card copy"
      detail="2 layers"
      time="2:36"
    />
    <TimelineItem
      itemId="contrast-fixes"
      title="Caustic: contrast fixes"
      detail="2 tokens"
      time="2:12"
    />
    <TimelineItem itemId="v2-3" title="Published v2.3" detail="orbit-pay.caustic.app" time="1:20" />
    <TimelineItem itemId="figma-import" title="Imported from Figma" detail="14 frames" time="Mon" />
  </Timeline>
);

<Revisions />
```

More examples: List activity activity feed. Read them with `npx @caustic-ui/cli show timeline --depth full`.

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `TimelineItem` in `Timeline`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
