# Caustic semantic tokens

> The semantic colors of Caustic 1.0.0 with their light and dark values and where to use each. Components read only these. Use them as utilities: `bg-surface`, `text-text-secondary`, `border-border`.

## Backgrounds and surfaces

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#f7f7f7` | `#070707` | Page background behind every other surface. Use as `bg-bg`. |
| `bg-sunken` | `#ededed` | `#020202` | Recessed area below the page level: wells, code blocks, track backgrounds. Use as `bg-bg-sunken`. |
| `surface` | `#fdfdfd` | `#121212` | Resting card, panel, field and dialog surface. Use as `bg-surface`. |
| `surface-raised` | `#fdfdfd` | `#1c1c1c` | Surface that floats above other surfaces, such as a popover, menu or toast. Use as `bg-surface-raised` together with one elevation shadow. |
| `surface-muted` | `#ededed` | `#2b2b2b` | Pale fill for a quiet control, tag or track on a surface. Use as `bg-surface-muted`. |
| `surface-inverse` | `#070707` | `#f7f7f7` | Deep fill for the primary button and for emphasis. Pair with `text-inverse`. Use as `bg-surface-inverse`. |
| `scrim` | `#0707073d` | `#00000080` | Dim layer behind a modal dialog or sheet. Translucent, so the page stays visible. |

## Text

| Token | Light | Dark | Use |
|---|---|---|---|
| `text` | `#070707` | `#f7f7f7` | Primary text and icons. Use as `text-text`. |
| `text-secondary` | `#585858` | `#b1b1b1` | Descriptions, secondary labels and supporting copy. Use as `text-text-secondary`. |
| `text-tertiary` | `#636363` | `#989898` | Metadata, placeholders and hints. Use as `text-text-tertiary`. |
| `text-disabled` | `#8c8c8c` | `#696969` | Text and icons of a disabled control. It is not measured for contrast. |
| `text-inverse` | `#fdfdfd` | `#070707` | Text and icons on `surface-inverse` and other deep fills. |
| `text-inverse-secondary` | `#fdfdfdbf` | `#070707bf` | Secondary text and icons on `surface-inverse` and other deep fills. |

## Lines and state layers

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

## Status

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

## Category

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

## Syntax highlighting

| Token | Light | Dark | Use |
|---|---|---|---|
| `syntax-keyword` | `#b82989` | `#fb72c6` | Language keywords in code, such as `if` and `return`. |
| `syntax-string` | `#027835` | `#45e77a` | String and template literals in code. |
| `syntax-property` | `#016f9b` | `#4bc1fd` | Property names and attributes in code. |
| `syntax-number` | `#9b540c` | `#fd8d18` | Numbers and constants in code. |
| `syntax-function` | `#105fd9` | `#4187fc` | Function and method names in code. |
| `syntax-type` | `#0a7381` | `#1ac6de` | Type and class names in code. |
| `syntax-comment` | `#636363` | `#989898` | Comments in code. |

## Fixed colors for media, swatches and the canvas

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

The other token groups (size, spacing, radius, shadow, text, font, motion) are listed by `npx @caustic-ui/cli tokens`.
