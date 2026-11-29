---
version: alpha
name: Caustic
description: "A calm, neutral design language for product screens and agent tools. Emphasis is ink, color means state or category, depth has one cue per element."
colors:
  light:
    bg: "#f7f7f7"
    bg-sunken: "#ededed"
    surface: "#fdfdfd"
    surface-raised: "#fdfdfd"
    surface-muted: "#ededed"
    surface-inverse: "#070707"
    scrim: "#0707073d"
    text: "#070707"
    text-secondary: "#585858"
    text-tertiary: "#636363"
    text-disabled: "#8c8c8c"
    text-inverse: "#fdfdfd"
    text-inverse-secondary: "#fdfdfdbf"
    fill-inverse: "#fdfdfd26"
    track-off: "#696969"
    border-subtle: "#0707070d"
    border: "#07070714"
    border-strong: "#0707071f"
    fill-hover: "#0707070d"
    fill-pressed: "#07070714"
    fill-selected: "#0707071f"
    focus-ring: "#070707"
    success: "#00a149"
    success-text: "#027835"
    success-wash: "#dcf7e1"
    success-edge: "#7bee98"
    success-solid: "#25d367"
    success-on: "#002d0f"
    warning: "#ad8604"
    warning-text: "#826404"
    warning-wash: "#fbedcd"
    warning-edge: "#fdca3a"
    warning-solid: "#d9aa17"
    warning-on: "#2f2200"
    danger: "#d73817"
    danger-text: "#c52f0f"
    danger-wash: "#ffe9e4"
    danger-edge: "#ffa28d"
    danger-solid: "#d73817"
    danger-on: "#fdfdfd"
    info: "#0094ce"
    info-text: "#016f9b"
    info-wash: "#dff2fd"
    info-edge: "#9edafe"
    info-solid: "#1cb8fc"
    info-on: "#00283b"
    category-green: "#25d367"
    category-green-face: "#7bee98"
    category-green-edge: "#25d36766"
    category-green-ink: "#002d0f"
    category-yellow: "#d9aa17"
    category-yellow-face: "#fdca3a"
    category-yellow-edge: "#d9aa1766"
    category-yellow-ink: "#2f2200"
    category-coral: "#ec4e2f"
    category-coral-face: "#ffa28d"
    category-coral-edge: "#ec4e2f66"
    category-coral-ink: "#380400"
    category-blue: "#1cb8fc"
    category-blue-face: "#9edafe"
    category-blue-edge: "#1cb8fc66"
    category-blue-ink: "#00283b"
    category-purple: "#8a70fc"
    category-purple-face: "#b4abfd"
    category-purple-edge: "#8a70fc66"
    category-purple-ink: "#260c5d"
    category-cobalt: "#4187fc"
    category-cobalt-face: "#8eb8fd"
    category-cobalt-edge: "#4187fc66"
    category-cobalt-ink: "#001f56"
    category-teal: "#1ac6de"
    category-teal-face: "#59e7fe"
    category-teal-edge: "#1ac6de66"
    category-teal-ink: "#002a30"
    category-orange: "#fd8d18"
    category-orange-face: "#fec397"
    category-orange-edge: "#fd8d1866"
    category-orange-ink: "#3a1b00"
    category-pink: "#e253ae"
    category-pink-face: "#ffa2d7"
    category-pink-edge: "#e253ae66"
    category-pink-ink: "#450030"
    syntax-keyword: "#b82989"
    syntax-string: "#027835"
    syntax-property: "#016f9b"
    syntax-number: "#9b540c"
    syntax-function: "#105fd9"
    syntax-type: "#0a7381"
    syntax-comment: "#636363"
    media-on: "#ffffff"
    media-on-muted: "#ffffffd1"
    media-scrim: "#0000008c"
    media-shade: "#000000"
    swatch-edge: "#0000001a"
    control-thumb: "#fdfdfd"
    canvas-handle: "#fdfdfd"
    canvas-guide-on: "#450030"
    canvas-hover: "#0094ce99"
    canvas-marquee: "#0094ce24"
    canvas-artboard: "#fdfdfd"
    primary: "{colors.light.surface-inverse}"
  dark:
    bg: "#070707"
    bg-sunken: "#020202"
    surface: "#121212"
    surface-raised: "#1c1c1c"
    surface-muted: "#2b2b2b"
    surface-inverse: "#f7f7f7"
    scrim: "#00000080"
    text: "#f7f7f7"
    text-secondary: "#b1b1b1"
    text-tertiary: "#989898"
    text-disabled: "#696969"
    text-inverse: "#070707"
    text-inverse-secondary: "#070707bf"
    fill-inverse: "#07070726"
    track-off: "#585858"
    border-subtle: "#ffffff0d"
    border: "#ffffff14"
    border-strong: "#ffffff1f"
    fill-hover: "#ffffff0d"
    fill-pressed: "#ffffff14"
    fill-selected: "#ffffff1f"
    focus-ring: "#f7f7f7"
    success: "#25d367"
    success-text: "#45e77a"
    success-wash: "#0c2e16"
    success-edge: "#005e28"
    success-solid: "#25d367"
    success-on: "#002d0f"
    warning: "#d9aa17"
    warning-text: "#f8c20d"
    warning-wash: "#312504"
    warning-edge: "#614900"
    warning-solid: "#d9aa17"
    warning-on: "#2f2200"
    danger: "#ec4e2f"
    danger-text: "#fe6749"
    danger-wash: "#42170e"
    danger-edge: "#8c1f07"
    danger-solid: "#d73817"
    danger-on: "#fdfdfd"
    info: "#1cb8fc"
    info-text: "#4bc1fd"
    info-wash: "#0c2a39"
    info-edge: "#135372"
    info-solid: "#1cb8fc"
    info-on: "#00283b"
    category-green: "#25d367"
    category-green-face: "#7bee98"
    category-green-edge: "#25d36766"
    category-green-ink: "#002d0f"
    category-yellow: "#d9aa17"
    category-yellow-face: "#fdca3a"
    category-yellow-edge: "#d9aa1766"
    category-yellow-ink: "#2f2200"
    category-coral: "#ec4e2f"
    category-coral-face: "#ffa28d"
    category-coral-edge: "#ec4e2f66"
    category-coral-ink: "#380400"
    category-blue: "#1cb8fc"
    category-blue-face: "#9edafe"
    category-blue-edge: "#1cb8fc66"
    category-blue-ink: "#00283b"
    category-purple: "#8a70fc"
    category-purple-face: "#b4abfd"
    category-purple-edge: "#8a70fc66"
    category-purple-ink: "#260c5d"
    category-cobalt: "#4187fc"
    category-cobalt-face: "#8eb8fd"
    category-cobalt-edge: "#4187fc66"
    category-cobalt-ink: "#001f56"
    category-teal: "#1ac6de"
    category-teal-face: "#59e7fe"
    category-teal-edge: "#1ac6de66"
    category-teal-ink: "#002a30"
    category-orange: "#fd8d18"
    category-orange-face: "#fec397"
    category-orange-edge: "#fd8d1866"
    category-orange-ink: "#3a1b00"
    category-pink: "#e253ae"
    category-pink-face: "#ffa2d7"
    category-pink-edge: "#e253ae66"
    category-pink-ink: "#450030"
    syntax-keyword: "#fb72c6"
    syntax-string: "#45e77a"
    syntax-property: "#4bc1fd"
    syntax-number: "#fd8d18"
    syntax-function: "#4187fc"
    syntax-type: "#1ac6de"
    syntax-comment: "#989898"
    media-on: "#ffffff"
    media-on-muted: "#ffffffd1"
    media-scrim: "#0000008c"
    media-shade: "#000000"
    swatch-edge: "#0000001a"
    control-thumb: "#fdfdfd"
    canvas-handle: "#fdfdfd"
    canvas-guide-on: "#450030"
    canvas-hover: "#0094ce99"
    canvas-marquee: "#0094ce24"
    canvas-artboard: "#fdfdfd"
    primary: "{colors.dark.surface-inverse}"
