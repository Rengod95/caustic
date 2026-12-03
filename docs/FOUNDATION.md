# Caustic design language

Caustic is a general-purpose UI component library built with React, Tailwind 4, and Radix. This document is the design language. It defines values (color, typography, spacing, radius, depth, and motion), the unified **Design Grammar v2 (`BL / SL / SZ / TL / GL / CG / PL`)**, and the component prop specifications. [PRINCIPLES.md](PRINCIPLES.md) defines how to find, choose, and compose components (including the full Creative Composition Playbook and 32-Component Layout & Shell Selection Guide) and the rules for building them, and [CONTRIBUTING.md](../.github/CONTRIBUTING.md) defines the procedure for writing code. If the documents conflict, resolve them in this order: the tokens (`tokens.mjs`) and compiled grammar (`packages/catalog/dist/grammar.json`), this document, PRINCIPLES, CONTRIBUTING.

The system is small on purpose: solid surfaces, ink first, and no translucent materials. The values for color, shadow, spacing, radius, text style, and motion live in `tokens.mjs`, and the typed generative grammar lives in `packages/catalog/src/grammar.ts` (`dist/grammar.json` / `dist/grammar.md`).

This document does not cover the distribution method or the CSS delivery method. The package is distributed through npm and Caustic's own registry (`npx @caustic-ui/cli add`, `npx @caustic-ui/cli diff`, `npx @caustic-ui/cli update`), and styles come from the consumer's Tailwind 4 setup reading the package's `dist` output.

## Files

| Path | Role |
|---|---|
| `packages/tokens/src/tokens.mjs` | The single source for raw values, semantic themes, scales, and contrast rules |
| `packages/tokens/src/base.css` | The hand-written base layer: reset (`border-box`), typography styles, contextual inline row scaling, and squircle radii |
| `packages/tokens/src/build.mjs` | Checks contrast, then writes `packages/tokens/dist/` |
| `packages/tokens/dist/` | Generated output: CSS variables, Tailwind theme, JSON, contrast report, G2 allowlist |
| `packages/catalog/src/grammar.ts` | The typed single source for Design Grammar v2 (`BL / SL / SZ / TL / GL / CG / PL`) |
| `packages/catalog/dist/grammar.json` | Compiled Design Grammar v2 JSON (plus human/agent Markdown at `dist/grammar.md`) |

Do not edit `dist/` by hand.

## Layers

1. **Primitive.** Values that do not depend on the theme. Color steps are named in units of 50 and 100, and the lighter the shade, the smaller the number (`--cs-gray-600`, `--cs-green-300`). Components never read primitive values.
2. **Semantic.** Role names. In each theme, one semantic token points to one raw value. Components read only this layer.

We do not define a component token layer. A value used by only one component (a switch thumb, the inner padding of a segment) stays inside that component.

Naming rules:
- Every variable is named `--cs-<category>-<name>`. Keep the prefix `--cs-` as is.
- Give each value one name. There are two exceptions. `border-*` and `fill-*` use the same 5, 8, and 12% alphas for different roles. `focus-ring` uses the text ink.

## Color

### Raw values

**11-step symmetric Light and Dark neutral scales.** Lightness is in OKLCH, and chroma is 0. Dedicated `grayLight` (`gray-light-*`) and `grayDark` (`gray-dark-*`) ladders both run symmetrically from background and surfaces (`50`–`300`) to primary ink (`950`), so semantic tokens map cleanly without compressing midtones.

| Step | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `grayLight` L | 1.00 | .976 | .955 | .94 | .87 | .68 | .508 | .425 | .40 | .24 | .18 |
| `grayDark` L | .14 | .175 | .208 | .248 | .281 | .40 | .52 | .65 | .76 | .835 | .996 |

Steps `50`–`300` hold backgrounds and surfaces (`bg`, `bg-sunken`, `surface`, `surface-raised`, `surface-muted`). Step `500` (`grayLight`, L `.68`, `#979797`) and step `600` (`grayDark`, L `.52`, `#696969`) carry `text-placeholder` and `text-disabled`. Steps `600`/`700` (`grayLight`) and `700`/`800` (`grayDark`) carry `text-tertiary`/`syntax-comment` and `text-secondary`. Steps `800` (`grayLight`) and `900` (`grayDark`) carry the matte charcoal/silver `surface-inverse`, and `950` is primary `text` ink (`#121212` light / `#fefefe` dark) and `focus-ring`. Exact values live in `packages/tokens/src/tokens.mjs`.

**Alpha.** `black-a*` and `white-a*` are set at 5, 8, 12, 24, and 50%. They draw lines, state layers, and scrims. Black alpha uses `gray-light-950` (L .18), and only `black-a50` is pure black.

**Colors.** Each step number plays the same role in every color.

| Step | Role |
|---|---|
| 50 | Pale wash in the light theme |
| 100 | Face, and edge in the light theme |
| 200 | Text on dark backgrounds |
| 300 | Marks (dots, icons, charts) |
| 400 | Fill that carries white text, and state marks in the light theme |
| 500 | Text on light backgrounds |
| 600 | Edge in the dark theme |
| 800 | Wash in the dark theme |
| 900 | Ink on surfaces |

State colors have all nine steps: green 150°, yellow 88°, coral 33°, blue 235°. Colors used only for categories have just the steps they need: purple 288° (100, 300, 500, 900), cobalt 260° (100, 300, 500, 900), teal 210° (100, 300, 500, 900), orange 58° (100, 300, 500, 900), and pink 345° (100, 200, 300, 500, 900).

In green, yellow, and blue, the dark wash (800, L .27) and the ink (900, L .26) are close in lightness but differ in role and chroma: the wash is a background, and the ink is text on a face, so never use one for the other.

### Semantic tokens

| Group | Tokens |
|---|---|
| Backgrounds and surfaces (7) | `bg`, `bg-sunken`, `surface`, `surface-raised`, `surface-muted`, `surface-inverse`, `scrim` |
| Text (6) | `text`, `text-secondary`, `text-tertiary`, `text-placeholder`, `text-disabled`, `text-inverse` |
| Lines and state layers (7) | `border-subtle`, `border`, `border-strong`, `fill-hover`, `fill-pressed`, `fill-selected`, `focus-ring` |
| State 4 × 6 (24) | `success`, `warning`, `danger`, `info` × (mark, `-text`, `-wash`, `-edge`, `-solid`, `-on`) |
| Category 9 × 3 (27) | `category-<color>` (mark), `-face`, `-ink` |
| Syntax highlighting (7) | `syntax-keyword`, `-string`, `-property`, `-number`, `-function`, `-type`, `-comment` |

- There are four surface depths: `bg-sunken` < `bg` < `surface` ≤ `surface-raised`. There are two fills: the pale `surface-muted` and the deep `surface-inverse`.
- State marks use step 400 in the light theme and step 300 in the dark theme.
- Category colors draw dots, tiles, and chips. A name beside a category dot is set in `text`, not in the category color.
- We do not define a color group for agents.

There are no translucent surfaces, no per-surface `--on-*` variants (state layers replace them), no accent or selection groups (emphasis is ink), and no chart or identity groups (the nine category colors serve them). Diff colors use the text and background tokens of success and danger.

## Contrast

The build checks every pair in `contrastRules` (`packages/tokens/src/tokens.mjs`) in both themes. A pair in the first table fails the build when it misses its minimum. A pair in the second table is reported as a warning, and warnings do not stop the build.

