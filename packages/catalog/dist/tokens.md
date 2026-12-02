# Caustic semantic tokens

> The semantic colors of Caustic 1.2.0 with their light and dark values and where to use each. Components read only these. Use them as utilities: `bg-surface`, `text-text-secondary`, `border-border`.

## Backgrounds and surfaces

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#f7f7f7` | `#090909` | Page background behind every other surface. Use as `bg-bg`. |
| `bg-sunken` | `#f0f0f0` | `#090909` | Recessed area below the page level: wells, code blocks, track backgrounds. Use as `bg-bg-sunken`. |
| `surface` | `#ffffff` | `#101010` | Resting card, panel, field and dialog surface. Use as `bg-surface`. |
| `surface-raised` | `#ffffff` | `#181818` | Surface that floats above other surfaces, such as a popover, menu or toast. Use as `bg-surface-raised` together with one elevation shadow. |
| `surface-muted` | `#ebebeb` | `#212121` | Pale fill for a quiet control, tag or track on a surface. Use as `bg-surface-muted`. |
| `surface-inverse` | `#484848` | `#c9c9c9` | Deep fill for the primary button and for emphasis. Pair with `text-inverse`. Use as `bg-surface-inverse`. |
| `scrim` | `#1212123d` | `#00000080` | Dim layer behind a modal dialog or sheet. Translucent, so the page stays visible. |

## Text

| Token | Light | Dark | Use |
|---|---|---|---|
| `text` | `#121212` | `#fefefe` | Primary text and icons. Use as `text-text`. |
| `text-secondary` | `#4e4e4e` | `#b1b1b1` | Descriptions, secondary labels and supporting copy. Use as `text-text-secondary`. |
| `text-tertiary` | `#656565` | `#8f8f8f` | Metadata and hints. Use as `text-text-tertiary`. |
| `text-placeholder` | `#989898` | `#696969` | Placeholder text inside empty inputs and pickers. It is not measured for contrast. |
| `text-disabled` | `#989898` | `#696969` | Text and icons of a disabled control. It is not measured for contrast. |
| `text-inverse` | `#ffffff` | `#090909` | Text and icons on `surface-inverse` and other deep fills. |
| `text-inverse-secondary` | `#ffffffbf` | `#090909bf` | Secondary text and icons on `surface-inverse` and other deep fills. |

## Lines and state layers

| Token | Light | Dark | Use |
|---|---|---|---|
| `fill-inverse` | `#ffffff26` | `#09090926` | Faint translucent layer on a deep fill, such as a hovered or selected row on `surface-inverse`. |
| `track-off` | `#d4d4d4` | `#484848` | Track of a switch that is off. |
| `track-surface` | `#ebebeb` | `#101010` | Recessed track behind a segmented control. Use as `bg-track-surface`. |
| `track-thumb` | `#ffffff` | `#212121` | Active segment thumb sitting inside `track-surface`. Use as `bg-track-thumb`. |
| `border-subtle` | `#1212120d` | `#ffffff0a` | Faintest line: dividers inside a surface and the resting edge of a card. |
| `border` | `#12121214` | `#ffffff12` | Default line: field outlines, table rules and separators. |
| `border-strong` | `#12121221` | `#ffffff1c` | Emphasized line: a focused edge, a selected outline or a divider that must stay visible. |
| `fill-hover` | `#1212120d` | `#ffffff0d` | Translucent layer over any surface while the pointer is over it. Never define a separate hover color. |
| `fill-pressed` | `#12121214` | `#ffffff14` | Translucent layer over any surface while it is pressed. |
| `fill-selected` | `#12121217` | `#ffffff1a` | Translucent layer over a selected row, item or tab. |
| `focus-ring` | `#121212` | `#fefefe` | Outer ring of a keyboard-focused control. |
| `focus-field-border` | `#656565` | `#696969` | Crisp mid-neutral hairline edge of a focused input field. |
| `focus-field-halo` | `#12121212` | `#ffffff17` | Soft translucent outer halo around a focused input field. |

## Status

| Token | Light | Dark | Use |
|---|---|---|---|
| `success` | `#3f9557` | `#65c27c` | Mark for success: a completed action, an added line, an enabled state. Draws dots, icons and chart marks, never body text. |
| `success-text` | `#27713d` | `#79d68f` | Text and icon ink for success on `bg`, `surface` or the success wash. |
| `success-wash` | `#e3f4e6` | `#122717` | Pale fill behind success content: an alert, a badge or a diff line. |
| `success-edge` | `#a2e8b0` | `#225a31` | Border of a success alert, badge or field. |
| `success-solid` | `#65c27c` | `#65c27c` | Strong fill of a success button or badge. Pair the label with `success-on`. |
| `success-on` | `#00280c` | `#00280c` | Label and icon color on `success-solid`. |
| `warning` | `#a78838` | `#d1ac4e` | Mark for warning: something that needs attention before it goes wrong. Draws dots, icons and chart marks, never body text. |
| `warning-text` | `#7c631f` | `#e9c260` | Text and icon ink for warning on `bg`, `surface` or the warning wash. |
| `warning-wash` | `#f7eed8` | `#29210c` | Pale fill behind warning content: an alert, a badge or a diff line. |
| `warning-edge` | `#f1d181` | `#5d4a18` | Border of a warning alert, badge or field. |
| `warning-solid` | `#d1ac4e` | `#d1ac4e` | Strong fill of a warning button or badge. Pair the label with `warning-on`. |
| `warning-on` | `#291d00` | `#291d00` | Label and icon color on `warning-solid`. |
| `danger` | `#ba4e38` | `#dc6c55` | Mark for danger: an error, a failure, a removed line or a destructive action. Draws dots, icons and chart marks, never body text. |
| `danger-text` | `#a84532` | `#ed826c` | Text and icon ink for danger on `bg`, `surface` or the danger wash. |
| `danger-wash` | `#fceae6` | `#361811` | Pale fill behind danger content: an alert, a badge or a diff line. |
| `danger-edge` | `#f6b0a1` | `#7c3325` | Border of a danger alert, badge or field. |
| `danger-solid` | `#ba4e38` | `#ba4e38` | Strong fill of a danger button or badge. Pair the label with `danger-on`. |
| `danger-on` | `#ffffff` | `#ffffff` | Label and icon color on `danger-solid`. |
| `info` | `#2d90c1` | `#53b6eb` | Mark for info: neutral information and guidance. Draws dots, icons and chart marks, never body text. |
| `info-text` | `#1c6b91` | `#6bc3f4` | Text and icon ink for info on `bg`, `surface` or the info wash. |
| `info-wash` | `#e2f1fa` | `#0f2430` | Pale fill behind info content: an alert, a badge or a diff line. |
| `info-edge` | `#addcf8` | `#22536d` | Border of a info alert, badge or field. |
| `info-solid` | `#53b6eb` | `#53b6eb` | Strong fill of a info button or badge. Pair the label with `info-on`. |
| `info-on` | `#002334` | `#002334` | Label and icon color on `info-solid`. |