typography:
  caption:
    fontFamily: "Geist"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.455
    letterSpacing: "0.01em"
  small:
    fontFamily: "Geist"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.01em"
  body:
    fontFamily: "Geist"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.385
    letterSpacing: "0.007em"
  prose:
    fontFamily: "Geist"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  title-sm:
    fontFamily: "Geist"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.467
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Geist"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.412
    letterSpacing: "-0.015em"
  title-lg:
    fontFamily: "Geist"
    fontSize: "21px"
    fontWeight: 600
    lineHeight: 1.333
    letterSpacing: "-0.02em"
  stat:
    fontFamily: "Geist"
    fontSize: "27px"
    fontWeight: 600
    lineHeight: 1.185
    letterSpacing: "-0.02em"
  display:
    fontFamily: "Geist"
    fontSize: "35px"
    fontWeight: 600
    lineHeight: 1.143
    letterSpacing: "-0.02em"
  code-sm:
    fontFamily: "Geist Mono"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.455
  code:
    fontFamily: "Geist Mono"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.538
rounded:
  none: "0px"
  xs: "4px"
  sm: "8px"
  md: "14px"
  lg: "20px"
  xl: "24px"
  full: "999px"
spacing:
  gap-xs: "4px"
  gap-sm: "8px"
  gap-md: "12px"
  gap-lg: "16px"
  gap-xl: "24px"
  gap-2xl: "32px"
  pad-control-x: "8px"
  pad-control-y: "4px"
  pad-card: "12px"
  pad-panel: "16px"
  pad-page: "24px"
