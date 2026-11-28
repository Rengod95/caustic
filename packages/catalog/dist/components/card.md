# Card

> Group related content into one static surface with a header, a body and a footer.

- Import: `import { Card, CardHeader, CardIcon, CardHeading, CardTitle, CardDescription, CardTrailing, CardBody, CardFooter, CardMeta, CardSpacer } from '@caustic/react';`
- Copy the source instead: `npx @caustic/cli add card`
- Id: `card`, category card
- Roles: `layout.container`, also fits `display.metric`, `agent.request`
- Placement: page, stage, end, start, card
- Also known as: tile, panel, box, surface, feature card

## When to use

- Card is static; its header, body and footer parts are shared by WellCard.
- shadow="md" lifts a card over a stage; content an agent produced stays a neutral card and names its author in the text.
- The root sets the inset and the gap between sections; parts carry no outer padding.
- Often placed with [button](button.md), [badge](badge.md), [avatar](avatar.md), [section-header](section-header.md), [list](list.md).

## When not to use

- Use [app-tile](app-tile.md) instead when the whole card is one link or one action.
- Use [choice-group](choice-group.md) instead when the cards are options of a set that the user picks from.
- Use [well-card](well-card.md) instead when one figure or short list should sit in a sunken double bezel.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: surface*, solid, subtle, soft, outline, ghost. Emphasis, strongest first. surface (default) is the resting card: surface fill with the 1px inside line (shadow-edge). solid = ink (surface-inverse with text-inverse). subtle = the soft face (surface-muted) with a 1px edge (inset ring). soft = surface-muted, no edge. outline = no fill, a 1px edge (border, border-strong on hover); its text is the same as every other variant. ghost = transparent, no edge.
- `radius`: none, xs, sm, md*, lg, xl. Root corner radius by radius token. md (14) is the card default. Cards take no full corner.
- `shadow`: none*, sm, md, lg. Root elevation for a floating card. none keeps the resting line. An explicit elevation replaces the resting surface line (one depth cue); the subtle and outline edges still show.
- `flush`: true, false*.
- `divided`: true, false*.
- `size`: xs, sm, md*, lg.

On `CardHeader`:
- `headerAlign`: start*, center.

On `CardFooter`:
- `footer`: start*, end, divided, block.

## Props of `Card`

- `children`: `ReactNode`. Parts: header, body, footer, or any other section.

## Parts

- `CardHeader` (inside `Card`). Row: optional leading CardIcon, a CardHeading (flexible) and an optional CardTrailing. Use headerAlign="center" with a tile, badge or switch. Props: `badge`, `headerAlign`.
- `CardIcon` (inside `CardHeader`). Leading tile for an 18px icon glyph. Decorative, so it is hidden from assistive technology.
- `CardHeading` (inside `CardHeader`). Grid that stacks title and description with a 2px gap.
- `CardTitle` (inside `CardHeading`). Card title: title-sm, in the header or the body. Props: `as`.
- `CardDescription` (inside `CardHeading`). One sentence under the title.
- `CardTrailing` (inside `CardHeader`). Direct control in a header: IconButton sm, Badge or Switch. Pulled up so its hit area does not push the title down; an IconButton is also pulled to the right edge.
- `CardBody` (inside `Card`). Secondary-colored content grid (primary on the reading surface card). Bleed rows with a negative inline margin equal to the inset.
- `CardFooter` (inside `Card`). Row of actions or meta. footer: start (free), end (actions right), divided (hairline above) or block (full-width button). Props: `footer`.
- `CardMeta` (inside `CardFooter`). Tertiary 12px line with an optional 14px icon. Valid in a footer or a header. Props: `href`.
- `CardSpacer` (inside `CardFooter`). Flexible filler that pushes what follows to the end of a footer.

## Pointer and motion

- Card is static: it takes no pointer action and no focus
- outline: the edge strengthens to border-strong on hover

## Accessibility

- Card is a static container, not a landmark. Give it a heading (title as="h3") only when it should appear in the outline.
- Do not put an onClick on Card. A card that is one target is an AppTile; one option of a set is a ChoiceGroup card item.
- The tile glyph is aria-hidden; state is never carried by colour alone.

## Examples

Header variations:

```tsx
const grid = 'grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*260)),1fr))] items-start gap-14';

<div className={grid}>
  <Card>
    <CardHeader><CardHeading><CardTitle>Title only</CardTitle></CardHeading></CardHeader>
    <CardBody><p>Short cards with one idea do not need a description.</p></CardBody>
  </Card>
  <Card>
    <CardHeader><CardHeading><CardTitle>Title + description</CardTitle><CardDescription>A sentence that says what this card is for.</CardDescription></CardHeading></CardHeader>
    <CardBody><p>The description sits 2px under the title; the body starts one gap below.</p></CardBody>
  </Card>
  <Card>
    <CardHeader>
      <CardHeading><CardTitle>Trailing icon</CardTitle><CardDescription>Menu, close or expand.</CardDescription></CardHeading>
      <CardTrailing><IconButton size="sm" label="More"><Ellipsis /></IconButton></CardTrailing>
    </CardHeader>
    <CardBody><p>The icon button is pulled into the corner so its hit area does not push the title down.</p></CardBody>
  </Card>
  <Card>
    <CardHeader headerAlign="center">
      <CardIcon><SwatchBook /></CardIcon>
      <CardHeading><CardTitle>Leading tile</CardTitle><CardDescription>3 themes, 128 tokens</CardDescription></CardHeading>
      <CardTrailing><Badge tone="success" icon={<Check />}>AA</Badge></CardTrailing>
    </CardHeader>
  </Card>
  <Card>
    <CardHeader headerAlign="center">
      <CardIcon><WandSparkles /></CardIcon>
      <CardHeading><CardTitle>Trailing switch</CardTitle><CardDescription>Agent may edit tokens</CardDescription></CardHeading>
      <CardTrailing><Switch defaultChecked aria-label="Agent may edit tokens" /></CardTrailing>
    </CardHeader>
  </Card>
</div>
```

Body content:

```tsx
<div className={gridTwo}>
  <Card>
    <CardHeader><CardHeading><CardTitle>Release notes</CardTitle><CardDescription>v2.4, Oct 1</CardDescription></CardHeading></CardHeader>
    <CardBody>
      <p>Themes can now inherit from another theme. Overrides stay local, and every change is checked for contrast in both modes before it saves.</p>
      <p>The agent proposes inherited values instead of copying them.</p>
    </CardBody>
  </Card>
  <Card>
    <CardHeader>
      <CardHeading><CardTitle>Seats</CardTitle><CardDescription>Team plan</CardDescription></CardHeading>
      <CardTrailing><Badge>8 / 10</Badge></CardTrailing>
    </CardHeader>
    <CardBody>
      <Progress value={80} aria-label="Seats used" />
      <div className="flex items-center justify-between gap-8">
        <Stack>
          <Avatar name="Mina Kim" color="coral" />
          <Avatar name="Jin Soo" color="iris" />
          <Avatar name="Dae Ho" color="mint" />
          <span className="relative inline-grid size-avatar-sm shrink-0 place-items-center rounded-full bg-surface-muted font-ui text-caption font-semibold text-text-secondary shadow-[0_0_0_2px_var(--cs-color-surface)]">+5</span>
        </Stack>
        <CardMeta>2 seats left</CardMeta>
      </div>
    </CardBody>
  </Card>
  <Card>
    <CardHeader><CardHeading><CardTitle>Invite a teammate</CardTitle><CardDescription>They join as an editor.</CardDescription></CardHeading></CardHeader>
    <CardBody>
      <Field label="Email" className="[&_[data-slot=field-label]]:leading-19"><Input prefix={<Mail />} placeholder="name@company.com" /></Field>
      <div className="flex items-center justify-between gap-8">
        <span className="text-small text-text-secondary">Role</span>
        <SegmentedControl size="xs" aria-label="Role" defaultValue="editor">
          <SegmentedControlItem value="viewer">Viewer</SegmentedControlItem>
          <SegmentedControlItem value="editor">Editor</SegmentedControlItem>
        </SegmentedControl>
      </div>
    </CardBody>
    <CardFooter footer="end"><Button size="sm">Send invite</Button></CardFooter>
  </Card>
  <Card>
    <CardHeader>
      <CardHeading><CardTitle>Recent frames</CardTitle></CardHeading>
      <CardMeta href="#" className="underline">See all<ChevronRight /></CardMeta>
    </CardHeader>
    <CardBody className="-mx-[calc(var(--spacing-inset-regular-x)-1px)] gap-0">
      {rows.map(r => (
        <div key={r.id} className="relative flex min-h-64 items-center gap-12 px-14 py-8 [&+&]:before:absolute [&+&]:before:inset-x-0 [&+&]:before:left-74 [&+&]:before:top-0 [&+&]:before:h-px [&+&]:before:bg-border-subtle">
          <span className="h-36 w-48 flex-none rounded-sm shadow-edge [background:var(--thumb)]" style={{ ['--thumb' as string]: r.thumb }} />
          <span className="grid min-w-0 flex-1 gap-px"><b className="truncate font-ui text-body font-medium text-text">{r.title}</b><span className="truncate text-small font-normal text-text-tertiary">{r.meta}</span></span>
          <ChevronRight className="size-icon-lg flex-none text-text-tertiary" aria-hidden />
        </div>
      ))}
    </CardBody>
  </Card>
</div>
```

More examples: Footer variations; Card surface surface card; Card glass glass card; Card outline outline card; Card spotlight spotlight card. Read them with `npx @caustic/cli show card --depth full`.

## Related

Used by [agent-request](agent-request.md).

## What to check

- Place each part inside its parent: `CardHeader` in `Card`, `CardIcon` in `CardHeader`, `CardHeading` in `CardHeader`, `CardTitle` in `CardHeading`, `CardDescription` in `CardHeading`, `CardTrailing` in `CardHeader`, `CardBody` in `Card`, `CardFooter` in `Card`, `CardMeta` in `CardFooter`, `CardSpacer` in `CardFooter`.
- Run `npx @caustic/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