**Build fails.**

| Text or mark | On | Minimum | Used for |
|---|---|---|---|
| `text` | `bg`, `surface`, `surface-raised` | 4.5 : 1 | Primary text |
| `text-secondary` | `bg`, `surface`, `surface-raised` | 4.5 : 1 | Secondary text |
| `text-secondary` | `fill-selected` over `surface-raised` | 4.5 : 1 | Text in a selected row over a raised surface |
| `text-tertiary` | `bg`, `surface`, `surface-raised`, `surface-muted`, `fill-pressed` over `bg`, `fill-pressed` over `surface`, `fill-selected` over `surface` | 4.5 : 1 | Metadata text |
| `text-inverse` | `surface-inverse` | 4.5 : 1 | Label on the primary button |
| `success-on`, `warning-on`, `danger-on`, `info-on` | Their `-solid` fill | 4.5 : 1 | Label on a status fill, including the canvas selection label |
| `info-text` | `surface`, `surface-raised` | 4.5 : 1 | Canvas ruler band label |
| `syntax-comment`, `syntax-keyword` | `success-wash`, `danger-wash` | 4.5 : 1 | Code on a diff line |
| `category-<color>-ink` (nine category colors) | `category-<color>` | 4.5 : 1 | Initials on a category mark |
| `canvas-guide-on` | `category-pink` | 4.5 : 1 | Canvas smart guide label |

**Warnings.** These are reported and do not stop the build.

| Text or mark | On | Minimum | Used for |
|---|---|---|---|
| `text`, `text-secondary` | `bg-sunken` | 4.5 : 1 | Text on a sunken area |
| `text` | `fill-selected` over `surface` | 4.5 : 1 | Text in a selected row |
| `success-text`, `warning-text`, `danger-text` | `bg`, `surface` | 4.5 : 1 | Status text |
| `info-text` | `bg` | 4.5 : 1 | Status text |
| `success-text`, `warning-text`, `danger-text`, `info-text` | Their own `-wash` | 4.5 : 1 | Status text on a wash |
| `success`, `warning`, `danger`, `info` | `surface` | 3 : 1 | Status marks |
| `category-<color>` | `surface` | 3 : 1 | Category marks |
| `category-<color>-ink` | `category-<color>-face` | 4.5 : 1 | Ink on a category face |
| `syntax-keyword`, `syntax-string`, `syntax-property`, `syntax-number`, `syntax-function`, `syntax-type`, `syntax-comment` | `surface` | 4.5 : 1 | Syntax highlighting on the code surface |
| `focus-ring` | `surface` | 3 : 1 | Focus indicator |

- `text-placeholder` and `text-disabled` have no contrast threshold and are not measured (placeholders intentionally sit visually quieter than entered values and metadata).
- Measure alpha tokens after they are composited over the actual background.

## Typography (TL1–TL4)

**Typeface.** Set all human-readable text in one sans-serif. Geist comes first, and SUIT Variable (v2.0.5, unicode-range scoped to Hangul and CJK punctuation) handles Hangul, falling back to `Apple SD Gothic Neo` and `Malgun Gothic` when SUIT is omitted. `@caustic-ui/tokens` bundles zero font binaries (100% pure MIT) and emits zero remote `@import` calls in `caustic.css` or `styles.css` (safe for Electron CSP and offline apps); configure runtime fonts with `npx @caustic-ui/cli fonts` (`cdn`, `next`, `local`, or `system`). Restrict `font-mono` (Geist Mono) strictly to code, diffs, CLI commands, and literal token identifiers; prose numbers, names, and value cells inherit the UI sans (`tabular-nums` aligns digits) (PRINCIPLES B15). Set agent replies in the sans-serif `prose` style.

Two more family utilities are shipped but are not for general text. `font-voice` is an alias of `font-ui` (the same stack) kept for the agent components; write `font-ui` in new code. `font-serif` (Newsreader, then Noto Serif KR, then system serifs) is only for the display text of `ColorTile`; an app that wants those two faces loads them itself, and without them the stack falls to a system serif.

### TL1: 12px-Floor 10-Step UI Scale & Responsive Step-Down

There are two groups and twelve styles (`10` UI roles from `12px` to `48px`, plus `2` code roles). **Minimum functional size floor: `12px`** (`caption` 12px is the system floor; the micro-type ladder runs `12 / 13 / 14` across `caption / small / body`). Below `720px` (`breakpoint.compact`), the top four roles (`display-lg`, `display`, `stat`, `title-lg`) automatically step down one tier via CSS custom properties.

| Group | Role | Size / line height | Weight | Tracking (EN / KO) | Below 720px | Used for |
|---|---|---|---|---|---|---|
| General | `caption` | 12 / 16 | 400 | +0.01em / -0.01em | same | Meta text, badges, table headers, keyboard shortcuts |
| General | `small` | 13 / 18 | 400 | +0.005em / -0.01em | same | Secondary labels, second line of a row, KPI eyebrows, footnotes |
| General | `body` | 14 / 21 | 400 | 0em / -0.01em | same | Default screen text, control labels, table cells |
| General | `prose` | 16 / 24 | 400 | +0.005em / -0.01em | same | Long-form reading text: agent replies, documents |
| General | `title-sm` | 16 / 22 | 500 | -0.01em / -0.01em | same | Section, card, and dialog titles |
| General | `title` | 20 / 28 | 400 | -0.015em / -0.01em | same | Large titles within a screen |
| General | `title-lg` | 24 / 33 | 400 | -0.015em / -0.01em | 20 / 28 | Screen titles |
| General | `stat` | 30 / 40 | 400 | -0.02em / -0.01em | 24 / 33 | Metric numbers (always with `tabular-nums`) |
| General | `display` | 36 / 45 | 400 | -0.02em / -0.01em | 30 / 40 | First-run and cover screens |
| General | `display-lg` | 48 / 52 | 400 | -0.025em / -0.01em | 36 / 45 | Hero and editorial cover headlines |
| Code | `code-sm` | 12 / 18 | 400 | 0em | same | Paths and hashes in text |
| Code | `code` | 13 / 24 | 400 | 0em | same | Code blocks, command lines, comparisons |

### TL2: Weight Governance & 4-Tier Ink Hierarchy

- **Two legal weights only (`400` and `500`):**
  - **Regular (`400`, `font-normal`):** Display roles, section headings (`title` through `display-lg`), body copy, prose, stat values, and table data cells.
  - **Medium (`500`, `font-medium`):** Control labels, `title-sm` subheadings, KPI eyebrows, table headers, and interactive row labels.
  - **Banned weights:** `font-semibold`, `font-bold`, and `font-extrabold` are banned. Establish hierarchy through scale, measure, and ink contrast rather than shouting with heavy weights.
- **4-tier ink hierarchy (+ disabled):**
  1. `text`: Primary titles, active labels, values, and primary icons.
  2. `text-secondary`: Descriptions, supporting subtitles, table headers, and secondary labels.
  3. `text-tertiary`: Timestamps, counts, footnotes, and quiet metadata.
  4. `text-placeholder`: Empty input and picker placeholders (`placeholder:text-text-placeholder`).
  5. `text-disabled`: Disabled controls and non-interactive unavailable labels.
