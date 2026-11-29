# Combobox

> Choose from a long list by typing to filter it, inline in a form or from a compact trigger.

- Import: `import { Combobox, ComboboxOption, ComboboxRow, ComboboxTile } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add combobox`
- Id: `combobox`, category form
- Roles: `input.pick`, also fits `input.text`, `property.editor`
- Placement: form, inspector, toolbar, overlay
- Also known as: autocomplete, typeahead, searchable select, autosuggest, font picker, model picker, filter list

## When to use

- popup mode keeps the field compact for inspector rows and toolbars; inline mode suits forms.
- Options can carry a leading swatch, icon or tile, a description and a badge before you reach for renderOption.
- Often placed with [field](field.md), [picker-trigger](picker-trigger.md), [badge](badge.md), [popover](popover.md).

## When not to use

- Use [select](select.md) instead when there are about seven options or fewer and typing adds nothing.
- Use [tag-input](tag-input.md) instead when the user enters several free values rather than one from a list.
- Use [menu](menu.md) instead when the list holds commands to run, not a value to keep.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `mode`: inline*, popup.
- `variant`: outline*, solid, subtle, soft, ghost.
- `addons`: true, false*.
- `size`: xs, sm, md*, lg.

## Props of `Combobox`

- `children`: `ReactNode`.
- `containerClassName`: `string`. Class names for the outer field container.
- `defaultInputValue`: `string`, default ``. Uncontrolled initial text, for example “acc”.
- `defaultOpen`: `boolean`, default `false`. Uncontrolled initial visibility.
- `defaultValue`: `string`, default ``. Uncontrolled initial value.
- `disabled`: `boolean`. Disables the field (the Input, or the trigger: the panel cannot open).
- `emptyMessage`: `ReactNode`. Shown when nothing matches.
- `filter`: `(label: string, query: string) => boolean`. Defaults to a case-insensitive substring match of the label or a text description.
- `footer`: `ReactNode`. popup mode: ComboboxRow elements after the listbox (model menu "Connect provider…").
- `groups`: `ComboboxGroupData[]`, default `[]`. Options under headings, a separator between groups. A group declared without options keeps its heading while the search is empty (a provider that is not connected).
- `inputValue`: `string`. Controlled text of the search input.
- `invalid`: `boolean`, default `false`.
- `listLabel`: `string`. aria-label of the listbox (e.g. "Search results"). Defaults to the aria-label prop (the field name); there is no built-in English fallback.
- `mixedLabel`: `string`. Text shown while mixed; also passed to triggerLabel. Required whenever mixed can be true; no built-in default.
- `open`: `boolean`. Controlled list (inline) or panel (popup) visibility. inline: defaults to open while the input is focused and the text is not empty.
- `options`: `ComboboxOptionData[]`, default `[]`. Data-driven options; or pass ComboboxOption children. They come before the groups.
- `popupLabel`: `string`. popup mode: aria-label of the panel (dialog); defaults to aria-label.
- `radius`: `'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'`. Corner of the field (the inline search Input or the popup trigger; both take it) and of the floating listbox or panel.
- `renderOption`: `(option: ComboboxOptionData, state: ComboboxOptionState) => ReactNode`. Draws the text part of an option (font picker: the name in its face and a meta line). The leading, meta, badge and check stay the component’s.
- `resultsLabel`: `((count: number) => string)`. Builds the polite announcement while the list is open (e.g. n => `${n} results`). Required for a screen reader to hear the count; when omitted the region stays empty. No built-in default.
- `searchLabel`: `string`. popup mode: aria-label of the search field; defaults to aria-label.
- `selected`: `boolean`. Marks the first option as chosen while no value is set.
- `shadow`: `'none' | 'sm' | 'md' | 'lg'`. Elevation of the floating listbox or panel. Not the field, which is flat.
- `trigger`: `ReactElement | null`. popup mode: the trigger element (wrapped by a Radix Popover trigger). Unset = the default trigger; null = no trigger (in place: the panel alone, always open).
- `triggerContent`: `| ReactNode
    | ((option: ComboboxOptionData | undefined, state: { mixed: boolean }) => ReactNode)`. popup mode: content of the default trigger, from the chosen option (undefined when none or mixed). Defaults to its label (the mixedLabel while mixed).
- `triggerLabel`: `(label: string | undefined) => string`. popup mode: accessible name of the default trigger from the chosen label or the mixed label (f => f ? `Font: ${f}` : "Font"). Unset: aria-label, else the visible value.
- `value`: `string | null`. Controlled chosen option value.

## Events

- `onSelect(SyntheticEvent<HTMLInputElement, Event>)`: a ComboboxRow is activated (ComboboxRow prop); the panel stays open
- `onInputValueChange(string)`: the user types
- `onOpenChange(boolean)`: the list or panel opens, or Escape, a choice or an outside press closes it
- `onValueChange(string)`: an option is chosen; inline mode: the input text becomes its label; popup mode: the panel closes and focus returns to the trigger

## Parts

