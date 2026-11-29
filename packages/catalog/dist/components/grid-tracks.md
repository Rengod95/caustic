# GridTracks

> Edit the columns or rows of a grid layout: one row per track with a size and unit (fr, px, Auto), plus remove and a footer slot for an add Button.

- Import: `import { GridTracks } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add grid-tracks`
- Id: `grid-tracks`, category inspector
- Roles: `property.editor`, `collection.list`
- Placement: inspector
- Also known as: grid columns, grid rows, css grid, track sizes, fr units, layout grid

## When to use

- Edit the columns or rows of a grid layout: one row per track with a size and unit (fr, px, Auto), plus remove and a footer slot for an add Button.
- Often placed with [auto-layout](auto-layout.md), [side-panel](side-panel.md).

## When not to use

- Use [auto-layout](auto-layout.md) instead when the whole layout section is needed, not only the tracks.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `size`: xs, sm, md*, lg.

## Props of `GridTracks`

- `autoLabel`: `string`, required. Text of the Auto unit item and the placeholder of an auto track (e.g. "Auto"). Required; no built-in default.
- `defaultTracks`: `TrackList`, default `[{"size":1,"unit":"fr"},{"size":240,"unit":"px"},{"size":null,"unit":"auto"}]`. Uncontrolled initial tracks; unset starts as 1fr, 240px, Auto.
- `disabled`: `boolean`, default `false`. Disables the list and its controls.
- `footer`: `ReactNode`. Layout space under the list for your own action, such as a Button "Add column". The component draws no add action.
- `heading`: `ReactNode`. Optional heading above the list.
- `removeLabel`: `(index: number) => string`, required. aria-label of the remove button of track index (1-based), e.g. "Remove track 1". Required; no built-in default.
- `trackLabel`: `(index: number) => string`, required. aria-label of the size field of track index (1-based), e.g. n => "Track " + n. Required; no built-in default.
- `tracks`: `TrackList`. Controlled tracks. size is null for auto.
- `unitLabel`: `(index: number) => string`, required. aria-label of the unit switch of track index (1-based), e.g. "Track 1 unit". Required; no built-in default.

## Events

- `onTracksChange(TrackList)`: a size is committed, a unit is chosen or a track is removed. An added track comes from your footer Button.

## Keyboard

- `Tab`: field, unit switch, remove, then the next row, then the footer content
- `ArrowRight`: in the unit switch: next unit (ArrowDown too)
- `ArrowLeft`: in the unit switch: previous unit (ArrowUp too)
- `Enter`: commit a typed size / activate remove

## Pointer and motion

- pressing a unit selects it; choosing Auto clears the number
- the remove button deletes its track

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Fields are labelled "Track 1", "Track 2"…; unit switches "Track 1 unit"; remove buttons "Remove track 1".
- The index is decorative text; the field label carries the number.

## Example

Grid tracks sizes:

```tsx
const initial: TrackList = [
  { size: null, unit: 'auto' },
  { size: 1, unit: 'fr' },
  { size: 240, unit: 'px' },
];

function Sample(props: Partial<GridTracksProps>) {
  const [tracks, setTracks] = useState<TrackList>(props.tracks ?? props.defaultTracks ?? initial);
  return (
    <div className="w-272 max-w-full">
      <GridTracks
        heading="Grid tracks"
        trackLabel={(n) => `Track ${n}`}
        unitLabel={(n) => `Track ${n} unit`}
        removeLabel={(n) => `Remove track ${n}`}
        autoLabel="Auto"
        footer={
          <Button
            variant="outline"
            size="sm"
            iconStart={<Plus />}
            className="w-full"
            onClick={() => setTracks([...tracks, { size: 1, unit: 'fr' }])}
          >
            Add column
          </Button>
        }
        {...props}
        tracks={tracks}
        onTracksChange={(next) => {
          setTracks(next);
          props.onTracksChange?.(next);
        }}
      />
    </div>
  );
}

<div className="flex flex-wrap items-start gap-24">
  {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
    <Sample key={size} size={size} heading={`Size ${size}`} />
  ))}
</div>
```

## Related

Built from [icon-button](icon-button.md), [number-field](number-field.md).
Used by [auto-layout](auto-layout.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