- **Slot color ownership:** Never override child slot ink from an ancestor via invasive selectors such as `[&_[data-slot=...]]:text-text`; every slot owns its own semantic text token.

### TL3: 4 Canonical Typographic Pairing Formulas

Pair hierarchy through size and ink contrast rather than heavy weights:

| Code | Pairing | Primary slot | Secondary / supporting | Gap rule |
|---|---|---|---|---|
| `TL3-1` | **Editorial 2-Tone** | `text-display` / `text-title-lg` / `text-title` `font-normal text-text text-balance` | Same or one-step smaller role, `font-normal text-text-secondary text-pretty` | `gap-0` (zero gap; line-height provides the cadence) |
| `TL3-2` | **Control / Settings Row** | `text-body font-medium text-text` | `text-small font-normal text-text-secondary text-pretty` | `gap-4` lockup (compact: `gap-2`); `gap-16` before stacked controls (`SettingsRow layout="inline"` pairs with compact controls) |
| `TL3-3` | **KPI / Metric Card** | `text-stat font-normal tabular-nums text-text` | Eyebrow: `text-small font-medium text-text-secondary`; Delta/meta: `text-small font-normal text-text-tertiary` + optional `Badge size="xs"` | `gap-4` eyebrow-to-stat or `gap-16` card internal stack inside `p-card` (`24px`) |
| `TL3-4` | **Data Table** | Cells: `text-body font-normal text-text` (numeric cells add `tabular-nums`) | Headers: `text-caption font-medium text-text-secondary` on light surface; Sub-labels: `text-small font-normal text-text-tertiary` | Row height `row-md` (`36px`, compact `32px`); `1px border-border-subtle` row dividers; never shade headers with `bg-bg-sunken` |

### TL4: Wrapping, Ligatures, Measure, Tracking & Hangul

- **Heading wrap (`text-balance`):** Apply `text-balance` on multi-word headings and titles (`title-sm` through `display-lg`: `SectionHeader`, `CardTitle`, `DialogTitle`, `EmptyState`, `Alert`).
- **Ligature suppression (`>= 24px`):** Large display and heading roles (`title-lg`, `stat`, `display`, `display-lg`) disable standard ligatures (`font-variant-ligatures: none; font-feature-settings: "liga" 0, "ss01"`) so tight display tracking renders crisp, evenly spaced letterforms.
- **Description wrap (`text-pretty`):** Apply `text-pretty` on `prose`, descriptions, subtitles, and agent message bodies (`CardDescription`, `DialogDescription`, `SectionHeader`, `EmptyState`, `Alert`, `Message`) to prevent orphan words.
- **Reading measure (`measure-*`):** Cap line length using three semantic measure tiers instead of ad-hoc widths:

| Tier | Measure | Utility | Used for |
|---|---|---|---|
| `measure-narrow` | `45ch` | `max-w-measure-narrow` | Dialog descriptions, card descriptions, compact callouts |
| `measure-body` | `60ch` | `max-w-measure-body` | Section descriptions, settings copy, general UI paragraphs |
| `measure-prose` | `68ch` | `max-w-measure-prose` | Long-form reading, agent responses, documentation prose |

- **Kicker tracking (`tracking-kicker`):** Uppercase kickers and eyebrows use `tracking-kicker` (`0.05em` in Latin/English and `0em` under Korean `[lang|="ko"]`).
- **Tabular numerals:** Apply `tabular-nums` on `text-stat`, counters, pricing, timestamps, progress readouts, and numeric table columns.
- **Hangul:** Korean text resolves to SUIT Variable (v2.0.5, unicode-range scoped to Hangul and CJK punctuation, or OS fallbacks `Apple SD Gothic Neo` / `Malgun Gothic` when omitted) with `-0.01em` tracking under `[lang|="ko"]`, `0em` kicker tracking, and `word-break: keep-all`.

## Spacing, lines, radius, and sizes

**Canonical 10-step spacing scale.** Caustic aligns its primary spatial rhythm to Polar's 10-step canonical ladder: `0, 4, 8, 12, 16, 24, 32, 48, 64, 96` (`none`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl`, `5xl`). Use clean semantic utilities (`gap-xs`..`gap-5xl`, `p-card-sm`, `p-card`, `p-panel`, `py-section`, `py-section-lg`, `px-page`) or numeric px utilities on the canonical ladder (`p-16`, `gap-24`, `p-24`). Intermediate raw pixel steps (`2, 6, 10, 14, 20, 28, 36, 40, 44, 56, 80`) remain available on the raw scale for micro-geometry and component internals; values outside the scale have no utility class so drift shows up immediately. (Legacy `gap-gap-*` and `p-pad-*` names remain emitted only as backwards-compatible shims; prefer the short canonical names in all new code.)

| Step | Value (px) | Canonical utility | Used for |
|---|---|---|---|
| `none` | 0 | `gap-none` / `p-0` | Flush lockups, collapsed seams |
| `xs` | 4 | `gap-xs` / `p-4` | T0/T1 lockups, icon-to-text, Nested-Shell Bento bezel & inner tile gap |
| `sm` | 8 | `gap-sm` / `p-8` | T1/T2 list rows, compact inline control pairs, form field stacks |
| `md` | 12 | `gap-md` / `p-12` | T2 element groups, control horizontal padding, toolbar actions |
| `lg` | 16 | `gap-lg` / `p-16` | T3 card inner gaps, section header-to-content, compact card padding |
| `xl` | 24 | `gap-xl` / `p-24` | T3 card/sheet/panel padding, T4 independent card grid gaps |
| `2xl` | 32 | `gap-2xl` / `p-32` | T4 large block separation, T5 compact product section gaps |
| `3xl` | 48 | `gap-3xl` / `p-48` | T5 default product section rhythm, page horizontal gutters |
| `4xl` | 64 | `gap-4xl` / `p-64` | T5 generous product & cover section rhythm |
| `5xl` | 96 | `gap-5xl` / `p-96` | Spacious cover & hero macro bands |

**Unified surface paddings.** Container padding tokens align 1:1 with the canonical ladder and component insets (`inset-compact` = `card-sm`, `inset-regular` = `card`):

| Role | Value (px) | Utility | Used for |
|---|---|---|---|
| `card-sm` | 16 | `p-card-sm` | Compact cards, nested list frames, tight Bento tiles |
| `card` | 24 | `p-card` | Default cards, sheets, dialogs (Polar-calm surface breathing) |
| `panel` | 24 | `p-panel` | Side panels, inspector drawers, modal bodies |
| `section` | 48 | `py-section` | Standard product section vertical breathing |
| `section-lg` | 64 | `py-section-lg` | Spacious & cover section vertical breathing |
| `page` | 48 | `px-page` | Standard page horizontal gutters |
| `pad-control-x` / `-y` | 12 / 6 | `px-pad-control-x` / `py-pad-control-y` | Buttons, input fields |

**Line widths.** Use 0.5, 1, 1.5, and 2px only as line widths (hairlines, inset lines, icon strokes). Do not use them as spacing. Icon strokes are 1. Markers are shapes, not lines, and are sized on the size scale: severity bars, slider level marks, constraint pins, and dial ticks may be 3 to 5px.

