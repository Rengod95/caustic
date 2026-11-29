# ChoiceGroup

> Pick one or several options from a short set shown at once as answer rows (the default) or cards with room to explain.

- Import: `import { ChoiceGroup, ChoiceGroupItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add choice-group`
- Id: `choice-group`, category form
- Roles: `choice.single`, `choice.multi`, also fits `agent.request`, `input.pick`
- Placement: form, page, overlay, transcript
- Also known as: choice cards, radio cards, pricing plans, plan picker, selectable cards, clarifying question

## When to use

- answer (the default) fits an agent question; card fits 2 to 4 options with a sentence or a price. For a grid of short options use ChoiceTiles.
- The answer layout applies on selection; there is no submit step.
- Often placed with [field](field.md), [button](button.md), [dialog](dialog.md), [message](message.md).

## When not to use

- Use [choice-tiles](choice-tiles.md) instead when a few short options fit best as a grid of equal tiles (an export format, an import source).
- Use [radio-group](radio-group.md) instead when plain labels are enough and the list sits in a dense form.
- Use [segmented-control](segmented-control.md) instead when it is a compact switch between a few short modes.
- Use [select](select.md) instead when there are many options and space is tight.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `layout`: answer*, card. The item layout: answer (the default: rows of an indicator, a label and a hint under a question) or card (whole-card options with a title, description and price). Equal tiles are the separate ChoiceTiles component.
- `columns`: auto*, 1, 2, 3, 4, 5.
- `gap`: auto*, none, xs, sm, md, lg, xl. Space between items. auto keeps the gap of the layout (card 10, answer 6); a token sets it: none 0, xs 4, sm 8, md 12, lg 16, xl 24.
- `variant`: solid, subtle, soft, outline*, ghost. The item face. outline (default): no face, a 1px border edge. subtle: the soft face plus a 1px inside edge (border). soft: the surface-muted face, no edge. solid: the raised face (neutral). ghost: no face and no edge until hover. Every variant inverts when chosen. Hover is the fill-hover overlay.
- `radius`: none, xs, sm, md*, lg, xl. Corner radius of every item by radius token (composite: no full).
- `selection`: invert*, tint. How the chosen item is marked. invert (default): an ink face with paper text, and the indicator inverts with it. tint: no inversion; the chosen item takes the tone wash (neutral: fill-selected) with its text unchanged and a 1px inside edge one step stronger than the resting edge (neutral: border-strong; a tone: its edge). A neutral indicator is an ink disc with a paper dot. Disabled items drop the marking under both values.
- `type`: single*, multiple.
- `size`: xs, sm, md*, lg.

## Props of `ChoiceGroup`

- `children`: `ReactNode`. ChoiceGroupItem items.
- `defaultValue`: `string | string[]`. Uncontrolled initial value(s).
- `disabled`: `boolean`, default `false`. Disables every item (on ChoiceGroupItem: that item). Disabled is a colour, not opacity.
- `question`: `ReactNode`. Labels the group (aria-labelledby) and renders above the items in the voice serif.
- `title`: `string`. ChoiceGroupItem prop. Option name: answer label, card title.
- `value`: `string | string[]`. Controlled value: a string (single) or a list (multiple). On ChoiceGroupItem: the identity of the option.

## Events

- `onValueChange(string | string[])`: an item is selected (single: click, Space, Enter or an arrow key) or toggled (multiple: click or Space)

## Parts

- `ChoiceGroupItem` (inside `ChoiceGroup`). One option. Reads as a radio in single selection and as a checkbox in multiple selection. Props: `description`, `icon`, `price`, `priceUnit`, `title`, `value`.

## Keyboard

- `Tab`: single: enters the group on the chosen item (or any item while none is chosen) and leaves it; multiple: every item is a tab stop
- `ArrowRight / ArrowDown`: single: choose the next item (wraps) and move focus to it
- `ArrowLeft / ArrowUp`: single: choose the previous item (wraps) and move focus to it
- `Space / Enter`: choose (single) or toggle (multiple) the focused item

## Pointer and motion

- pressing an item chooses or toggles it
- card items take the fill-hover overlay on hover and do not move

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The group needs a name: aria-label ("Plan", "Export format") or the question, which names it through aria-labelledby.
- The item is the radio or checkbox; the indicator and icon are decorative (aria-hidden).
- Selection is aria-checked plus the inverted face (ink and paper swap, a luminance change, not hue alone); card and answer items also keep the indicator. Focus is the ring, never the selection.
- Under selection tint the chosen face is a tone wash with a 1px edge, not an inversion: aria-checked and the indicator carry the state.

## Examples

Clarification answer:

```tsx
const Answers = (props: P) => (
  <ChoiceGroup question="Should saved cards show the expiry date?" {...props}>
    <ChoiceGroupItem value="show" title="Show expiry" description="“Card •••• 4242, 08/27”" />
    <ChoiceGroupItem value="hide" title="Hide expiry" description="Shorter rows, details on tap" />
  </ChoiceGroup>
);

<div className="w-400">
  <Answers defaultValue="show" />
</div>
```

Choice cards choice cards:

```tsx
const Plans = (props: P) => (
  <ChoiceGroup layout="card" aria-label="Plan" defaultValue="pro" {...props}>
    <ChoiceGroupItem
      value="starter"
      title="Starter"
      description="1 editor, 3 projects"
      price="$0"
      priceUnit=" / month"
    />
    <ChoiceGroupItem
      value="pro"
      title="Pro"
      description="Unlimited projects"
      price="$24"
      priceUnit=" / month"
    />
    <ChoiceGroupItem
      value="team"
      title="Team"
      description="Roles & audit log"
      price="$64"
      priceUnit=" / month"
    />
  </ChoiceGroup>
);

const Targets = (props: P) => (
  <ChoiceGroup
    layout="card"
    type="multiple"
    aria-label="Export targets"
    defaultValue={['react', 'tokens']}
    {...props}
  >
    <ChoiceGroupItem value="react" title="React" description="Components + Tailwind" />
    <ChoiceGroupItem value="swiftui" title="SwiftUI" description="Views + asset catalog" />
    <ChoiceGroupItem value="tokens" title="Tokens" description="DTCG JSON" />
  </ChoiceGroup>
);

<>
  <Plans />
  <Targets />
</>
```

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `ChoiceGroupItem` in `ChoiceGroup`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