## Category

| Token | Light | Dark | Use |
|---|---|---|---|
| `category-green` | `#65c27c` | `#65c27c` | Mark for the green category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-green-face` | `#a2e8b0` | `#a2e8b0` | Pale face of a green category chip or tile. |
| `category-green-edge` | `#65c27c66` | `#65c27c66` | Border of a green category chip or tile. |
| `category-green-ink` | `#00280c` | `#00280c` | Ink on `category-green-face`. |
| `category-yellow` | `#d1ac4e` | `#d1ac4e` | Mark for the yellow category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-yellow-face` | `#f1d181` | `#f1d181` | Pale face of a yellow category chip or tile. |
| `category-yellow-edge` | `#d1ac4e66` | `#d1ac4e66` | Border of a yellow category chip or tile. |
| `category-yellow-ink` | `#291d00` | `#291d00` | Ink on `category-yellow-face`. |
| `category-coral` | `#dc6c55` | `#dc6c55` | Mark for the coral category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-coral-face` | `#f6b0a1` | `#f6b0a1` | Pale face of a coral category chip or tile. |
| `category-coral-edge` | `#dc6c5566` | `#dc6c5566` | Border of a coral category chip or tile. |
| `category-coral-ink` | `#380400` | `#380400` | Ink on `category-coral-face`. |
| `category-blue` | `#53b6eb` | `#53b6eb` | Mark for the blue category: a dot, tile or chip accent. The name beside a dot is set in `text`. |
| `category-blue-face` | `#addcf8` | `#addcf8` | Pale face of a blue category chip or tile. |
| `category-blue-edge` | `#53b6eb66` | `#53b6eb66` | Border of a blue category chip or tile. |
| `category-blue-ink` | `#002334` | `#002334` | Ink on `category-blue-face`. |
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
| `syntax-string` | `#27713d` | `#79d68f` | String and template literals in code. |
| `syntax-property` | `#1c6b91` | `#6bc3f4` | Property names and attributes in code. |
| `syntax-number` | `#9b540c` | `#fd8d18` | Numbers and constants in code. |
| `syntax-function` | `#105fd9` | `#4187fc` | Function and method names in code. |
| `syntax-type` | `#0a7381` | `#1ac6de` | Type and class names in code. |
| `syntax-comment` | `#656565` | `#8f8f8f` | Comments in code. |

## Fixed colors for media, swatches and the canvas

| Token | Light | Dark | Use |
|---|---|---|---|
| `media-on` | `#ffffff` | `#ffffff` | Text and icons drawn over a photo or video. Fixed white in both themes. |
| `media-on-muted` | `#ffffffd1` | `#ffffffd1` | Secondary text and icons drawn over a photo or video. Fixed in both themes. |
| `media-scrim` | `#0000008c` | `#0000008c` | Darkening gradient behind text that sits on a photo or video. Fixed in both themes. |
| `media-shade` | `#000000` | `#000000` | Solid black shade for media letterboxing. Fixed in both themes. |
| `swatch-edge` | `#0000001a` | `#0000001a` | Hairline around a color swatch so a light swatch stays visible on a light surface. Fixed in both themes. |
| `control-thumb` | `#ffffff` | `#ffffff` | Thumb of a switch or slider. Stays light in both themes. |
| `canvas-handle` | `#ffffff` | `#ffffff` | Fill of a selection handle on a design canvas. Fixed in both themes. |
| `canvas-guide-on` | `#450030` | `#450030` | Label color on a canvas smart guide. Fixed in both themes. |
| `canvas-hover` | `#2d90c199` | `#2d90c199` | Outline of the element under the pointer on a design canvas. |
| `canvas-marquee` | `#2d90c124` | `#2d90c124` | Fill of the drag-selection rectangle on a design canvas. |
| `canvas-artboard` | `#ffffff` | `#ffffff` | Fill of an artboard or frame on a design canvas. Paper in both themes. |

The other token groups (size, spacing, radius, shadow, text, font, motion) are listed by `npx @caustic-ui/cli tokens`.