**Geometry & Radius (GL1–GL3).**
- **GL1 — Squircle Radius Scale:** There are seven general tokens: `radius-none` 0, `radius-xs` 6, `radius-sm` 10, `radius-md` 14, `radius-lg` 18, `radius-xl` 24, `radius-full`. Cards use `radius-md`. Five shell tokens belong to application frames (`rounded-window` 32, `rounded-panel` 22, `rounded-toolbar` 14, `rounded-toolbar-item` 10, `rounded-toast` 22) and are not values of the `radius` prop.
  - **One vocabulary:** A component's `radius` prop accepts only `none`, `xs`, `sm`, `md`, `lg`, `xl`, and `full`. Only single-piece controls (`Button`, `IconButton`, `Badge`, `Chip`, `Input`, `Switch`, `Avatar`, Pill `Tabs`) may use `rounded-full`; multi-child containers cap at block radii (`none` through `xl`).
  - **Squircle (`1.65x`):** Draw every rounded element with a radius token and `corner-shape: squircle`. Arbitrary radii are blocked by G2. Write tokens as integers and multiply by `--cs-corner-scale`: `1.65` where `corner-shape: squircle` is supported (Chromium 139+, Electron), and `0.941` (`1.65 × 0.57`) circular fallback elsewhere so shadows, hairlines, and focus rings align.
- **GL2 — Universal Concentric Inner Radius & Sliding Thumb Sync:** `innerRadius = outerRadius - bezel` (step down one radius token per padded nesting layer). `RADII`, `radiusClass`, `blockRadiusClass`, `concentricInnerRadius`, and `concentricInnerRadiusClass` in `lib/common-props.ts` enforce the canonical inner map: `none → none`, `xs → xs`, `sm → xs`, `md → sm`, `lg → md`, `xl → lg`, `full → full`. Sliding indicators and active thumbs (`SegmentedControl`, `ToggleGroup`, `ButtonGroup`, `Tabs`, `Switch`) derive their corner radius from `concentricInnerRadius(outer)` and inherit `corner-shape`. Never nest a larger radius inside a smaller one.
- **GL3 — Single Depth Cue:** An element carries at most one depth cue in a given state: resting `shadow-edge` (or `inset-ring`) XOR floating `shadow-sm` / `shadow-md` / `shadow-lg`. Never combine a resting hairline with a floating drop shadow on the same element.

**Sizing & Contextual Scale Law (SZ1–SZ3).**
- **SZ1 — 6-Family Coupled Sizing Table:** Each component family scales height, horizontal padding, text role, and icon size together so sizes stay visually proportional:

| Family | Scale (px) | Default | Compact delta | Notes |
|---|---|---|---|---|
| **Field & Button** | `xs` 28, `sm` 32, `md` 36, `lg` 40 | `md` (`36px`) | `-4px` (`24/28/32/36`) | Inputs, buttons, icon buttons, select triggers, and pickers share the `28/32/36/40` ladder so `md` controls sit flush side by side. Large controls step up text and icon together (`text-prose` + `size-icon-lg`). |
| **Static Badge** | `xs` 20, `sm` 24, `md` 28, `lg` 32 | `sm` (`24px`) | n/a | Non-interactive status, count, and category pills; never used as clickable filters. |
| **Interactive Chip** | `xs` 24, `sm` 28, `md` 32, `lg` 36 | `sm` (`28px`) | n/a | Interactive filter, toggle, and removable chips; `xs` starts at `24px` to satisfy the interactive hit-target floor. |
| **Row (List & Table)** | `sm` 32, `md` 36, `lg` 40, `xl` 44, `2xl` 48 | `md` (`36px`) | `-4px` (`28/32/36/40/44`) | Table and list rows default to `row-md` (`36px`) matching `14/21` body text. |
| **Option Row** | `menu-item` 30, `tab-h` 34, `list-row` 52, `option-tile-h` 54 | `menu-item` | n/a | Selectable menu items, tabs, two-line list rows, and option tiles use fixed named component height tokens. |
| **Switch Track** | `xs` 16, `sm` 20, `md` 24, `lg` 28 | `md` (`24px`) | n/a | Track widths scale proportionally (`28/34/40/48px`) with a 2px-inset capsule thumb (`12/16/20/24px`) that widens on press. |

- **SZ2 — Contextual Inline `SettingsRow` Downshift:** Inside a horizontal `SettingsRow` (`layout="inline"`), `base.css` automatically steps nested fields, pickers, and buttons down one notch (`xs 28 → 24`, `sm 32 → 28`, `md 36 → 32`, `lg 40 → 36`) using zero-specificity cycle-free compact field tokens (`:where([data-slot="settings-list-row"][data-layout="inline"] [data-slot="settings-list-row-control"])` remapping `--cs-field-*` and `--spacing-field-*` to `var(--cs-field-compact-*)`). Standalone and `stacked` rows keep full `36px` `md` heights.
- **SZ3 — Icon Box Alignment, Hit-Target Floor & Box-Sizing:**
  - Icons: `icon-xs` 12, `-sm` 14, `-md` 16, `-lg` 20, `-xl` 24 (`size-icon-xl` is for large empty-state and picker glyphs).
  - **1lh icon box:** Wrap leading and trailing icons next to text in a `1lh` box (`h-[1lh]`) so the glyph centers optically on the text cap height. Use `items-start` whenever accompanying text can wrap to multiple lines; reserve `items-center` strictly for single-line controls.
  - **Hit-target floor:** `>= 24px` (`min-h-hit`, `min-w-hit`, or `size-hit` via `--cs-hit-min` / `--spacing-hit`).
  - **Box-sizing invariant:** `box-sizing: border-box` globally (`base.css`), so heights and borders never inflate layout boxes.
- Under `data-density="desktop"`, fields and buttons take the desktop ladder (`24 / 28 / 32 / 40`). Control height primitives (`control-xs` 20, `-sm` 24, `-md` 28, `-lg` 32, `-xl` 40, `-2xl` 48) and compact variants (`control-compact-*`, `field-compact-*`) remain available for density opt-ins. Settings rows keep a minimum height of 48px with 48px between top-level sections.

## Depth

**Surfaces are opaque, and there is one way to show depth.** Do not use translucent surfaces or `backdrop-filter`. The `glass`, `glass-ultrathin`, `glass-thin` and `glass-thick` utilities are historical names for solid floating surfaces: a flat fill (`surface` for ultrathin and thin, `surface-raised` for thick and the default) plus one elevation shadow, set with `glass-shadow-sm`, `-md` or `-lg`. The `blur-*` scale (`control`, `ultrathin`, `thin`, `regular`, `thick`, `overlay`) is shipped for consumers who need it but is not part of this design language; do not use it in components. Resting elements use `shadow-edge`, and floating elements use one elevation shadow. Do not use both together.

| Shadow | Used for |
|---|---|
| `shadow-edge` | 1px inset line in place of a border (cards) |
| `shadow-edge-strong` | Emphasized inset line |
| `shadow-outline` | 1px outer line (selection) |
| `shadow-divider` | Line below a header band |
| `shadow-focus` | Keyboard focus |
| `shadow-sm` | Elements raised slightly |
| `shadow-md` | Menus, popovers, floating bars |
| `shadow-lg` | Dialogs, sheets |

Values differ by theme, and they are written as `oklch(0 0 0 / a)` without relative color syntax.

## States

The hover, pressed, and selected states are translucent layers (`fill-hover`, `fill-pressed`, `fill-selected`) laid over the surface below. Do not define a variant for each surface, and do not define `*-hover` color tokens. A filled button's hover also overlays `fill-hover`.