motion:
  state-change:
    duration: "120ms"
    delay: "0ms"
    timingFunction: "cubic-bezier(0.2, 0, 0, 1)"
  surface-enter:
    duration: "180ms"
    delay: "0ms"
    timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
  surface-exit:
    duration: "120ms"
    delay: "0ms"
    timingFunction: "cubic-bezier(0.4, 0, 1, 1)"
  layout-move:
    duration: "220ms"
    delay: "0ms"
    timingFunction: "cubic-bezier(0.77, 0, 0.175, 1)"
  panel-enter:
    duration: "280ms"
    delay: "0ms"
    timingFunction: "cubic-bezier(0.32, 0.72, 0, 1)"
components:
  button-primary:
    backgroundColor: "{colors.light.surface-inverse}"
    textColor: "{colors.light.text-inverse}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: "28px"
  card:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.text}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad-card}"
  popover:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.light.text}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad-card}"
  alert-danger:
    backgroundColor: "{colors.light.danger-wash}"
    textColor: "{colors.light.danger-text}"
    rounded: "{rounded.md}"
    padding: "{spacing.pad-card}"
  dialog-scrim:
    backgroundColor: "{colors.light.scrim}"
---

# Caustic design language

## Overview

Caustic is a calm, neutral interface language for product screens and tools that host agents. The chrome is gray. Emphasis is ink: the primary action is the inverse of the page, dark on a light page and light on a dark page, and there is no tinted accent. Color carries meaning only: status colors show state, category colors show category. Surfaces are opaque, and each element shows depth with one cue. Motion is quick and has a job. Everything works in a light and a dark theme from the same token names.

Read the values in this file, then use the utilities of the same names (`bg-surface`, `text-text-secondary`, `rounded-md`). Do not write literal colors or lengths. The full list of components is in `llms.txt`.

## Colors

Every color is a semantic token with a light and a dark value (Caustic 1.1.0). Components read only these tokens. The theme changes the value; the name stays. Never use a `dark:` variant.

- **Surfaces.** Four depths: `bg-sunken` below `bg` below `surface`, which is level with `surface-raised`. Two fills: the pale `surface-muted` and the deep `surface-inverse`.
- **Text.** `text`, `text-secondary`, `text-tertiary`, `text-disabled`, `text-inverse`, `text-inverse-secondary`. Use `text` for primary text, `text-secondary` for descriptions and `text-tertiary` for metadata.
- **Lines and states.** `fill-inverse`, `track-off`, `border-subtle`, `border`, `border-strong`, `fill-hover`, `fill-pressed`, `fill-selected`, `focus-ring`. Hover, pressed and selected are translucent layers over the surface below; never define a hover color per surface.
- **Status.** `success`, `warning`, `danger` and `info`, each with a mark, `-text`, `-wash`, `-edge`, `-solid` and `-on` token. Status colors show state and nothing else.
- **Category.** Nine hues, each with a mark, `-face` and `-ink` token, for dots, tiles and chips that name a category. The name beside a dot is set in `text`.
- **Primary.** `primary` is the ink fill, the same value as `surface-inverse` in each theme.

