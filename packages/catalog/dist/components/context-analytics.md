# ContextAnalytics

> Show how much of the model context window a session uses, per round and by what fills it.

- Import: `import { ContextAnalytics, ContextAnalyticsRound, ContextAnalyticsSegment } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add context-analytics`
- Id: `context-analytics`, category agent
- Roles: `display.metric`, `display.data`, also fits `agent.plan`
- Placement: end, overlay, page, card
- Also known as: token usage, context window, token budget, usage chart, quota, context breakdown

## When to use

- It has no surface of its own; place it in a Card, a popover or a panel section.
- The chart always has 12 round columns; pad earlier sessions with empty rounds.
- Often placed with [composer](composer.md), [popover](popover.md), [card](card.md).

## When not to use

- Use [progress](progress.md) instead when a single bar of how full the window is will do.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `series`: scene*, tokens, transcript, tools, free.
- `radius`: none, xs, sm*, md, lg, xl. Corner radius of the round columns (BlockRadius2: a container takes no full). The output share inherits it. Default sm, so the squircle corner reads.

## Props of `ContextAnalytics`

- `aria-label`: `string`, required. Accessible name of the figure.
- `defaultSelectedRound`: `number`. Uncontrolled initial selection.
- `freeLabel`: `string`, default `Free`. Label of the trailing Free segment (legend and composition name).
- `roundLabel`: `(round: number, percent: number) => string`. aria-label of one selectable round from its 1-based number and share. Default: (n, p) => `Round ${n}, ${p}% of window`.
- `rounds`: `ContextAnalyticsRoundData[]`, required. Per round: share of the window used (0–100) and the part of it that was output (0–100 of the window; drawn as a share of the column). Fixed 12 columns; missing rounds render as the 4% stub.
- `roundsLabel`: `string`, default `Rounds`. aria-label of the rounds group. Pass the translated name; the English default is kept for existing callers.
- `segments`: `ContextAnalyticsSegmentData[]`, required. Composition, in percent of the window. A trailing Free segment is added automatically.
- `selectedRound`: `number`. Index of the selected round (ring). Controlled.
- `share`: `ReactNode`. Right summary text.
- `size`: `'xs' | 'sm' | 'md' | 'lg'`. Rounds height and composition bar: xs 48 / 6px, sm 64 / 8px, md 80 (size-rounds-h) / 10px, lg 80 / 12px (the scale has no taller rounds step). Type and legend stay.
- `summary`: `ReactNode`. Left summary text.
- `variant`: `'solid' | 'subtle' | 'soft' | 'outline' | 'ghost'`. The round columns. solid = ink; subtle = the track with a 1px border edge; soft (default) = the track; outline = a 1px border hairline, no fill; ghost = no column, only the output share. The selected ring replaces the hairline.

## Events

- `onSelectedRoundChange(number)`: a round column is chosen by pointer or keyboard

## Parts

- `ContextAnalyticsRound`. The column of one round. Sized by custom properties so heights are runtime data, not classes. Props: `out`, `selected`, `total`.
- `ContextAnalyticsSegment`. One share of the context, coloured by its series. Props: `series`, `value`.

## Keyboard

- `Tab`: moves to the selected round, then out; rounds are a roving group
- `ArrowLeft`: selects the previous round with data
- `ArrowRight`: selects the next round with data
- `Home`: selects the first round
- `End`: selects the last round with data

## Pointer and motion

- pressing a round selects it; the caller updates summary and share
- rounds without data are not selectable

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The summary row and the legend state the numbers in text; the bars are not the only carrier. The composition bar has role="img" with a label listing each part and its share.
- Each selectable round is a button (visually the column) with an aria-label "Round N, X% of window" and aria-pressed; stubs are aria-hidden. The 24px minimum hit is met by padding the button, not by the column box.
- Series are told apart by the legend text, not by colour alone. Category tokens must reach 3:1 against surface and bg (non-text).
- Data marks use the category family only (category-blue for the output share and the scene series, fill.pressed for the column and Free); no status tone is used for data, and no accent.

## Example

Context analytics:

```tsx
const ROUNDS: ContextAnalyticsRoundData[] = [
  { total: 22, out: 6 },
  { total: 35, out: 8 },
  { total: 41, out: 5 },
  { total: 48, out: 12 },
  { total: 55, out: 9 },
  { total: 52, out: 7 },
  { total: 64, out: 14 },
  { total: 70, out: 10 },
  { total: 0, out: 0 },
  { total: 0, out: 0 },
  { total: 0, out: 0 },
  { total: 0, out: 0 },
];

const segments = (series: ContextAnalyticsSeries = 'scene') => [
  { label: 'Scene', value: 34, series },
  { label: 'Tokens', value: 22, series: 'tokens' as const },
  { label: 'Transcript', value: 18, series: 'transcript' as const },
  { label: 'Tools', value: 10, series: 'tools' as const },
];

<ContextAnalytics
  aria-label="Context usage"
  rounds={ROUNDS}
  defaultSelectedRound={6}
  segments={segments()}
  summary="Round 7, 18.4k in, 1.2k out"
  share="42% of window"
/>
```

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