## Alignment and spacing rhythm

- **Don't align by line height.** When you place an icon or component on the same line as text, make the icon box height equal to the line height of the adjacent text (for an icon next to `body` text, match the icon box to the text's line height and center the icon in it). If the text can wrap onto several lines, align the icon to the first line (`items-start` with a line-height box). Don't use `items-center` on a multi-line group. Center single-line text inside a control with a fixed height, and make sure the line height doesn't push the control's height out. When text of different sizes shares one line, align it on the baseline; when an icon is mixed in, align it to the first-line box instead.
- **Spacing and alignment form one system.** Use one semantic spacing step for the gap between sections on a given screen, and don't mix steps. Align the start line, baseline, and end line of rows of the same kind.

## Design Grammar v2 (`BL / SL / SZ / TL / GL / CG / PL`)

Caustic replaces ad-hoc spacing heuristics with a seven-domain typed generative grammar compiled from `packages/catalog/src/grammar.ts` (`dist/grammar.json` and `dist/grammar.md`): **Boundary (`BL`)**, **Spatial (`SL`)**, **Sizing (`SZ`)**, **Typography (`TL`)**, **Geometry (`GL`)**, **Creative Composition (`CG`)**, and **Page Layout & Shell Policies (`PL`)**. Domains `TL`, `GL`, and `SZ` are specified in the Typography, Radius/Depth, and Sizing sections above; `BL`, `SL`, `CG`, and `PL` are defined below (with full composition recipes, the 32-component layout selection guide, and anti-pattern remediation in [PRINCIPLES.md](PRINCIPLES.md)).

### Domain A: Boundary & Surface Law (`BL1`–`BL3`)

- **BL1 — Boundary Escalation (`Space → Surface → 1px Hairline`):** Separate content using the weakest sufficient boundary signal in strict order: `space` → `surface` → `hairline`. Never combine redundant boundaries for the same grouping:
  - Do not add a default outline border to a resting `bg-surface` sheet sitting on `bg-bg`; surface contrast already defines the boundary.
  - Do not nest a bordered card inside another card.
  - Do not combine a resting hairline edge with a floating drop shadow on the same element (`GL3`).

- **BL2 — 3-Mode Surface–Gap Inversion Matrix:** Higher framing tightness inverts external gaps: unframed content breathes with wide gaps, standalone matte cards use medium gaps, and framed bento trays collapse bezel and tile gaps to `4px` while keeping generous `24px` internal sheet padding.

| Mode | Surfaces | Outer Bezel | Gap | Inner Pad | Concentric | Guidance |
|---|---|---|---|---|---|---|
| **M1 Unframed** | `bg-bg` | none | `gap-24` (block) / `gap-48` (section) | none | n/a | Content sits directly on `bg-bg` separated by rhythm and optional symmetric 1px hairlines. |
| **M2 Standalone Matte** | `bg-surface` on `bg-bg` | none | `gap-16` (grid) / `gap-24` (editorial) | `24px` (`p-card`) | `md` (`14px`) | Independent resting matte sheets on `bg-bg` with no outer tray and no default outline border. |
| **M3 Framed Bento Shell** | `bg-bg-sunken` + `1px border-subtle` tray wrapping `bg-surface` sheets | `4px` (`p-4`) | `gap-4` | `24px` (`p-card`) | `outer - 4px = inner` (`lg 18px → md 14px`, `xl 24px → lg 18px`) | Recessed tray tightly hugs bright matte sheets with `4px` outer bezel and `4px` inter-tile gaps while inner sheet content keeps full `24px` padding. |

- **BL3 — Hairline Governance:**
  - **Symmetric band divider:** Separate equal vertical bands with `1:1` optical symmetry: `24px` gap before the rule and `24px` top padding after the rule (`gap-24 + border-t border-border-subtle pt-24`).
  - **Divided footer bleed:** A divided card footer bleeds horizontally to the inner 1px edge using `-mx-[calc(inset-1px)]` with `py-16` vertical symmetry (bleed tokens: `card-bleed-xs` `7px`, `card-bleed-lg` `19px`).
  - **Resting card borders:** Resting `bg-surface` cards on `bg-bg` carry no default outline border; apply `shadow-edge` only when a resting sheet sits on a same-luminance surface.
  - **Table headers:** Do not paint table headers with a heavy `bg-bg-sunken` fill; keep the header light and separate it from rows with a single `1px border-border-subtle` bottom rule.

### Domain B: Spatial Decision Matrix & Jump Ratio (`SL1`–`SL4`)

- **SL1 — Role Separation & 4 Legal Margin Exemptions:** Separate sibling elements exclusively with parent `gap` utilities (`flex`/`grid` `gap-*`). Padding belongs to containers. Sibling margin utilities (`mt-*`, `mb-*`, `ml-*`, `ms-*`, `mr-*`, `me-*`, `space-y-*`, `space-x-*`) are forbidden; margin is reserved strictly for four legal exemptions:
  1. **`reset`** (`m-0`, `mx-0`, `my-0`): Explicitly zero inherited browser or prose element margins.
  2. **`auto`** (`mx-auto`, `ml-auto`, `ms-auto`, `mr-auto`, `me-auto`, `mt-auto`): Horizontal centering or pushing trailing controls to the opposite rail edge.
  3. **`negative-bleed`** (`-mx-*`, `-mb-*`, `-mt-*`, `-mr-*`, `-ms-*`, `-me-*`): Optical bleed for divided footers, hairline alignment, and full-bleed dividers.
  4. **`design-allow`** (documented geometry exceptions in `designAllow`): Audited internal component geometry offsets that cannot be expressed as flex/grid gaps.

- **SL2 — Minimum Jump Ratio:** Every step up in structural hierarchy increases separation by at least `2x` so grouping reads instantaneously; a text lockup stepping to a stacked input or content block jumps `4x` (`gap-4` label + description → `gap-16` stacked input or content block).

- **SL3 — Canonical Relationship-to-Token Decision Table (9 rows):** Choose spacing by structural relationship and density profile rather than guessing raw pixel numbers:

| Relationship | Tier | Product Default | Spacious | Compact |
|---|---|---|---|---|
| Editorial 2-Tone title + subtitle | `T0` | `gap-0` | `gap-0` | `gap-0` |
| Control/row label + description (T0 Lockup) | `T0` | `gap-4` | `gap-4` | `gap-2` |
| Icon to label / Bento bezel & tile (T1) | `T1` | `gap-4 / p-4` | `gap-8 / p-4` | `gap-4` |
| Inline action group / filter chips / list item internals (T2) | `T2` | `gap-8` | `gap-12` | `gap-4` |
| Stacked label+description to input control | `T2-T3` | `gap-16` | `gap-16` | `gap-12` |
| Section header to section content / card internal stack (T3) | `T3` | `gap-16` | `gap-24` | `gap-12` |
| Card/sheet/dialog standard internal padding (T3) | `T3` | `p-24 (p-card)` | `p-24 / p-32` | `p-16 (p-card-sm)` |
| Standalone card grid / form field stack (T4) | `T4` | `gap-16 / gap-24` | `gap-24 / gap-32` | `gap-12` |
| Top-level page section separation (T5) | `T5` | `gap-32 / gap-48` | `gap-64 / gap-96` | `gap-24` |