### Backgrounds and surfaces

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#f7f7f7` | `#070707` | Page background behind every other surface. Use as `bg-bg`. |
| `bg-sunken` | `#ededed` | `#020202` | Recessed area below the page level: wells, code blocks, track backgrounds. Use as `bg-bg-sunken`. |
| `surface` | `#fdfdfd` | `#121212` | Resting card, panel, field and dialog surface. Use as `bg-surface`. |
| `surface-raised` | `#fdfdfd` | `#1c1c1c` | Surface that floats above other surfaces, such as a popover, menu or toast. Use as `bg-surface-raised` together with one elevation shadow. |
| `surface-muted` | `#ededed` | `#2b2b2b` | Pale fill for a quiet control, tag or track on a surface. Use as `bg-surface-muted`. |
| `surface-inverse` | `#070707` | `#f7f7f7` | Deep fill for the primary button and for emphasis. Pair with `text-inverse`. Use as `bg-surface-inverse`. |
| `scrim` | `#0707073d` | `#00000080` | Dim layer behind a modal dialog or sheet. Translucent, so the page stays visible. |

### Text

| Token | Light | Dark | Use |
|---|---|---|---|
| `text` | `#070707` | `#f7f7f7` | Primary text and icons. Use as `text-text`. |
| `text-secondary` | `#585858` | `#b1b1b1` | Descriptions, secondary labels and supporting copy. Use as `text-text-secondary`. |
| `text-tertiary` | `#636363` | `#989898` | Metadata, placeholders and hints. Use as `text-text-tertiary`. |
| `text-disabled` | `#8c8c8c` | `#696969` | Text and icons of a disabled control. It is not measured for contrast. |
| `text-inverse` | `#fdfdfd` | `#070707` | Text and icons on `surface-inverse` and other deep fills. |
| `text-inverse-secondary` | `#fdfdfdbf` | `#070707bf` | Secondary text and icons on `surface-inverse` and other deep fills. |

### Lines and state layers

| Token | Light | Dark | Use |
|---|---|---|---|
| `fill-inverse` | `#fdfdfd26` | `#07070726` | Faint translucent layer on a deep fill, such as a hovered or selected row on `surface-inverse`. |
| `track-off` | `#696969` | `#585858` | Track of a switch that is off. |
| `border-subtle` | `#0707070d` | `#ffffff0d` | Faintest line: dividers inside a surface and the resting edge of a card. |
| `border` | `#07070714` | `#ffffff14` | Default line: field outlines, table rules and separators. |
| `border-strong` | `#0707071f` | `#ffffff1f` | Emphasized line: a focused edge, a selected outline or a divider that must stay visible. |
| `fill-hover` | `#0707070d` | `#ffffff0d` | Translucent layer over any surface while the pointer is over it. Never define a separate hover color. |
| `fill-pressed` | `#07070714` | `#ffffff14` | Translucent layer over any surface while it is pressed. |
| `fill-selected` | `#0707071f` | `#ffffff1f` | Translucent layer over a selected row, item or tab. |
| `focus-ring` | `#070707` | `#f7f7f7` | Outer ring of a keyboard-focused control. |

### Status

