# Caustic design language

Caustic is a general-purpose UI component library built with React, Tailwind 4, and Radix. This document is the design language. It defines values (color, typography, spacing, radius, depth, and motion) and the component prop specifications. [PRINCIPLES.md](PRINCIPLES.md) defines how to find, choose, and compose components and the rules for building them, and [CONTRIBUTING.md](CONTRIBUTING.md) defines the procedure for writing code. If the three documents conflict, resolve them in this order: the tokens (`tokens.mjs`), this document, PRINCIPLES, CONTRIBUTING.

The system is small on purpose: solid surfaces, ink first, and no translucent materials. The values for color, shadow, spacing, radius, text style, and motion live in `tokens.mjs`.

This document does not cover the distribution method or the CSS delivery method. The package is distributed through npm and Caustic's own registry (`npx @caustic/cli add`, `npx @caustic/cli diff`, `npx @caustic/cli update`), and styles come from the consumer's Tailwind 4 setup reading the package's `dist` output.

## Files

| Path | Role |
|---|---|
| `packages/tokens/src/tokens.mjs` | The single source. Holds raw values, semantic themes, scales, and contrast rules |
| `packages/tokens/src/base.css` | The hand-written base layer. Holds the reset, typography styles, and squircle radii |
| `packages/tokens/src/build.mjs` | Checks contrast, then writes `dist/` |
| `packages/tokens/dist/` | Generated output. CSS variables, Tailwind theme, JSON, contrast report, G2 allowlist |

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

**14-step gray scale.** Lightness is in OKLCH, and chroma is 0.

| Step | 50 | 100 | 200 | 300 | 350 | 400 | 500 | 550 | 600 | 700 | 750 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| L | .995 | .975 | .945 | .72 | .68 | .64 | .52 | .50 | .46 | .29 | .225 | .18 | .13 | .09 |

Step 350 is the dark-theme ink of `text-tertiary` and `syntax-comment`. Step 550 is the light-theme ink of the same two tokens.

The large gaps between 200 and 300, and between 600 and 700, are intentional. No role uses those lightness levels. Add a step only when a role needs one.

**Alpha.** `black-a*` and `white-a*` are set at 5, 8, 12, 24, and 50%. They draw lines, state layers, and scrims. Black alpha uses the text ink (L .13), and only `black-a50` is pure black.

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
| Text (5) | `text`, `text-secondary`, `text-tertiary`, `text-disabled`, `text-inverse` |
| Lines and state layers (7) | `border-subtle`, `border`, `border-strong`, `fill-hover`, `fill-pressed`, `fill-selected`, `focus-ring` |
| State 4 × 6 (24) | `success`, `warning`, `danger`, `info` × (mark, `-text`, `-wash`, `-edge`, `-solid`, `-on`) |
| Category 9 × 3 (27) | `category-<color>` (mark), `-face`, `-ink` |
| Syntax highlighting (7) | `syntax-keyword`, `-string`, `-property`, `-number`, `-function`, `-type`, `-comment` |

- There are four surface depths: `bg-sunken` < `bg` < `surface` ≤ `surface-raised`. There are two fills: the pale `surface-muted` and the deep `surface-inverse`.
- State marks use step 400 in the light theme and step 300 in the dark theme.
- Category colors draw dots, tiles, and chips. A name beside a category dot is set in `text`, not in the category color.
- We do not define a color group for agents. Agents are shown only by the glow beam described in "Agent effect" below.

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

- `text-disabled` has no threshold and is not measured.
- Measure alpha tokens after they are composited over the actual background.

## Typography

**Typeface.** Set all human-readable text in one sans-serif. Geist comes first, and SUIT Variable handles Hangul (loaded directly from `@caustic/tokens/fonts.css`). Use Geist Mono only for code (`font-mono`). Numbers, names, and value cells that are not code inherit the parent typeface (PRINCIPLES B15). Set agent replies in the sans-serif `prose` style.

Two more family utilities are shipped but are not for general text. `font-voice` is an alias of `font-ui` (the same stack) kept for the agent components; write `font-ui` in new code. `font-serif` (Newsreader, then Noto Serif KR, then system serifs) is only for the display text of `ColorTile`; an app that wants those two faces loads them itself, and without them the stack falls to a system serif.