- **SL4 — Polar 10-Step Canonical Ladder & Unified Surface Paddings:** Use only the 10-step canonical ladder (`0, 4, 8, 12, 16, 24, 32, 48, 64, 96` — `gap-none`, `gap-xs`..`gap-5xl`) and unified surface paddings (`card-sm 16`, `card 24`, `panel 24`, `section 48`, `section-lg 64`, `page 48`, `pad-control-x 12`, `pad-control-y 6`) defined in the Spacing section above; intermediate steps exist only for audited micro-geometry inside primitives.

### Domain F: Creative Composition Grammar (`CG`)

Within five non-negotiable **Mood Invariants** (monochrome ink first, emphasis budget of at most one solid button per viewport band, opaque 4-step matte surfaces, 1px hairline diagram grammar, and calm 400/500 typography), screens compose freely across **7 Generative Composition Archetypes** (`asymmetric-narrative-chapter`, `concentric-bento-tray`, `borderless-ruled-flow`, `recessed-metric-well`, `pinned-footer-comparison-grid`, `contextual-product-shell`, `centered-reading-rail`) while rejecting **8 Creative Anti-Patterns** (*Card Soup*, *Double Depth*, *Proximity Inversion*, *Margin Drift*, *Flat Size Scaling*, *Multi-Line Centering*, *Multi-Primary Competition*, *Decorative Chromaticity*). See [PRINCIPLES.md](PRINCIPLES.md) section 6.2 for the complete Creative Composition Playbook.

### Domain G: Page Layout & Shell Policies (`PL1`–`PL6`)

Page structure builds on three layered tiers—**App & Workspace Shells (6)**, **SaaS Page Layouts (18)**, and **Core Structural Primitives (8)**—governed by six layout policies (`PL1`–`PL6`) and dedicated `pageWidth` and `shell` tokens in `packages/tokens/src/tokens.mjs`.

- **PL1 — 4-Tier Page Width Tokens (`max-w-page-*`):** Constrain centered page canvases with semantic container tokens via `PageContainer` rather than ad-hoc pixel or rem literals:

| Token | CSS Variable | Utility | Value | Primary use |
|---|---|---|---|---|
| `page-narrow` | `--cs-page-narrow` | `max-w-page-narrow` | `52rem` (`832px`) | Focused reading, status pages, settings forms, single-step wizards, feeds |
| `page-md` | `--cs-page-md` | `max-w-page-md` | `64rem` (`1024px`) | Checkout flows, resource details, split wizards, standard editorial pages |
| `page-lg` | `--cs-page-lg` | `max-w-page-lg` | `72rem` (`1152px`) | Pricing/comparison grids, documentation pages with outline rail, catalogs |
| `page-xl` | `--cs-page-xl` | `max-w-page-xl` | `80rem` (`1280px`) | Executive dashboards, telemetry consoles, wide collections, galleries |
| `full` | — | `max-w-none` | `100%` | Full-viewport shells, Kanban boards, calendars, diff studios, infinite canvases |

- **PL2 — Shell Chrome Proportions (`--cs-shell-*`):** Application chrome uses eight fixed structural dimensions (`48 / 60 / 220 / 248 / 320 / 360 / 320 / 200`) emitted as `--cs-shell-*` and `--spacing-shell-*` (`h-shell-*`, `w-shell-*`, `top-shell-*`):

| Token | CSS Variable | Value (px) | Utility | Structural role |
|---|---|---|---|---|
| `shell-header-h` | `--cs-shell-header-h` | `48` | `h-shell-header-h` / `top-shell-header-h` | Sticky top bar and `AppShellSidebarHeader` baseline height |
| `shell-rail` | `--cs-shell-rail` | `60` | `w-shell-rail` | Optional far-left icon/workspace rail via `AppShellRail` |
| `shell-sidebar-sm` | `--cs-shell-sidebar-sm` | `220` | `w-shell-sidebar-sm` | Compact `AppShellSidebar` width and secondary nav rail |
| `shell-sidebar-md` | `--cs-shell-sidebar-md` | `248` | `w-shell-sidebar-md` | Standard `AppShellSidebar` width and `AutoGrid` small card width |
| `shell-list` | `--cs-shell-list` | `320` | `w-shell-list` | Standard `AutoGrid` medium item width and master list pane (`@caustic-ui/blocks`) |
| `shell-list-lg` | `--cs-shell-list-lg` | `360` | `w-shell-list-lg` | Wide `AutoGrid` large item width and spacious list pane (`@caustic-ui/blocks`) |
| `shell-inspector` | `--cs-shell-inspector` | `320` | `w-shell-inspector` | Trailing inspector panel in `AppShellAside` (`width="inspector"`) |
| `shell-toc` | `--cs-shell-toc` | `200` | `w-shell-toc` | Trailing "On this page" outline rail (`AppShellAside`, `SplitLayout`) |

- **PL3 — Responsive Collapse & Gutters (`<720 / <900 / <1024 / <1280`):** Shells and multi-column layouts degrade progressively at four deterministic breakpoints while scaling page gutters cleanly:
  - **`<720px` (`breakpoint.compact`):** Top display/heading roles step down one tier (`TL1`); stacked headers and single-column forms.
  - **`<900px`:** Collapsible shell sidebars (`AppShellSidebar` in `AppShell`, and `DocumentShell` in `@caustic-ui/blocks`) collapse into a `Sheet` drawer; `SplitLayout` (`stackBelow="md"`) and `ResizableSplit` stack vertically; `MasterDetailShell` switches between list and detail views.
  - **`<1024px`:** Trailing inspector rails collapse or stack cleanly when `SplitLayout` uses `stackBelow="lg"`.
  - **`<1280px`:** `AppShellAside` outline and inspector rails collapse so the primary stage keeps comfortable reading line length.
  - **Page gutters:** Product density gutters step from `16px` (`px-16`) on narrow viewports to `32px` (`px-32`) at `>=900px`; editorial/spacious pages step up to `48px` (`px-page`).

- **PL4 — Single Scroll Owner & Sticky Header Offset:** Every independently scrollable column in a contained workspace owns a single scroll container (`min-h-0 flex-1 overflow-y-auto` or `AppShellMain` with `contained`) so multi-pane workspaces never trap nested double scrollbars. All sticky toolbars and `SplitLayout` columns offset cleanly below the `48px` shell header via `var(--cs-shell-header-h, 48px)` (for example `top-shell-header-h` or `top-[calc(var(--cs-shell-header-h)+var(--cs-space-24))]`).

- **PL5 — Core Structure vs. Domain Block Boundary:** Core `@caustic-ui/react` owns ONLY domain-agnostic Layout Primitives (11) and the unified `AppShell` (plus standalone triggers). Domain-composed shells (`MasterDetailShell`, `DocumentShell`) and SaaS page templates belong in the private `@caustic-ui/blocks` workspace package outside the npm Core release.

- **PL6 — Grid-Track vs Page-Width Rule:** Custom CSS grid track templates (`grid-cols-[...]`, `grid-rows-[...]`, `[grid-template-columns:...]`, `[grid-template-rows:...]`, including responsive prefixes) are legitimate structural geometry and are exempt from literal-length checks. By contrast, outer page container max-widths must never use ad-hoc pixel or rem literals (`max-w-[72rem]`); always use `PageContainer` or the `max-w-page-narrow|md|lg|xl` semantic width tokens (`PL1`).

## Motion

