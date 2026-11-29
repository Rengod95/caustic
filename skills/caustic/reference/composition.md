# Composition: parts, the app shell, common props and state

Load this in step 3 (Expand) and while you build. `npx @caustic-ui/cli show <id> --depth api` is the source for any one
component; this file explains the patterns that hold across all of them.

## Imports and setup

- Everything comes from one entry: `import { Button, Card, CardHeader } from '@caustic-ui/react'`.
- The app imports the stylesheet once: `import '@caustic-ui/react/styles.css'`. It brings Tailwind, the tokens and the
  theme; you do not add a Tailwind config of your own for Caustic.
- Light and dark follow the system. Set `data-theme="light"` or `data-theme="dark"` on `<html>` to force one.
- Icons come from `@caustic-ui/react/icons` (Solar set, CC BY 4.0). Pass them as elements (`icon={<Plus />}`); components size them. The status orbs (`DotOrb`, `ProgressOrb`) come from `@caustic-ui/react/orbs`.

## Compound components and parts

Many components are compounds: a root plus named parts exported next to it, always prefixed with the root name
(`Card` → `CardHeader`, `CardTitle`, `CardBody`, `CardFooter`; `Tabs` → `TabsList`, `TabsTrigger`, `TabsContent`).
`show --depth api` lists each part with its `parent`.

- Render a part only inside its parent (directly or through your own wrappers). A `TabsTrigger` outside `TabsList`, or
  a `DialogFooter` outside `Dialog`, is an error (`compose-outside-parent`).
- Props of a part go on the part: `<CardTitle as="h2">`, not `<Card as="h2">`.
- Required parts are marked; optional parts can be left out. Order follows the examples (`--depth full`).
- Some components take data instead of parts (`Table` takes `columns`, `rows`, `renderCell`; `Stepper` takes `steps`).
  Use whichever the API offers; do not rebuild a data component from parts it does not export.
- Built-from (`uses`, shown at `--depth full`): `CornerRadius` is a `NumberField` with icon buttons, `Sheet` is a `Dialog` at an edge, `ColorPicker` composes
  sliders, number fields and a segmented control. Configure the composite rather than rebuilding it from its pieces.

## The app frame

A tool-style app builds its frame from plain layout (a grid or flex that fills its parent; give the parent a bounded
height, normally `h-dvh`) and five regions:

| Region | Placement | Holds |
|---|---|---|
| titlebar band | `titlebar` | file or project name, undo and redo, status, a mode switch, collaborators, the one main action |
| start | `start` | a `SidePanel` with navigation, pages, layers or files |
| stage | `stage` | the work surface: a canvas, a transcript, a page. Make it the `main` landmark |
| overlay | `overlay` | inside the stage: floating bars, zoom, hints. Children position themselves; the canvas under it stays interactive |
| end | `end` | a `SidePanel` with the inspector or the agent conversation |

- The app handles responsiveness itself (for example the end region becoming a sheet over the stage on narrow widths).
- Add a skip link to the stage when the page has more than one landmark.
- A page that is not a tool (a dashboard, settings) does not need a frame; use a centred page column with
  `SectionHeader`s.
- Canvas marks (`CanvasSelection`, `CanvasGuide`, `FrameLabel`, `CanvasComment`) are positioned in
  canvas coordinates with a `rect` prop and live inside the stage. Floating controls go in the overlay layer.

## The style props

Five props are shared across components and mean the same thing wherever they appear. A component takes an axis only
when that axis changes its look, so check `show --depth api` for the axes this component has, their values and defaults.

| Prop | Values | Meaning |
|---|---|---|
| `variant` | `solid` `subtle` `soft` `outline` `ghost` (some components add their own named values) | emphasis: solid fill, faint fill with a 1px edge (subtle), faint fill, outline edge, or no fill until hover. Components with a single design have no `variant` |
| `size` | `xs` `sm` `md` `lg` (a few add `xl`) | control scale: height, padding, type and icon step together |
| `radius` | `none` `xs` `sm` `md` `lg` `xl` `full` | corner radius of the root; the value is the token name (`md` is `rounded-md`). `full` is for single-piece components only: containers take no `full` |
| `tone` | `neutral` `success` `warning` `danger` `info` | status colour only. Only these components have it: alert, toast, badge, progress, empty-state, loading-indicator, agent-request, avatar, kbd, button, icon-button, chip, checkbox, switch, slider, radio-group. Anywhere else, pass the status of one row through that row's own prop |
| `shadow` | `none` `sm` `md` `lg` | elevation of the root. Only floating components (dialog, popover, menu, toast, floating-bar, date-picker, sheet, canvas-comment, the popups of color-picker and combobox) and card-like surfaces (side-panel, card, well-card, choice-tiles, theme-gallery, property-stack, stack-row, calendar, agent-request, accordion) have it. Controls, editors and canvas marks take none |

- Unset means the component's own default; `show --depth api` states the default and what each value changes.
- Prefer these props to classes. `<Button tone="danger">` keeps contrast and states; a class does not.
- The default `Button` is ink, with no tone. Emphasis comes from `variant`, not from colour.
- `status` colours (`success`, `warning`, `danger`, `info`) mean status, never decoration.
- `radius` should stay concentric: never a larger radius inside a smaller container.
- If `npx @caustic-ui/cli check` reports `prop-unknown` for `tone` or `shadow`, the component does not have that axis. Do not add it
  with classes; use a component that has it, or a status component next to it.

## Controlled and uncontrolled state

Stateful components follow one pattern:

| State | Controlled | Uncontrolled | Change event |
|---|---|---|---|
| value | `value` | `defaultValue` | `onValueChange(value)` |
| open | `open` | `defaultOpen` | `onOpenChange(open)` |
| checked | `checked` | `defaultChecked` | `onCheckedChange(checked)` |

- Use `default*` for a mockup or when nothing else reads the state.
- Use the controlled pair when other UI depends on it (filters that drive a table, a dialog opened from elsewhere).
  Always pass the change handler with the controlled prop.
- Do not mix both on one instance.
- Events are listed under `events` in `show --depth api` with their payload and when they fire.

## Labels and accessibility

- `show --depth api` says when a component needs a label (`a11y.labelRequired`). Give it `aria-label`,
  `aria-labelledby` or its `label` prop; `npx @caustic-ui/cli check` reports a missing one (`prop-missing-label`).
- Icon-only controls always need a label: `<IconButton label="Undo"><Undo2 /></IconButton>`.
- Text props such as `closeLabel` and `sendLabel` exist so the app can translate them; pass real words.
- Keyboard behaviour is built in and listed under `keyboard` (`--depth full`). Do not add your own key handlers for it.