| Token | Light | Dark | Use |
|---|---|---|---|
| `success` | `#00a149` | `#25d367` | Mark for success: a completed action, an added line, an enabled state. Draws dots, icons and chart marks, never body text. |
| `success-text` | `#027835` | `#45e77a` | Text and icon ink for success on `bg`, `surface` or the success wash. |
| `success-wash` | `#dcf7e1` | `#0c2e16` | Pale fill behind success content: an alert, a badge or a diff line. |
| `success-edge` | `#7bee98` | `#005e28` | Border of a success alert, badge or field. |
| `success-solid` | `#25d367` | `#25d367` | Strong fill of a success button or badge. Pair the label with `success-on`. |
| `success-on` | `#002d0f` | `#002d0f` | Label and icon color on `success-solid`. |
| `warning` | `#ad8604` | `#d9aa17` | Mark for warning: something that needs attention before it goes wrong. Draws dots, icons and chart marks, never body text. |
| `warning-text` | `#826404` | `#f8c20d` | Text and icon ink for warning on `bg`, `surface` or the warning wash. |
| `warning-wash` | `#fbedcd` | `#312504` | Pale fill behind warning content: an alert, a badge or a diff line. |
| `warning-edge` | `#fdca3a` | `#614900` | Border of a warning alert, badge or field. |
| `warning-solid` | `#d9aa17` | `#d9aa17` | Strong fill of a warning button or badge. Pair the label with `warning-on`. |
| `warning-on` | `#2f2200` | `#2f2200` | Label and icon color on `warning-solid`. |
| `danger` | `#d73817` | `#ec4e2f` | Mark for danger: an error, a failure, a removed line or a destructive action. Draws dots, icons and chart marks, never body text. |
| `danger-text` | `#c52f0f` | `#fe6749` | Text and icon ink for danger on `bg`, `surface` or the danger wash. |
| `danger-wash` | `#ffe9e4` | `#42170e` | Pale fill behind danger content: an alert, a badge or a diff line. |
| `danger-edge` | `#ffa28d` | `#8c1f07` | Border of a danger alert, badge or field. |
| `danger-solid` | `#d73817` | `#d73817` | Strong fill of a danger button or badge. Pair the label with `danger-on`. |
| `danger-on` | `#fdfdfd` | `#fdfdfd` | Label and icon color on `danger-solid`. |
| `info` | `#0094ce` | `#1cb8fc` | Mark for info: neutral information and guidance. Draws dots, icons and chart marks, never body text. |
| `info-text` | `#016f9b` | `#4bc1fd` | Text and icon ink for info on `bg`, `surface` or the info wash. |
| `info-wash` | `#dff2fd` | `#0c2a39` | Pale fill behind info content: an alert, a badge or a diff line. |
| `info-edge` | `#9edafe` | `#135372` | Border of a info alert, badge or field. |
| `info-solid` | `#1cb8fc` | `#1cb8fc` | Strong fill of a info button or badge. Pair the label with `info-on`. |
| `info-on` | `#00283b` | `#00283b` | Label and icon color on `info-solid`. |

### Category

| Token | Light | Dark | Use |
|---|---|---|---|
| `category-green` | `#25d367` | `#25d367` | Mark for the green category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-green-face` | `#7bee98` | `#7bee98` | Pale face of a green category chip or tile. |
| `category-green-edge` | `#25d36766` | `#25d36766` | Border of a green category chip or tile. |
| `category-green-ink` | `#002d0f` | `#002d0f` | Ink on `category-green-face`. |
| `category-yellow` | `#d9aa17` | `#d9aa17` | Mark for the yellow category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-yellow-face` | `#fdca3a` | `#fdca3a` | Pale face of a yellow category chip or tile. |
| `category-yellow-edge` | `#d9aa1766` | `#d9aa1766` | Border of a yellow category chip or tile. |
| `category-yellow-ink` | `#2f2200` | `#2f2200` | Ink on `category-yellow-face`. |
| `category-coral` | `#ec4e2f` | `#ec4e2f` | Mark for the coral category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-coral-face` | `#ffa28d` | `#ffa28d` | Pale face of a coral category chip or tile. |
| `category-coral-edge` | `#ec4e2f66` | `#ec4e2f66` | Border of a coral category chip or tile. |
| `category-coral-ink` | `#380400` | `#380400` | Ink on `category-coral-face`. |
| `category-blue` | `#1cb8fc` | `#1cb8fc` | Mark for the blue category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-blue-face` | `#9edafe` | `#9edafe` | Pale face of a blue category chip or tile. |
| `category-blue-edge` | `#1cb8fc66` | `#1cb8fc66` | Border of a blue category chip or tile. |
| `category-blue-ink` | `#00283b` | `#00283b` | Ink on `category-blue-face`. |
| `category-purple` | `#8a70fc` | `#8a70fc` | Mark for the purple category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-purple-face` | `#b4abfd` | `#b4abfd` | Pale face of a purple category chip or tile. |
| `category-purple-edge` | `#8a70fc66` | `#8a70fc66` | Border of a purple category chip or tile. |
| `category-purple-ink` | `#260c5d` | `#260c5d` | Ink on `category-purple-face`. |
| `category-cobalt` | `#4187fc` | `#4187fc` | Mark for the cobalt category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-cobalt-face` | `#8eb8fd` | `#8eb8fd` | Pale face of a cobalt category chip or tile. |
| `category-cobalt-edge` | `#4187fc66` | `#4187fc66` | Border of a cobalt category chip or tile. |
| `category-cobalt-ink` | `#001f56` | `#001f56` | Ink on `category-cobalt-face`. |
| `category-teal` | `#1ac6de` | `#1ac6de` | Mark for the teal category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-teal-face` | `#59e7fe` | `#59e7fe` | Pale face of a teal category chip or tile. |
| `category-teal-edge` | `#1ac6de66` | `#1ac6de66` | Border of a teal category chip or tile. |
| `category-teal-ink` | `#002a30` | `#002a30` | Ink on `category-teal-face`. |
| `category-orange` | `#fd8d18` | `#fd8d18` | Mark for the orange category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-orange-face` | `#fec397` | `#fec397` | Pale face of a orange category chip or tile. |
| `category-orange-edge` | `#fd8d1866` | `#fd8d1866` | Border of a orange category chip or tile. |
| `category-orange-ink` | `#3a1b00` | `#3a1b00` | Ink on `category-orange-face`. |
| `category-pink` | `#e253ae` | `#e253ae` | Mark for the pink category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-pink-face` | `#ffa2d7` | `#ffa2d7` | Pale face of a pink category chip or tile. |
| `category-pink-edge` | `#e253ae66` | `#e253ae66` | Border of a pink category chip or tile. |
| `category-pink-ink` | `#450030` | `#450030` | Ink on `category-pink-face`. |