**Styles.** There are two groups and eleven styles. Weights come in three values: 400, 500, and 600.

| Group | Style | Size / line height | Weight | Used for |
|---|---|---|---|---|
| General | `caption` | 11 / 16 | 400 | Meta text, badges, keyboard shortcuts |
| General | `small` | 12 / 18 | 400 | Secondary labels, second line of a row, footnotes |
| General | `body` | 13 / 18 | 400 | Default screen text |
| General | `prose` | 15 / 24 | 400 | Long-form reading text: agent replies, documents |
| General | `title-sm` | 15 / 22 | 600 | Section, card, and dialog titles |
| General | `title` | 17 / 24 | 600 | Large titles within a screen |
| General | `title-lg` | 21 / 28 | 600 | Screen titles |
| General | `stat` | 27 / 32 | 600 | Metric numbers |
| General | `display` | 35 / 40 | 600 | First-run and cover screens |
| Code | `code-sm` | 11 / 16 | 400 | Paths and hashes in text |
| Code | `code` | 13 / 20 | 400 | Code blocks, command lines, comparisons |

- Sizes are odd numbers and sit at least 2px apart: 11, 13, 15, 17, 21, 27, and 35. The only even size is `small` (12). All line heights are even.
- Styles that differed only in weight are merged into one. Set the weight with `font-medium` or `font-semibold`.
- Do not set functional text smaller than 11px.

**Hangul.** Keep `word-break: keep-all`. Do not set Hangul letter spacing per style. Use one value per group instead (General: −0.01em). Keep the rule that draws SUIT at weight 700 when it is set at 600 at 18px or larger.

## Spacing, lines, radius, and sizes

**Spacing.** The name is the px value (`p-12` is 12px). The scale is 0, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 80, and 96. Steps are 2px up to 16, 4px up to 48, and 8px or more above that. A value not on the list has no class, so a mismatched value shows up immediately.

**Semantic spacing.** Each token is a spacing step, so the Tailwind utility is the property prefix followed by the full token name: `gap-gap-md`, `p-pad-card`, `px-pad-control-x`. The repeated word is expected (`gap-` is the property, `gap-md` the token). A component's `gap` prop takes the short names (`xs`, `sm`, and so on) and draws these utilities.

| Token | Value | Utility | Used for |
|---|---|---|---|
| `gap-xs` | 4 | `gap-gap-xs` | Icon and text |
| `gap-sm` | 8 | `gap-gap-sm` | Items within a line |
| `gap-md` | 12 | `gap-gap-md` | Groups within a card |
| `gap-lg` | 16 | `gap-gap-lg` | Cards and blocks |
| `gap-xl` | 24 | `gap-gap-xl` | Sections |
| `gap-2xl` | 32 | `gap-gap-2xl` | Large areas of a screen |
| `pad-control-x` / `-y` | 8 / 4 | `px-pad-control-x` / `py-pad-control-y` | Buttons, input fields |
| `pad-card` | 12 | `p-pad-card` | Cards, row groups |
| `pad-panel` | 16 | `p-pad-panel` | Panels, dialogs |
| `pad-page` | 24 | `p-pad-page` | Screens such as settings |

**Line widths.** Use 0.5, 1, 1.5, and 2px only as line widths (hairlines, inset lines, icon strokes). Do not use them as spacing. Icon strokes are 1. Markers are shapes, not lines, and are sized on the size scale: severity bars, slider level marks, constraint pins, and dial ticks may be 3 to 5px.

**Radius.** There are seven general tokens: `radius-none` 0, `radius-xs` 4, `radius-sm` 8, `radius-md` 14, `radius-lg` 20, `radius-xl` 24, `radius-full`. Cards use `radius-md`.

Five more tokens belong to application shells and are not values of the `radius` prop: `rounded-window` 32, `rounded-panel` 22, `rounded-toolbar` 14, `rounded-toolbar-item` 10, and `rounded-toast` 22. They are concentric: the window radius minus the window inset (10) is the panel radius, and the toolbar radius minus the toolbar padding (4) is the toolbar item radius.

