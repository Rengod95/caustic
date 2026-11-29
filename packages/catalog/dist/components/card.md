# Card

> Group related content into one static surface with a header, a body and a footer.

- Import: `import { Card, CardHeader, CardIcon, CardHeading, CardTitle, CardDescription, CardTrailing, CardBody, CardFooter, CardMeta, CardSpacer } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add card`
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

Card surface surface card:

```tsx
<div className="grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*320)),1fr))] items-start gap-14">
  <Card>
    <CardHeader>
      <CardHeading>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>Billed yearly, renews Mar 2027</CardDescription>
      </CardHeading>
      <CardTrailing>
        <IconButton size="sm" label="More">
          <Ellipsis />
        </IconButton>
      </CardTrailing>
    </CardHeader>
    <CardBody>
      <Meter label="Seats" value="8 / 10" pct={80} />
      <Meter label="Agent rounds" value="3,912 / 5,000" pct={78} />
    </CardBody>
    <CardFooter footer="divided">
      <CardMeta>Resets Nov 1</CardMeta>
      <CardSpacer />
      <Button variant="ghost" size="sm">
        Manage
      </Button>
      <Button size="sm">Upgrade</Button>
    </CardFooter>
  </Card>
  <Card>
    <CardHeader headerAlign="center">
      <CardIcon>
        <GitBranch />
      </CardIcon>
      <CardHeading>
        <CardTitle>Lagoon Dark</CardTitle>
        <CardDescription>Inherits Lagoon, 14 overrides</CardDescription>
      </CardHeading>
      <CardTrailing>
        <Badge tone="success" icon={<Check />}>
          AA
        </Badge>
      </CardTrailing>
    </CardHeader>
    <CardBody>
      <div className="flex gap-6">
        <Badge token size="md" swatch="var(--cs-color-surface-inverse)">
          surface-inverse
        </Badge>
        <Badge token size="md" swatch="var(--cs-color-surface)">
          surface
        </Badge>
        <Badge token size="md">
          +12
        </Badge>
      </div>
    </CardBody>
  </Card>
</div>
```

Card glass glass card:

```tsx
const stage =
  'radial-gradient(circle at 18% 22%, oklch(.78 .13 205 / .9), transparent 42%), radial-gradient(circle at 82% 30%, oklch(.82 .12 80 / .85), transparent 40%), radial-gradient(circle at 55% 95%, oklch(.7 .14 158 / .7), transparent 45%), var(--cs-color-bg)';

const stageStyle = cssVars({ '--stage': stage });

<div
  className="relative grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,calc(var(--spacing)*260)),1fr))] items-start gap-14 overflow-hidden rounded-lg p-28 [background:var(--stage)]"
  style={stageStyle}
>
  <Card shadow="md">
    <CardHeader>
      <CardHeading>
        <CardTitle>Now playing</CardTitle>
        <CardDescription>Agent session, Pricing refresh</CardDescription>
      </CardHeading>
      <CardTrailing>
        <Badge tone="info" dot>
          Live
        </Badge>
      </CardTrailing>
    </CardHeader>
    <CardBody>
      <Progress value={62} aria-label="Step 3 of 4" />
      <CardMeta className="leading-19">Step 3 of 4: Apply spacing and radius</CardMeta>
    </CardBody>
    <CardFooter footer="end">
      <Button variant="outline" size="sm">
        Pause
      </Button>
      <Button size="sm">Open</Button>
    </CardFooter>
  </Card>
  <Card shadow="md">
    <CardHeader headerAlign="center">
      <CardIcon>
        <Sun />
      </CardIcon>
      <CardHeading>
        <CardTitle>Light theme</CardTitle>
        <CardDescription>Preview over the canvas</CardDescription>
      </CardHeading>
      <CardTrailing>
        <Switch defaultChecked aria-label="Light theme" />
      </CardTrailing>
    </CardHeader>
  </Card>
</div>
```

More examples: Footer variations; Card surface surface card; Card glass glass card; Card outline outline card; Card spotlight spotlight card. Read them with `npx @caustic-ui/cli show card --depth full`.

## Related

Used by [agent-request](agent-request.md).

## What to check

- Place each part inside its parent: `CardHeader` in `Card`, `CardIcon` in `CardHeader`, `CardHeading` in `CardHeader`, `CardTitle` in `CardHeading`, `CardDescription` in `CardHeading`, `CardTrailing` in `CardHeader`, `CardBody` in `Card`, `CardFooter` in `Card`, `CardMeta` in `CardFooter`, `CardSpacer` in `CardFooter`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
