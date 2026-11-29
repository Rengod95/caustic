# NavList

> A sidebar column of nav items, canvas pages or agent sessions, with groups, counts and nesting.

- Import: `import { NavList, NavListGroup, NavListItem, NavListSubItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add nav-list`
- Id: `nav-list`, category list
- Roles: `navigation.local`, `navigation.global`, also fits `collection.tree`, `agent.plan`
- Placement: start
- Also known as: sidebar nav, side navigation, nav menu, page list, session list, tree nav

## When to use

- Keep icons consistent: every top-level item has one, or none does.
- In sessions, only running shows the agent orb; review means a person must act.
- Often placed with [side-panel](side-panel.md), [icon-button](icon-button.md), [menu](menu.md), [kbd](kbd.md).

## When not to use

- Use [list](list.md) instead when the rows are settings or content rather than places to go.
- Use [tabs](tabs.md) instead when a few views switch inside one panel.
- Use [layer-tree](layer-tree.md) instead when the hierarchy is design layers on a canvas.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `kind`: navigation*, pages, sessions. What the column holds; sets the corner, the colour and the count rule. navigation = sidebar items in text-secondary (default). pages (was page-list) = md-small radius page rows in text, a small title row with the add button, the count on hover only. sessions (was session-list) = md radius session rows in text, 1px apart, with the status column.
- `radius`: none*, xs, sm, md, lg, xl. Corner radius of the landmark (BlockRadius2). Unset = none: the items sit on the sidebar; the links keep their own radius.
- `gap`: none, xs, sm, md, lg, xl, auto*. Space between the items of a run. auto keeps the default spacing (2px; 1px on sessions); a token sets it: none 0, xs 4, sm 8, md 12, lg 16, xl 24.
- `variant`: solid*, subtle, soft, outline, ghost. Emphasis of the hot counts (strongest first). solid (default) = the tone solid pill with the on text (neutral: surface-inverse, ink); subtle = soft pill with a 1px inside tone edge (neutral: border); soft = wash pill with the tone text; outline = 1px tone edge; ghost = the tone text alone.
- `size`: xs, sm, md*, lg.

On `NavListItem`:
- `status`: running, review, failed, done.

## Props of `NavList`

- `aria-label`: `string`, required. Accessible name of the landmark ("Workspace").
- `as`: `'nav' | 'div'`, default `nav`. Root element: a nav landmark, or a div with role group for a column that is not site navigation (a session list).

## Events

- `onClick(MouseEvent<HTMLElement, MouseEvent>)`: an item is activated (NavListItem prop)
- `onSelect(SyntheticEvent<HTMLElement, Event>)`: an item is activated by pointer, Enter or Space (NavListItem prop; for rows that switch a view in place, such as pages and sessions)

On `NavListGroup`:
- `onAdd(MouseEvent<HTMLButtonElement, MouseEvent>)`: the add button of a group is activated (NavListGroup prop, with addLabel)

On `NavListItem`:
- `onExpandedChange(boolean)`: a disclosure item or sub-item is activated; the argument is the new expanded state (NavListItem / NavListSubItem prop)

## Parts

- `NavListGroup` (inside `NavList`). A run of items, with an optional heading that labels it. Props: `addLabel`, `children`, `heading`, `headingAction`, `onAdd`.
- `NavListItem` (inside `NavListGroup`). One entry of the list; carries the current state and can hold nested entries. Props: `asChild`, `children`, `count`, `current`, `defaultExpanded`, `expanded`, `hot`, `href`, `icon`, `leading`, `meta`, `onClick`, ....
- `NavListSubItem` (inside `NavListItem`). One nested entry of an expanded NavListItem (level 2), or of an expanded sub-item (level 3). A level-2 entry with `sub` is a disclosure for its own children; nesting stops at level 3. Props: `asChild`, `current`, `defaultExpanded`, `expanded`, `href`, `onClick`, `onExpandedChange`, `sub`.

## Keyboard

- `Tab`: moves through the links and disclosure buttons in DOM order; nested links are skipped while collapsed
- `Enter / Space`: activates the focused item: a link navigates, a disclosure toggles its children