- **One vocabulary, which is the token name.** A component's `radius` prop accepts only `none`, `xs`, `sm`, `md`, `lg`, `xl`, and `full`. Do not add new values.
- **Shared maps.** `RADII`, `radiusClass` and `blockRadiusClass` in `lib/common-props.ts` define the values and their classes; each value draws the token of its own name (`md` draws `rounded-md`). A container or composite uses `BlockRadius` and `blockRadiusClass`. A component writes its own map only for a value that really draws something else, as a spread over the shared one. The exception is a concentric map, where an inner part's corner is derived from the outer radius (the items of `segmented-control`, the rows of `breadcrumb`); it maps each outer value to the inner token and stays separate.
- `full` is accepted only by single-piece components (buttons, icon buttons, badges, chips, inputs, skeletons). Containers that hold several items and composite components do not accept it.

**Squircle.** Corner smoothing is a core visual principle.
- Draw every rounded element with a radius token and `corner-shape: squircle`. Arbitrary radii are not allowed, and G2 blocks them.
- Write tokens as integers and multiply by `--cs-corner-scale` when drawing. Where `corner-shape` is supported (Chromium 139 or later, Electron), the scale is 1.2. Where it is not, the scale is 0.684. 0.684 is the arc closest to a squircle, and shadows, hairlines, and focus rings still line up with it.
- Reference images are captured in Chromium, so the squircle shape is the reference.
- The concentric radius rule still applies. Do not nest a larger radius inside a smaller one.

**Sizes.**
- Icons: `icon-xs` 12, `-sm` 14, `-md` 16, `-lg` 20, `-xl` 24 (`size-icon-xl` is for large empty-state and picker glyphs).
- Controls: `control-xs` 20 (chips), `-sm` 24, `-md` 28, `-lg` 32, `-xl` 40, `-2xl` 48. A component's `size` name does not equal the token name: a `md` button is `control-lg` (32). The table in section 5 below lists the pixel heights per family.
- Fields: `field-xs` 32, `-sm` 36, `-md` 40, `-lg` 44. Under `data-density="desktop"` fields take the control scale (24, 28, 32, 40).
- Compact variants: `control-compact-*` and `field-compact-*` are the heights under `data-density="compact"`.
- List rows: `row-sm` 28, `row-md` 32, `row-lg` 36, `row-xl` 40, `row-2xl` 44. Table rows use `row-md`.
- Minimum pointer target: 24, used as `min-h-hit`, `min-w-hit` or `size-hit` (the token `--cs-hit-min` ships as `--spacing-hit`).
- Settings rows: height 44, side padding 16, 40 between sections.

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

## Agent effect

The only effect that represents an agent is the glow beam on the chat input. Elsewhere, do not represent an agent with color, shadow, light, or motion.

- **Shape.** Light appears only on the straight segment of the input's bottom edge. A thin rainbow line flows along it, and the light particles above it spread faintly into the inside of the box. The rounded corner curves, side edges, and top edge use the normal border color. Both ends fade out before the curve begins.
- **States.** Light moves only while a turn is running (`run`). When the turn waits for approval (`wait`), the light stops and the bottom edge locks to the warning color. With reduced motion, it is a still rainbow line. While idle (`off`), it is not drawn.
- **Where the same rule applies.** The bottom edge of a running tool chip and the line below the header while a conversation loads also use the same light.
- **Where the values live.** The 11 glow colors and the intensity values are not semantic tokens. They are values inside the effect component. The light theme layers with multiply blending, and the dark theme with additive blending.
- **Implementation.** No Caustic component draws this effect yet. When building it as a component, follow the shape and states in this section.

## Alignment and spacing rhythm

- **Don't align by line height.** When you place an icon or component on the same line as text, make the icon box height equal to the line height of the adjacent text (for an icon next to `body` 13/18 text, use an 18px box and center the icon in it). If the text can wrap onto several lines, align the icon to the first line (`items-start` with a line-height box). Don't use `items-center` on a multi-line group. Center single-line text inside a control with a fixed height, and make sure the line height doesn't push the control's height out. When text of different sizes shares one line, align it on the baseline; when an icon is mixed in, align it to the first-line box instead.
- **Spacing and alignment form one system.** Use one semantic spacing step for the gap between sections on a given screen, and don't mix steps. Separate sibling elements with `gap`, and don't attach margin to each element. Align the start line, baseline, and end line of rows of the same kind.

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
- The `agent` duration (4800) belongs to the light-beam component, and only the agent mark repeats.