### Syntax highlighting

| Token | Light | Dark | Use |
|---|---|---|---|
| `syntax-keyword` | `#b82989` | `#fb72c6` | Language keywords in code, such as `if` and `return`. |
| `syntax-string` | `#027835` | `#45e77a` | String and template literals in code. |
| `syntax-property` | `#016f9b` | `#4bc1fd` | Property names and attributes in code. |
| `syntax-number` | `#9b540c` | `#fd8d18` | Numbers and constants in code. |
| `syntax-function` | `#105fd9` | `#4187fc` | Function and method names in code. |
| `syntax-type` | `#0a7381` | `#1ac6de` | Type and class names in code. |
| `syntax-comment` | `#636363` | `#989898` | Comments in code. |

### Fixed colors for media, swatches and the canvas

| Token | Light | Dark | Use |
|---|---|---|---|
| `media-on` | `#ffffff` | `#ffffff` | Text and icons drawn over a photo or video. Fixed white in both themes. |
| `media-on-muted` | `#ffffffd1` | `#ffffffd1` | Secondary text and icons drawn over a photo or video. Fixed in both themes. |
| `media-scrim` | `#0000008c` | `#0000008c` | Darkening gradient behind text that sits on a photo or video. Fixed in both themes. |
| `media-shade` | `#000000` | `#000000` | Solid black shade for media letterboxing. Fixed in both themes. |
| `swatch-edge` | `#0000001a` | `#0000001a` | Hairline around a color swatch so a light swatch stays visible on a light surface. Fixed in both themes. |
| `control-thumb` | `#fdfdfd` | `#fdfdfd` | Thumb of a switch or slider. Stays light in both themes. |
| `canvas-handle` | `#fdfdfd` | `#fdfdfd` | Fill of a selection handle on a design canvas. Fixed in both themes. |
| `canvas-guide-on` | `#450030` | `#450030` | Label color on a canvas smart guide. Fixed in both themes. |
| `canvas-hover` | `#0094ce99` | `#0094ce99` | Outline of the element under the pointer on a design canvas. |
| `canvas-marquee` | `#0094ce24` | `#0094ce24` | Fill of the drag-selection rectangle on a design canvas. |
| `canvas-artboard` | `#fdfdfd` | `#fdfdfd` | Fill of an artboard or frame on a design canvas. Paper in both themes. |

## Typography

All human-readable text uses one sans-serif, Geist, with a fallback for Korean text. Code uses Geist Mono and only code does. Numbers and names that are not code inherit the parent typeface; use `tabular-nums` to align digits. There are 11 text styles, used as `text-<name>`: `caption`, `small`, `body`, `prose`, `title-sm`, `title`, `title-lg`, `stat`, `display`, `code-sm`, `code`. A style sets size, line height, tracking and weight together. Use `font-medium` or `font-semibold` for a heavier weight inside a style.

## Layout

Spacing names are pixels: `p-12` is 12px. Gaps and padding use only the scale steps, and a value off the scale has no class. Between things use the gap tokens, inside things use the padding tokens: `gap-xs` 4px, `gap-sm` 8px, `gap-md` 12px, `gap-lg` 16px, `gap-xl` 24px, `gap-2xl` 32px, `pad-control-x` 8px, `pad-control-y` 4px, `pad-card` 12px, `pad-panel` 16px, `pad-page` 24px. Separate siblings with `gap`, never with a margin on each element. Use one gap step between the sections of a screen.