## Pointer and motion

- hovering an item fills it with fill-hover and darkens its text
- pressing a disclosure item toggles its children; the chevron rotates

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- A nav landmark with ul / li groups. The current page uses aria-current="page"; do not rely on the raised surface alone.
- A disclosure item is a button with aria-expanded and aria-controls pointing to its sub list; the chevron is decorative. A level-2 sub-item with children works the same way; nested lists are ul inside the parent li, so the levels are exposed by the list structure.
- The nesting guide is decorative (a pseudo-element).
- The hot count is a pill with the number as text; give the link a name that includes the meaning when it matters ("Sessions, 3 need attention") with aria-label or visually hidden text.
- Section headings label the group that follows (aria-labelledby on the ul).
- Contrast: text-secondary on the sidebar surface, text on the raised current item and text-inverse on surface-inverse pass their thresholds.
- Session status is stated in text, not by colour alone: the meta shows "now", "Review", "Failed" or the time, and the label starts with a visually hidden status word ("Running: …", "Needs review: …", "Failed: …", "Done: …"). The orb stops rotating under reduced motion. The info and danger dots pass the 3:1 non-text rule.
- A session column that is not site navigation uses as="div" (role group with the aria-label), so a sidebar does not gain one landmark per session list. The current row still uses aria-current="page".
- The add button has no built-in English: addLabel is supplied by the consumer.

## Examples

Navigation list:

```tsx
const projectsSub = (
  <>
    <NavListSubItem href="#orbit-pay">Orbit Pay</NavListSubItem>
    <NavListSubItem href="#field-notes">Field Notes</NavListSubItem>
  </>
);

<div className="mx-auto w-full max-w-[calc(var(--spacing)*260)]">
  <NavList aria-label="Workspace">
    <NavListGroup>
      <NavListItem icon={<House />} current>
        Home
      </NavListItem>
      <NavListItem icon={<MessageSquare />} count={3} hot>
        Sessions
      </NavListItem>
      <NavListItem icon={<Folder />} defaultExpanded sub={projectsSub}>
        Projects
      </NavListItem>
      <NavListItem icon={<SwatchBook />} count={128}>
        Themes
      </NavListItem>
    </NavListGroup>
    <NavListGroup
      heading="Library"
      headingAction={
        <IconButton size="xs" label="Add">
          <Plus />
        </IconButton>
      }
    >
      <NavListItem icon={<Component />} count={42}>
        Components
      </NavListItem>
      <NavListItem icon={<Image />} count={310}>
        Assets
      </NavListItem>
    </NavListGroup>
  </NavList>
</div>
```

Nested:

```tsx
<div className="mx-auto w-full max-w-[calc(var(--spacing)*260)]">
  <NavList aria-label="Workspace">
    <NavListGroup>
      <NavListItem icon={<House />}>Home</NavListItem>
      <NavListItem
        icon={<Folder />}
        defaultExpanded
        sub={
          <>
            <NavListSubItem
              defaultExpanded
              sub={
                <>
                  <NavListSubItem href="#pricing" current>
                    Pricing
                  </NavListSubItem>
                  <NavListSubItem href="#checkout">Checkout</NavListSubItem>
                </>
              }
            >
              Orbit Pay
            </NavListSubItem>
            <NavListSubItem href="#field-notes">Field Notes</NavListSubItem>
          </>
        }
      >
        Projects
      </NavListItem>
      <NavListItem icon={<SwatchBook />} count={128}>
        Themes
      </NavListItem>
    </NavListGroup>
    <NavListGroup
      heading="Library"
      headingAction={
        <IconButton size="xs" label="Add">
          <Plus />
        </IconButton>
      }
    >
      <NavListItem icon={<Component />} count={42}>
        Components
      </NavListItem>
    </NavListGroup>
  </NavList>
</div>
```

More examples: Page list zoom menu and pages; Session list sessions. Read them with `npx @caustic-ui/cli show nav-list --depth full`.

## Related

Built from [icon-button](icon-button.md), [menu](menu.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `NavListGroup` in `NavList`, `NavListItem` in `NavListGroup`, `NavListSubItem` in `NavListItem`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