The source of truth for values is `motion` in `tokens.mjs`. Components use only these tokens.

**Duration (ms).** Six steps for screen transitions and responses, plus names for repeating motion.

| Token | Value | Used for |
|---|---|---|
| `instant` | 0 | No motion |
| `quick` | 120 | Immediate response (hover, press), and exit |
| `swift` | 180 | Short transitions, appearance of small elements |
| `base` | 220 | Standard transitions |
| `gentle` | 280 | Transitions of large areas or large elements |
| `slow` | 400 | Slowest transition |
| `spin` 700, `indeterminate` 1400, `orb` 1600, `shimmer` 2200, `slide` 2400, `scan` 2600, `agent` 4800 | | Repeating motion |

- Exit motion runs at about 60% of enter motion (for example, `swift` 180 pairs with `quick` 120, and `gentle` 280 pairs with `swift` 180).

**Curves.** `standard` (color, size, and changes that stay on screen), `out` (appearance), `in-out` (movement within the screen), `drawer` (sheets and side panels), `in` (disappearance), `spring-soft` (soft overshoot, see the rules below), `linear`. Use `ease-spring` and `duration-spring` as a pair for springs.

**Springs.** Use springs to move position, size, and scale; use curves for color and opacity. Mass is 1, and damping ratio ζ is 1. That is critical damping, so nothing overshoots. `snappy` (stiffness 700), `spring` (380), and `bounce` (300) all have ζ 1. Only the name of `bounce` remains; it doesn't bounce.

**Rules.**
- On press, scale down by only 2% (`scale.press` 0.98). On hover, don't change size or position: the element does not lift. When an element appears, start at 0.96 and move 4px.
- Stagger list items in sequence at 40ms intervals, for up to 8 items.
- Motion must have a job. Don't repeat it as decoration. Repeating motion is allowed only for indicators of running work.
- With `prefers-reduced-motion`, stop both repeating motion and transitions. `:root[data-motion="reduce"]` has the same effect, so an application's own setting reaches every component.
- **Where it appears.** Popups scale in from 0.96 with opacity, from the trigger's transform origin. Modal dialogs scale in from the centre. Sheets slide in from their edge. Exits use `in` at about 60% of the enter duration.
- **Where it does not.** Don't animate keyboard-driven or high-frequency moments (command palette, moving from one tooltip to the next, typing, streaming text, canvas drag). Direct manipulation responds immediately.
- **What moves.** Animate `transform`, `opacity`, `scale`, and `translate`, plus colors on controls. Never use `transition: all`. A collapsing height uses the measured height variable of the primitive.
- **Utilities.** `transition-control` is the one transition list for interactive controls: color, background, border, outline, text-decoration color, fill, stroke, box-shadow, and opacity at `quick`, and scale and translate on the spring so a release eases back. `transition-thumb` is the list for a switch thumb: translate and width on the snappy spring, background color at `quick`. `press` applies the press scale on `:active` when the control is enabled and motion is allowed.
- **Springs in CSS.** The token build turns each spring into a `linear()` easing and its settle time, emitted as `ease-<name>` and `duration-<name>`, so the two always pair.
- **No overshoot.** Nothing passes its target. The only exception is directly manipulated inputs, which may overshoot softly through the `ease-spring-soft` easing token (`cubic-bezier(0.34, 1.9, 0.64, 1)`, about 15%) and never through any other curve. Today only the `slider` thumb press uses it; the `switch` thumb moves on the critically damped `snappy` spring.

## Stacking order

z-index: canvas 0, canvas-overlay 10, chrome 20, sticky 30, popover 40, dialog 60, toast 80, tooltip 90, palette 100.

## Policy

1. **Emphasis is ink.** The primary button uses `text-inverse` text on a `surface-inverse` background. There is no tinted accent color.
2. **State colors show only state, and category colors show only category.**
3. **Use color only through tokens.** Don't write color values directly in components. Check contrast as the "Contrast" table above specifies.
4. **Input fields show their own focus.** A focused input changes its fill. Buttons and other controls show a 2px outer ring only on keyboard focus.

## Components

**Classification and tier.** Each component belongs to one functional category based on what it does: actions, input and selection, data display, feedback, navigation, overlays, layout and structure, or domain group. A tier is either a primitive that can go anywhere, or a composite whose design is set for one situation. Each tier has different axes. The definitions and full classification are in section 2 of PRINCIPLES.md, and the per-tier axes are in section 4.2.

**Component decisions.**
- `Alert` is the only inline alert. Its default variant sits on a regular surface with a state `-edge` border, `text` ink, and a state icon. The sub-variant `soft` fills with `-wash`, uses `-text` ink, and its buttons are soft buttons too. `Alert` also owns the bold first sentence, the guidance button, and the action and dismiss buttons. Use `Toast` only for alerts that pop up and then disappear.
- Don't create a dedicated component for metric values. Put them in the body of a `Card` or `WellCard` following `TL3-3`: eyebrow in `text-small font-medium text-text-secondary`, value in `text-stat font-normal tabular-nums text-text`, and delta/meta in `text-small font-normal text-text-tertiary` with an optional `Badge size="xs"`.
- `Badge` (static status/count pills) runs `xs 20 / sm 24 / md 28 / lg 32` (default `sm`), whereas `Chip` (interactive filter, toggle, and removable pills) runs `xs 24 / sm 28 / md 32 / lg 36` (default `sm`, starting at the 24px interactive hit-target floor).
- Draw all state dots with `DotOrb`. `DotOrb` is an icon, not a component, and you import it from `@caustic-ui/react/orbs`. There are no filled state dots.
- Write counts beside titles and labels as text. Don't create a count badge component.
- Use `text-secondary` for descriptions and `text-tertiary` for metadata. List titles are medium (500).

## Style props specification

This is the style props specification for components. Each component's cva configuration (the `variants` and `sizes` in the catalog) is the reference. The Playground on the documentation site reads `catalog.json` and lets you manipulate every axis of the root component. Section 4.2 of PRINCIPLES.md decides which axes each component has; this section defines the names and values of the axes.

**1. Add an axis only when the shape actually changes.** Don't add an axis that makes no visible difference on screen. Don't attach common axes mechanically to every component (PRINCIPLES B4, B8). Don't add an axis that the component's tier doesn't have.

**2. Fix the names and values of common axes.** A component that has a common axis uses only the values below and adds no new ones. A value may be removed only when that component cannot render it differently.