**Curves.** `standard` (color, size, and changes that stay on screen), `out` (appearance), `in-out` (movement within the screen), `drawer` (sheets and side panels), `in` (disappearance), `spring-soft` (soft overshoot, see the rules below), `linear`. Use `ease-spring` and `duration-spring` as a pair for springs.

**Springs.** Use springs to move position, size, and scale; use curves for color and opacity. Mass is 1, and damping ratio ζ is 1. That is critical damping, so nothing overshoots. `snappy` (stiffness 700), `spring` (380), and `bounce` (300) all have ζ 1. Only the name of `bounce` remains; it doesn't bounce.

**Rules.**
- On press, scale down by only 2% (`scale.press` 0.98). On hover, don't change size or position: the element does not lift. When an element appears, start at 0.96 and move 4px.
- Stagger list items in sequence at 40ms intervals, for up to 8 items.
- Motion must have a job. Don't repeat it as decoration. Repeating motion is allowed only for agents and loading indicators.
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
3. **Agents appear only as a light beam.** Don't use light or repeating motion as decoration.
4. **Use color only through tokens.** Don't write color values directly in components. Check contrast as the "Contrast" table above specifies.
5. **Input fields show their own focus.** A focused input changes its fill. Buttons and other controls show a 2px outer ring only on keyboard focus.

## Components

**Classification and tier.** Each component belongs to one functional category based on what it does: actions, input and selection, data display, feedback, navigation, overlays, layout and structure, or domain group. A tier is either a primitive that can go anywhere, or a composite whose design is set for one situation. Each tier has different axes. The definitions and full classification are in section 2 of PRINCIPLES.md, and the per-tier axes are in section 4.2.

**Component decisions.**
- `Alert` is the only inline alert. Its default variant sits on a regular surface with a state `-edge` border, `text` ink, and a state icon. The sub-variant `soft` fills with `-wash`, uses `-text` ink, and its buttons are soft buttons too. `Alert` also owns the bold first sentence, the guidance button, and the action and dismiss buttons. Use `Toast` only for alerts that pop up and then disappear.
- Don't create a dedicated component for metric values. Put them in the body of a `Card` or `WellCard`. The label uses `body` with `text-tertiary`, and the value uses the `stat` style.
- Chips come in two sizes: `xs` 20 and `sm` 24.
- Draw all state dots with `DotOrb`. `DotOrb` is an icon, not a component, and you import it from `@caustic/react/orbs`. There are no filled state dots.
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

**5. Components in the same family share one size scale.** A size name means the same height, padding, text, and icon anywhere in its family.

| Family | Components | xs | sm | md | lg | Default |
|---|---|---|---|---|---|---|
| Control | Buttons, icon buttons | 24 | 28 | 32 | 40 | md |
| Input | Input, multiline input, select trigger, combobox | 32 | 36 | 40 | 44 | md |
| Option row | Menu item, select option, combobox option and row | 32 | 36 | 40 | 44 | menu xs; select and combobox use the same name as their trigger |
| Tag | Chip, badge | 20 | 24 | 28 | 32 | chip sm, badge xs |
| Table row | Table | `sm` 28 | `md` 32 | `lg` 36 | `xl` 40 | md |
| Switch track | Switch | 28×16 | 34×20 | 40×24 | 48×28 | md |

- Option row: horizontal padding 8, 10, 12, 12; gap between icon and text 8, 8, 10, 10; text `body`, icon 16. Don't add a 28px row. Select and combobox have the same height as their trigger when both use the same size name. Item corners are `sm` and concentric inside an `md` panel.
- Tag: horizontal padding 6, 8, 10, 12; text `caption`, `small`, `body`, `body`; icon 12, 12, 14, 16. The clear (×) button follows the chip's text color (by variant and tone). At rest it is 64%; when pressed or hovered, it is 100% with a 12% background of the same color.
- Table cell: row height is a minimum. With top and bottom padding of 4, 6, 8, 10, every size keeps a 20px content box. Two-line cells use the same top and bottom padding.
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