- `ComboboxOption`. Declarative option. It renders nothing itself: Combobox reads its props, so it can filter and highlight. Props: `badge`, `description`, `disabled`, `label`, `leading`, `meta`, `value`.
- `ComboboxRow`. A footer row: an action after the options, not an option (Tab stop, button). Props: `leading`, `onSelect`, `shimmer`.
- `ComboboxTile` (inside `ComboboxRow`). 18px leading tile: one capital or a small glyph. aria-hidden.

## Keyboard

- `a–z`: types into the search input and filters the list
- `ArrowDown`: inline: open the list if closed; highlight the next option (wraps). popup trigger: open the panel. DOM focus stays on the input; aria-activedescendant follows
- `ArrowUp`: highlight the previous option
- `Home`: inline: caret to start. popup: highlight the first option
- `End`: popup: highlight the last option
- `Enter`: choose the highlighted option
- `Escape`: inline: close the list; a second Escape clears the text. popup: close the panel and return focus to the trigger
- `Tab`: inline: close the list and move on; popup: move from the search to the footer rows

## Pointer and motion

- pressing the input opens the list when the text is not empty (inline); pressing the trigger toggles the panel (popup)
- hovering an option highlights it
- pressing an option chooses it (inline: fills the input with its label) and closes the list or panel
- pressing a footer row calls its onSelect; the panel stays open
- pressing outside closes it

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The search input carries role="combobox", aria-expanded, aria-controls (listbox id), aria-autocomplete="list" and aria-activedescendant; options need stable ids.
- Wrap in Field for the visible label; the listbox is labelled by it.
- Announce the number of results in a visually hidden polite region (“4 results”) built by resultsLabel. The listbox name is listLabel, else the aria-label prop. There is no fallback to "Results".
- The <mark> highlight is decorative; do not rely on it alone to show the match (the text is also in the input).
- popup mode: the trigger has aria-haspopup="dialog" and aria-expanded; the panel is a dialog labelled by popupLabel; the search inside is the combobox. Footer rows are buttons after the listbox, not options. Tiles, the check and the trigger sample are aria-hidden.
- No built-in English: triggerLabel, searchLabel, placeholder, listLabel, popupLabel, mixedLabel, emptyMessage, group labels and row text are supplied by your code.
- The footer row text uses text-tertiary under its shimmer; it must pass 4.5:1 on the raised surface. The shimmer only brightens it toward text.

## Examples

Trigger variants:

```tsx
const fonts: ComboboxOptionData[] = [
  { value: 'Newsreader', label: 'Newsreader' },
  { value: 'Geist', label: 'Geist', badge: <Badge radius="xs">Project</Badge> },
  { value: 'Pretendard Variable', label: 'Pretendard Variable' },
  {
    value: 'Tiempos Text',
    label: 'Tiempos Text',
    badge: (
      <Badge tone="warning" icon={<TriangleAlert />}>
        Missing
      </Badge>
    ),
  },
];

<div className="grid w-full max-w-440 grid-cols-2 gap-12">
  {(['solid', 'subtle', 'soft', 'outline', 'ghost'] as const).map((v) => (
    <Combobox
      key={v}
      mode="popup"
      variant={v}
      aria-label={v}
      defaultValue="Geist"
      options={fonts}
    />
  ))}
</div>
```

Select and combobox:

```tsx
const swatch = (color: string) => (
  <span
    data-slot="combobox-swatch"
    className="inline-flex size-icon-md shrink-0 rounded-full bg-(--swatch) shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)]"
    style={cssVars({ '--swatch': `var(--cs-color-${color})` })}
  />
);

const resultsLabel = (n: number) => `${n} results`;

const tokens = [
  {
    value: 'color/accent/solid',
    label: 'color/accent/solid',
    meta: 'color',
    leading: swatch('surface-inverse'),
  },
  {
    value: 'color/accent/soft',
    label: 'color/accent/soft',
    meta: 'color',
    leading: swatch('fill-selected'),
  },
  {
    value: 'color/accent/text',
    label: 'color/accent/text',
    meta: 'color',
    leading: swatch('text'),
  },
  { value: 'space/accent-gap', label: 'space/accent-gap', meta: 'dimension', leading: <Ruler /> },
];

<div className="grid w-full max-w-440 gap-16">
  <Field label="Role">
    <Select aria-label="Role" defaultValue="editor">
      <SelectOption value="editor">Editor</SelectOption>
      <SelectOption value="viewer">Viewer</SelectOption>
      <SelectOption value="admin">Admin</SelectOption>
    </Select>
  </Field>
  <Field label="Country">
    <Select aria-label="Country" placeholder="Select a country">
      <SelectOption value="kr">South Korea</SelectOption>
      <SelectOption value="us">United States</SelectOption>
    </Select>
  </Field>
  <Field label="Bind to token" className="max-w-320">
    <ComboboxInPlace.Provider value>
      <Combobox
        aria-label="Search tokens"
        resultsLabel={resultsLabel}
        defaultInputValue="acc"
        selected
        options={tokens}
      />
    </ComboboxInPlace.Provider>
  </Field>
</div>
```

More examples: Font picker open; Model menu. Read them with `npx @caustic-ui/cli show combobox --depth full`.

## Related

Built from [field](field.md), [input](input.md), [menu](menu.md), [picker-trigger](picker-trigger.md), [select](select.md).
Used by [command-palette](command-palette.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `ComboboxTile` in `ComboboxRow`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