| Axis | Values | Basis |
|---|---|---|
| `size` | `xs` `sm` `md` `lg` `xl` | Controls follow the `control-*` heights (20, 24, 28, 32, 40), and rows follow the `row-*` heights. The default is `md` |
| `tone` | `neutral` `success` `warning` `danger` `info` | Shows state colors only. **Only these components have it:** the status components alert, toast, badge, progress, empty-state, loading-indicator, agent-request (a composite), avatar, and kbd, and the controls button, icon-button, chip, checkbox, switch, slider, and radio-group. Everything else has none, including layout, editor, list, and card components, and the `skeleton` and `shimmer-text` components. A state that belongs to one row (severity, warning, error) is a row prop, not the container's `tone`. `agent` and `accent` do not exist. Show emphasis with `variant="solid"` and `neutral` (ink). |
| `variant` | `solid` `subtle` `soft` `outline` `ghost` | The five common values. Primitives with a surface (buttons, inputs, select boxes, badges, chips, and so on) support all five. Composite components take no `variant` and use one default design. A variant sets only the appearance. Structural choices such as position, padding, and elevation shadow are separate props, not variants. A component that has `soft` also has `subtle` (see 2-1 below). A value specific to one component is kept apart: record its reason in the catalog entry's note for that axis (for example, tabs `underline`) |
| `radius` | `none` `xs` `sm` `md` `lg` `xl` `full` | Same as the radius token names (see the radius section above). Add it only to components that have a reason to change their corners. `full` applies only to single-piece components (buttons, icon buttons, badges, chips, inputs, skeletons). Containers that hold several items, and composite components, don't accept `full` |
| `gap` | `auto` `none` `xs` `sm` `md` `lg` `xl` | Components that arrange several items (radio groups, tabs, lists, choice groups, and list-like components such as tag input) must have it. `auto` is the component's default spacing, matched to its size and direction. The other values are semantic spacing tokens (0, 4, 8, 12, 16, 24). Don't add it where spacing would break the shape, such as a stepper rail whose items are joined by a line |
| `shadow` | `none` `sm` `md` `lg` | Same as the elevation shadows in the "Depth" table. **Add it only to floating components (dialog, popover, menu, toast, floating-bar, date-picker, sheet, tooltip, canvas-comment, and the popups of select, combobox and color-picker) and to card and surface components (side-panel, card, well-card, choice-tiles, theme-gallery, property-stack, stack-row, calendar, agent-request, and accordion).** Controls, editors, and canvas markers have no shadow prop. A shadow that belongs to a row or part applies to that part |

**2-1. `subtle` and `soft`.** The five values are ordered from strongest to weakest emphasis: `solid`, `subtle`, `soft`, `outline`, `ghost`.

| Value | Surface | Border | Text |
|---|---|---|---|
| `solid` | Strong tone surface (`<tone>-solid`; for neutral, `surface-inverse`) | None | `<tone>-on` |
| `subtle` | Same surface as `soft` | 1px inset tone border (`<tone>-edge`; for neutral, `border`) | Same as `soft` |
| `soft` | Light tone surface (`<tone>-wash`; for neutral, the gray surface the component defines) | None | `<tone>-text` |
| `outline` | None | 1px tone border | `<tone>-text` |
| `ghost` | None (`fill-hover` when hovered) | None | `<tone>-text` |

Components without a `tone` draw only in neutral.

- `subtle` uses the component's `soft` surface and adds only a border. For tracks such as progress bars, switches, and segmented controls, where `soft` paints a track rather than a surface, add the border to the same area that `soft` paints.
- Draw the border with `inset-ring` (`subtleEdgeClass`). It doesn't change size, and it can be used together with a floating component's elevation shadow.
- Hover and press use the same overlays as `soft` (`fill-hover`, `fill-pressed`).

**3. Unique axes use only the fixed names.**

| Axis | Meaning | Examples |
|---|---|---|
| `placement` | Position relative to the screen or an anchor element | dialog center/right/bottom, side-panel start/end |
| `orientation` | Layout direction | horizontal/vertical |
| `kind` | Type of content | code-diff add/remove, agent-request proposal/review |
| `status` | Progress state | pending/answered, idle/working. A state that belongs to one row is a row prop (for example, `status` on a file-upload row) |
| `author` | Who is speaking | user/agent/system |
| `layout` | Inner arrangement | choice-group answer/card |

If you need an axis that isn't in this table, add it to this table first. Don't use a different name for the same meaning.

**4. Merge axes whose meanings overlap with another axis.** Fold the step colors by progress level into `tone`, chip `shape` into `radius`, side-panel `side` into `placement`, and choice-group `appearance` into `layout`. Delete `eyebrowStyle`, `iconTone`, and `selectedFill`, whose meanings were lost when `accent` went away, and the segmented-control `content`, which can be inferred from child content.

**5. Components in the same family share one size scale (`SZ1`).** A size name means the same height, padding, text, and icon anywhere in its family.

| Family | Components | Scale (px) | Default | Compact delta |
|---|---|---|---|---|
| Field & Button | Buttons, icon buttons, inputs, multiline input, select trigger, combobox, pickers | `xs` 28, `sm` 32, `md` 36, `lg` 40 | `md` (`36px`) | `-4px` (`24/28/32/36`, also applied inside inline `SettingsRow` via `SZ2`) |
| Static Badge | Badge (non-interactive status, count, category pills) | `xs` 20, `sm` 24, `md` 28, `lg` 32 | `sm` (`24px`) | n/a |
| Interactive Chip | Chip (interactive filter, toggle, removable pills) | `xs` 24, `sm` 28, `md` 32, `lg` 36 | `sm` (`28px`) | n/a |
| Row (List & Table) | Table rows, list rows | `sm` 32, `md` 36, `lg` 40, `xl` 44, `2xl` 48 | `md` (`36px`) | `-4px` (`28/32/36/40/44`) |
| Option Row | Menu items, tabs, two-line list rows, option tiles | `menu-item` 30, `tab-h` 34, `list-row` 52, `option-tile-h` 54 | `menu-item` | n/a |
| Switch Track | Switch | `xs` 28×16, `sm` 34×20, `md` 40×24, `lg` 48×28 | `md` (`24px`) | n/a |

- Option row: horizontal padding 8, 10, 12, 12; gap between icon and text 8, 8, 10, 10; text `body`, icon 16. Item corners are `sm` and concentric inside an `md` panel (`GL2`).
- Static Badge & Interactive Chip: horizontal padding scales with size; text scales `caption`, `small`, `body`, `body`; icon `12, 12, 14, 16`. `Chip` `xs` starts at `24px` to satisfy the `SZ3` hit-target floor. The clear (×) button follows the chip's text color (by variant and tone): at rest 64%, hovered/pressed 100% with a 12% background of the same color.
- Table cell: row height is a minimum (`row-md` `36px`, compact `32px`). With top and bottom padding of 4, 6, 8, 10, every size keeps a 20px content box. Two-line cells use the same top and bottom padding.
- Text and icons scale proportionally at every size. An icon never grows larger than its text (PRINCIPLES B16).

**6. Icon and text on one line (binding).** Every component follows this. The same rules are set by "Alignment and spacing rhythm" above, section 5.2 of PRINCIPLES, and B17.
- The icon box is square, and `inline-flex items-center justify-center` centers the glyph.
- For controls with a fixed height (buttons, chips, badges, inputs, option rows), use `items-center` to align the icon's center with the text's center, and don't let the line height push out the control's height.
- If the text can wrap onto several lines, use `items-start` and set the icon box height equal to the line height of the first line, so the icon aligns to the first line. Don't use `items-center` on a multi-line group.
- When text of different sizes shares one line, align baselines with `items-baseline`. When an icon is mixed in, align to the first-line box instead of the baseline.
- Lines of the same kind share a start line, baseline, and end line (for example, a menu title starts where the item text starts).

## Browser baseline

OKLCH, `color-mix()`, and `linear()` curves need Chrome and Edge 113 or later, Safari 17 or later, or Firefox 128 or later. Squircle corners need Chromium 139 or later; elsewhere, draw them as circular arcs, as noted above.

## Not covered

- Terminal colors (`ansi-*`) and extended syntax highlighting.
- High-contrast theme. The checker already accepts a third item in `themes`.
- Design canvas tokens (artboard selection, guides, rulers).