Controls come in fixed heights (`xs` 20, `sm` 24, `md` 28, `lg` 32, `xl` 40, `2xl` 48). Icons are 12, 14, 16, 20, 24 px, and an icon sits in a box as tall as the line of the text beside it. When the text can wrap, align the icon to the first line.

## Elevation & Depth

Surfaces are opaque and there is one way to show depth per element. A resting element is drawn with `shadow-edge`, a 1px inset line. A floating element uses one elevation shadow (`shadow-sm`, `shadow-md` or `shadow-lg`) and no edge line. Stacking order, lowest to highest: `canvas`, `canvas-overlay`, `chrome`, `sticky`, `popover`, `dialog`, `toast`, `tooltip`, `palette`.

```text
light  edge: inset 0 0 0 1px var(--cs-color-border-subtle)
light  sm: 0 1px 2px oklch(0 0 0 / 0.05), 0 4px 12px -6px oklch(0 0 0 / 0.12)
light  md: 0 2px 4px oklch(0 0 0 / 0.04), 0 12px 28px -6px oklch(0 0 0 / 0.12)
light  lg: 0 4px 12px oklch(0 0 0 / 0.08), 0 28px 64px -16px oklch(0 0 0 / 0.24)
dark   edge: inset 0 0 0 1px var(--cs-color-border-subtle)
dark   sm: 0 1px 2px oklch(0 0 0 / 0.4), 0 6px 14px -8px oklch(0 0 0 / 0.55)
dark   md: 0 2px 4px oklch(0 0 0 / 0.25), 0 12px 28px -6px oklch(0 0 0 / 0.45)
dark   lg: 0 6px 16px oklch(0 0 0 / 0.38), 0 30px 70px -16px oklch(0 0 0 / 0.7)
```

## Shapes

Corners come from the radius tokens: `xs` 4px, `sm` 8px, `md` 14px, `lg` 20px, `xl` 24px, `full` full pill. A card uses `md`. An inner radius is never larger than the outer one. Only single-piece components, such as a button, a chip or an input, may be fully round.

## Motion & Micro-interaction

Motion is quick and understated. Purpose names: `state-change` (quick 120ms, standard); `surface-enter` (swift 180ms, out); `surface-exit` (quick 120ms, in); `layout-move` (base 220ms, in-out); `panel-enter` (gentle 280ms, drawer). Pressing scales an element down to 0.98; hovering never moves or resizes it. An element that appears starts at 0.96 and moves `4px`. Stagger list items 40ms apart, up to 8 items. Animate only `transform`, `opacity` and colors, never `transition: all`. Do not animate keyboard-driven or high-frequency moments. Nothing overshoots, except a directly manipulated input such as a slider thumb, through the `ease-spring-soft` token. Repeating motion is only for loading indicators. Honor `prefers-reduced-motion`.

## Components

105 components in two tiers. A primitive is a part for any screen: choose its look with `variant`, `size` and `radius`. A composite has its layout fixed for one situation: use it as it is and fill it through props and slots. Components own their keyboard behavior, focus and accessible names. To choose among them, describe the need as a task and run `npx @caustic-ui/cli find "<need>"`, then read the component file. Only the status components and a few controls take a `tone`. Only floating components and cards take a `shadow`.

## Do's and Don'ts

### Do

- Use tokens through utilities and use each semantic token for the job its description names. The groups are backgrounds and surfaces, text, lines and state layers, status, category, syntax highlighting, fixed colors for media, swatches and the canvas.
- Keep one primary (solid) action per area.
- Give every area that can lack data an empty, a loading and an error state.
- Check contrast in both themes. Text and secondary text on the background and surfaces need 4.5 to 1.
- Compose existing components. Build the smallest part from tokens only when nothing fits.

### Don't

- Do not write literal colors or lengths, `dark:` variants or alpha modifiers on token colors.
- Do not use a status color for decoration or a category color for state.
- Do not put a card inside a card, or build a whole screen from only cards and buttons.
- Do not add a shadow to a resting element, or an edge line to a floating one.
- Do not override the inner color, padding, type step or radius of a component with classes. Choose an axis or a slot instead.
- Do not use the monospace family outside code.
