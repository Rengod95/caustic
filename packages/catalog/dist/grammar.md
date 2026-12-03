# Caustic Design Grammar (v2.0.0)

> Typed generative grammar for Caustic interfaces across seven domains: Boundary, Spatial, Sizing, Typography, Geometry, Composition, and Page Layout & Shells.

This file is generated from `packages/catalog/src/grammar.ts` (`dist/grammar.json`). Read alongside `DESIGN.md` and `tokens.md` before composing screens or editing components.

## Domain A: Boundary & Surface Law (BL1-BL3)

### BL1: Boundary Escalation

- **Escalation order:** `space` -> `surface` -> `hairline`
- **Rule:** Separate content using the weakest sufficient boundary signal in order: Space -> Surface -> 1px Hairline. Never combine redundant boundaries for the same grouping.
- Do not add a default outline border to a resting bg-surface sheet sitting on bg-bg; surface contrast already defines the boundary.
- Do not nest a bordered card inside another card.
- Do not combine a resting hairline edge with a floating drop shadow on the same element.

### BL2: 3-Mode Surface-Gap Inversion Matrix

Higher framing tightness inverts external gaps: unframed content breathes with wide gaps, standalone matte cards use medium gaps, and framed bento trays collapse bezel and tile gaps to 4px while keeping generous 24px internal sheet padding.

| Mode | Surfaces | Outer Bezel | Gap | Inner Pad | Concentric |
|---|---|---|---|---|---|
| **M1 Unframed** | bg-bg | none | gap-24 (block) / gap-48 (section) | none | n/a |
| **M2 Standalone Matte** | bg-surface on bg-bg | none | gap-16 (grid) / gap-24 (editorial) | 24px (`p-card`) | md (14px) |
| **M3 Framed Bento Shell** | bg-bg-sunken + 1px border-subtle tray wrapping bg-surface sheets | 4px (`p-4`) | gap-4 | 24px (`p-card`) | outer - 4px = inner (lg 18px -> md 14px, xl 24px -> lg 18px) |

### BL3: Hairline Governance

- **Symmetric band divider:** Separate equal vertical bands with 1:1 optical symmetry: 24px gap before the rule and 24px top padding after the rule. (`gap-24 + border-t border-border-subtle pt-24`).
- **Divided footer bleed:** A divided card footer bleeds horizontally to the inner 1px edge using -mx-[calc(inset-1px)] with py-16 vertical symmetry. Bleed tokens: `card-bleed-xs` 7px, `card-bleed-lg` 19px.
- **Resting card borders:** Resting bg-surface cards on bg-bg carry no default outline border; apply shadow-edge only when a resting sheet sits on a same-luminance surface.
- **Table headers:** Do not paint table headers with a heavy bg-bg-sunken fill; keep the header light and separate it from rows with a single 1px border-border-subtle bottom rule.

## Domain B: Spatial Decision Matrix & Jump Ratio (SL1-SL4)

### SL1: Role Separation & Legal Margin Exemptions

Separate sibling elements exclusively with parent gap utilities (flex/grid gap-*). Padding belongs to containers; margin is reserved strictly for the four legal exemptions.

- **Forbidden sibling utilities:** `mt-*`, `mb-*`, `ml-*`, `ms-*`, `mr-*`, `me-*`, `space-y-*`, `space-x-*`
- **Four legal margin exemptions:**
  - **reset** (`m-0, mx-0, my-0`): Explicitly zero inherited browser or prose element margins.
  - **auto** (`mx-auto, ml-auto, ms-auto, mr-auto, me-auto, mt-auto`): Horizontal centering or pushing trailing controls to the opposite rail edge.
  - **negative-bleed** (`-mx-*, -mb-*, -mt-*, -mr-*, -ms-*, -me-*`): Optical bleed for divided footers, hairline alignment, and full-bleed dividers.
  - **design-allow** (`Documented geometry exceptions in designAllow`): Audited internal component geometry offsets that cannot be expressed as flex/grid gaps.

### SL2: Minimum Jump Ratio

- **Minimum tier jump:** >= 2x across adjacent hierarchy tiers.
- **Lockup-to-control jump:** 4x (gap-4 (label + description) -> gap-16 (stacked input or content block)).
- **Rule:** Every step up in structural hierarchy increases separation by at least 2x so grouping reads instantaneously; a text lockup stepping to a stacked input or content block jumps 4x (4px -> 16px).

### SL3: Canonical Relationship-to-Token Decision Table

Choose spacing by structural relationship and density profile rather than guessing raw pixel numbers.

| Relationship | Tier | Product Default | Spacious | Compact |
|---|---|---|---|---|
| Editorial 2-Tone title + subtitle | `T0` | gap-0 | gap-0 | gap-0 |
| Control/row label + description (T0 Lockup) | `T0` | gap-4 | gap-4 | gap-2 |
| Icon to label / Bento bezel & tile (T1) | `T1` | gap-4 / p-4 | gap-8 / p-4 | gap-4 |
| Inline action group / filter chips / list item internals (T2) | `T2` | gap-8 | gap-12 | gap-4 |
| Stacked label+description to input control | `T2-T3` | gap-16 | gap-16 | gap-12 |
| Section header to section content / card internal stack (T3) | `T3` | gap-16 | gap-24 | gap-12 |
| Card/sheet/dialog standard internal padding (T3) | `T3` | p-24 (p-card) | p-24 / p-32 | p-16 (p-card-sm) |
| Standalone card grid / form field stack (T4) | `T4` | gap-16 / gap-24 | gap-24 / gap-32 | gap-12 |
| Top-level page section separation (T5) | `T5` | gap-32 / gap-48 | gap-64 / gap-96 | gap-24 |

### SL4: Polar 10-Step Canonical Ladder & Unified Surface Paddings

Use only the 10-step canonical ladder (0, 4, 8, 12, 16, 24, 32, 48, 64, 96) for layout gaps and paddings; intermediate steps exist only for audited micro-geometry inside primitives.

- **Canonical 10-step ladder (px):** `0`, `4`, `8`, `12`, `16`, `24`, `32`, `48`, `64`, `96`
- **Semantic gap aliases:** `none` 0px, `xs` 4px, `sm` 8px, `md` 12px, `lg` 16px, `xl` 24px, `2xl` 32px, `3xl` 48px, `4xl` 64px, `5xl` 96px
- **Unified surface paddings:** `card-sm` 16px, `card` 24px, `panel` 24px, `section` 48px, `section-lg` 64px, `page` 48px, `pad-control-x` 12px, `pad-control-y` 6px

## Domain C: Sizing & Contextual Scale Law (SZ1-SZ3)

### SZ1: 6-Family Coupled Sizing Table

Each component family scales height, horizontal padding, text role, and icon size together so sizes stay visually proportional.

| Family | Scale | Default | Compact Delta | Notes |
|---|---|---|---|---|
| **Field & Button** | `xs` 28px, `sm` 32px, `md` 36px, `lg` 40px | `md` | -4px | Inputs, buttons, select triggers, and pickers share the 28/32/36/40 ladder (md=36px; compact 24/28/32/36). Large controls step up text and icon together (text-prose + size-icon-lg). |
| **Static Badge** | `xs` 20px, `sm` 24px, `md` 28px, `lg` 32px | `sm` | n/a | Non-interactive status, count, and category pills; never used as clickable filters. |
| **Interactive Chip** | `xs` 24px, `sm` 28px, `md` 32px, `lg` 36px | `sm` | n/a | Interactive filter, toggle, and removable chips; xs starts at 24px to satisfy the interactive hit-target floor. |
| **Row (List & Table)** | `sm` 32px, `md` 36px, `lg` 40px, `xl` 44px, `2xl` 48px | `md` | -4px | Table and list rows default to row-md (36px) matching 14/21 body text; data-density="compact" steps every row down 4px (28/32/36/40/44). |
| **Option Row** | `menu-item` 30px, `tab-h` 34px, `list-row` 52px, `option-tile-h` 54px | `menu-item` | n/a | Selectable menu items, tabs, two-line list rows, and option tiles use fixed named component height tokens. |
| **Switch Track** | `xs` 16px, `sm` 20px, `md` 24px, `lg` 28px | `md` | n/a | Track widths scale proportionally (28/34/40/48px) with a 2px-inset capsule thumb (12/16/20/24px) that widens on press. |

### SZ2: Contextual Inline SettingsRow Downshift

Inside a horizontal SettingsRow (layout="inline"), nested fields, pickers, and buttons automatically step down one notch (md 36px -> 32px) via zero-specificity cycle-free compact field tokens.

- **Selector:** `:where([data-slot="settings-list-row"][data-layout="inline"] [data-slot="settings-list-row-control"])`
- **Token remap:** `--cs-field-* and --spacing-field-* -> var(--cs-field-compact-*)`
- **Step-down:** `xs` 28px -> 24px, `sm` 32px -> 28px, `md` 36px -> 32px, `lg` 40px -> 36px

### SZ3: Icon Box Alignment, Hit Target Floor & Box-Sizing

- **Icon scale:** `xs` 12px, `sm` 14px, `md` 16px, `lg` 20px, `xl` 24px
- **Icon box:** Wrap leading and trailing icons next to text in a 1lh box (h-[1lh]) so the glyph centers optically on the text cap height.
- **Multi-line alignment:** Use items-start whenever accompanying text can wrap to multiple lines; reserve items-center strictly for single-line controls.
- **Hit target floor:** >= 24px
- **Box sizing:** `box-sizing: border-box`

## Domain D: Typography & Pairing Grammar (TL1-TL4)

### TL1: 12px-Floor 10-Step UI Scale & Responsive Step-Down

Minimum size floor: 12px. Below 720px (breakpoint.compact), the top four roles (display-lg, display, stat, title-lg) automatically step down one tier via CSS custom properties.

| Role | Family | Size / Line-Height | Weight | Tracking | Below 720px |
|---|---|---|---|---|---|
| `caption` | ui | 12/16px | 400 | 0.01em | same |
| `small` | ui | 13/18px | 400 | 0.005em | same |
| `body` | ui | 14/21px | 400 | 0em | same |
| `prose` | ui | 16/24px | 400 | 0.005em | same |
| `title-sm` | ui | 16/22px | 500 | -0.01em | same |
| `title` | ui | 20/28px | 400 | -0.015em | same |
| `title-lg` | ui | 24/33px | 400 | -0.015em | 20/28px |
| `stat` | ui | 30/40px | 400 | -0.02em | 24/33px |
| `display` | ui | 36/45px | 400 | -0.02em | 30/40px |
| `display-lg` | ui | 48/52px | 400 | -0.025em | 36/45px |
| `code-sm` | mono | 12/18px | 400 | 0em | same |
| `code` | mono | 13/24px | 400 | 0em | same |

### TL2: Weight Governance & 4-Tier Ink Hierarchy

- **Regular (400, `font-normal`):** Display roles, section headings, body copy, prose, stat values, and table data cells.
- **Medium (500, `font-medium`):** Control labels, title-sm subheadings, KPI eyebrows, table headers, and interactive row labels.
- **Banned weights:** `font-semibold`, `font-bold`, `font-extrabold`
- **Ink hierarchy:** `text` (Primary titles, active labels, values, and primary icons.) -> `text-secondary` (Descriptions, supporting subtitles, table headers, and secondary labels.) -> `text-tertiary` (Timestamps, counts, footnotes, and quiet metadata.) -> `text-placeholder` (Empty input and picker placeholders (placeholder:text-text-placeholder).) -> `text-disabled` (Disabled controls and non-interactive unavailable labels.)
- **Slot color ownership:** Never override child slot ink from an ancestor via invasive selectors such as [&_[data-slot=...]]:text-text; every slot owns its own semantic text token.

### TL3: 4 Canonical Typographic Pairing Formulas

Pair hierarchy through size and ink contrast rather than heavy weights.

| Code | Pairing | Primary Slot | Secondary / Supporting | Gap Rule |
|---|---|---|---|---|
| `TL3-1` | **Editorial 2-Tone** | text-display / text-title-lg / text-title font-normal text-text text-balance | Same or one-step smaller role, font-normal text-text-secondary text-pretty | gap-0 (zero gap; line-height provides the cadence) |
| `TL3-2` | **Control / Settings Row** | text-body font-medium text-text | text-small font-normal text-text-secondary text-pretty | gap-4 lockup (compact: gap-2); gap-16 before stacked controls |
| `TL3-3` | **KPI / Metric Card** | text-stat font-normal tabular-nums text-text | Eyebrow: text-small font-medium text-text-secondary; Delta/meta: text-small font-normal text-text-tertiary + optional Badge size="xs" | gap-4 eyebrow-to-stat or gap-16 card internal stack inside p-card (24px) |
| `TL3-4` | **Data Table** | Cells: text-body font-normal text-text (numeric cells add tabular-nums) | Headers: text-caption font-medium text-text-secondary on light surface; Sub-labels: text-small font-normal text-text-tertiary | Row height row-md (36px), compact 32px; 1px border-border-subtle row dividers |

### TL4: Wrapping, Ligatures, Measure, Tracking & Hangul

- **Headings:** Apply text-balance to multi-word headings and titles (title-sm through display-lg).
- **Ligature suppression (>= 24px):** `title-lg`, `stat`, `display`, `display-lg` apply `font-variant-ligatures: none; font-feature-settings: "liga" 0, "ss01";`
- **Descriptions:** Apply text-pretty to descriptions, subtitles, and paragraph copy to prevent orphan words.
- **Measure tokens:** `max-w-measure-narrow` (45ch), `max-w-measure-body` (60ch), `max-w-measure-prose` (68ch)
- **Kicker tracking:** `tracking-kicker` (0.05em Latin, 0em Korean)
- **Tabular numerals:** Apply tabular-nums on text-stat, counters, pricing, timestamps, progress readouts, and numeric table columns.
- **Monospace:** Restrict font-mono (Geist Mono) strictly to code, diffs, CLI commands, and literal token identifiers; prose numbers inherit the UI sans.
- **Hangul:** Korean text resolves to SUIT Variable (v2.0.5, unicode-range scoped to Hangul and CJK punctuation) with -0.01em tracking under [lang|="ko"], 0em kicker tracking, and word-break: keep-all; when SUIT is not loaded, the stack falls back to Apple SD Gothic Neo and Malgun Gothic.
- **Font setup:** Zero font redistribution: @caustic-ui/tokens ships font stacks and URL constants only (pure MIT) and never emits remote @import calls in caustic.css or styles.css. Run `npx @caustic-ui/cli fonts [cdn|local|next|system]`.
  - `cdn`: Standard web apps: add Google Fonts <link> for Geist and Geist Mono plus jsDelivr <link> for SUIT Variable v2.0.5.
  - `next`: Next.js apps: load Geist and Geist_Mono via next/font/google, bind --cs-font-ui and --cs-font-mono to their CSS variables, and load SUIT Variable via <link> or local self-hosting.
  - `local`: Electron, offline, or strict-CSP apps: run npx @caustic-ui/cli fonts local to download SUIT-Variable.woff2 (SHA-256 verified) and OFL.txt, write local fonts.css, and install geist or @fontsource-variable/geist locally.
  - `system`: Zero external font requests: rely on OS native fallbacks (Apple SD Gothic Neo, Malgun Gothic, system-ui, ui-monospace) with Hangul tracking intact.

## Domain E: Geometry & Concentricity Law (GL1-GL3)

### GL1: Squircle Radius Scale

- **Squircle scaling:** 1.65x under `corner-shape: squircle`, 0.941x circular fallback.
- **Base radii:** `none` 0px, `xs` 6px, `sm` 10px, `md` 14px, `lg` 18px, `xl` 24px, `full` full pill
- **Full pill rule:** Only single-piece controls (Button, IconButton, Badge, Chip, Input, Switch, Avatar, Pill Tabs) may use rounded-full; multi-child containers cap at block radii (none through xl).

### GL2: Concentric Inner Radius & Sliding Thumb Sync

- **Formula:** innerRadius = outerRadius - bezel (step down one radius token per padded nesting layer)
- **Concentric inner radius map:** `none` -> `none`, `xs` -> `xs`, `sm` -> `xs`, `md` -> `sm`, `lg` -> `md`, `xl` -> `lg`, `full` -> `full`
- **Sliding thumb sync:** Sliding indicators and active thumbs (SegmentedControl, ToggleGroup, ButtonGroup, Tabs, Switch) derive their corner radius from concentricInnerRadius(outer) and inherit corner-shape.

### GL3: Single Depth Cue

- **Rule:** An element carries at most one depth cue in a given state: resting shadow-edge (or inset-ring) XOR floating shadow-sm / shadow-md / shadow-lg.
- **Resting cue:** shadow-edge (1px inset border-subtle hairline)
- **Floating cues:** `shadow-sm`, `shadow-md`, `shadow-lg`

## Domain F: Creative Composition Grammar (CG)

### Mood Invariants (5)

1. **Monochrome ink first.** Chrome is neutral gray and emphasis is inverse ink (surface-inverse + text-inverse). Chromatic hues appear only for status or category meaning.
2. **Emphasis budget.** At most one Button variant="solid" per viewport band; adjacent actions step down to outline or ghost.
3. **Opaque 4-step matte surfaces.** Layer surfaces cleanly across bg-sunken -> bg -> surface -> surface-raised without backdrop blur or translucent chrome noise.
4. **1px hairline diagram grammar.** Structural diagrams use 1px vector-effect="non-scaling-stroke", 0.1 4 dotted guides with round caps, and hollow junction nodes filled with their parent surface.
5. **Calm 400/500 typography.** Establish hierarchy through scale, measure, and four-tier ink contrast with regular (400) headings/body and medium (500) labels; never shout with semibold or bold.

### Generative Composition Archetypes (7)

| Archetype | Mode | Spatial Signature | Best For |
|---|---|---|---|
| `asymmetric-narrative-chapter` (**Asymmetric Narrative Chapter**) | `M1/M2` | T5 gap-48/64 between chapters, T3 gap-16/24 copy stack, measure-narrow/body | Product narrative sections, landing chapters, feature walkthroughs, and docs introductions. |
| `concentric-bento-tray` (**Concentric Bento Tray**) | `M3` | M3 p-4 outer bezel, gap-4 inner tile gaps, p-card (24px) inside every sheet | Feature showcases, token maps, theme galleries, and dense multi-tile KPI clusters. |
| `borderless-ruled-flow` (**Borderless Ruled Flow**) | `M1` | T5 gap-48 sections, BL3 gap-24 + border-t pt-24 rules, T4 gap-24 form stacks, measure-body | Workspace settings, account preferences, multi-section forms, and configuration pages. |
| `recessed-metric-well` (**Recessed Metric Well**) | `M2/M3` | T5 gap-48 bands, M3 p-4/gap-4 KPI tray or M2 gap-24 chart grid, TL3-3 stat + TL3-4 table | Analytics dashboards, billing overviews, usage telemetry, and financial summaries. |
| `pinned-footer-comparison-grid` (**Pinned-Footer Comparison Grid**) | `M2` | M2 gap-16/24 grid, p-card (24px), BL3 -mx-[calc(inset-1px)] + py-16 divided footer | Plan tiers, model comparisons, template pickers, and option matrices. |
| `contextual-product-shell` (**Contextual Product Shell**) | `M2` | data-density="compact" chrome (T5 gap-24, T3 p-16, T2 gap-8, T0 gap-2), SZ2 inline rows | Design editors, canvas reviews, code-review studios, and multi-pane IDEs. |
| `centered-reading-rail` (**Centered Reading Rail**) | `M1/M2` | max-w-measure-prose (68ch / ~42rem), T5 gap-32/48 turns, T3 p-card / gap-16 internals | Agent sessions, technical documentation, changelogs, and long-form reviews. |

### Creative Anti-Patterns (8)

| Anti-Pattern | Violates | Symptom | Remedy |
|---|---|---|---|
| **Card Soup** (`card-soup`) | `BL1` | Wrapping every group in a bordered card or nesting cards inside cards. | Escalate boundaries strictly as Space -> Surface -> Hairline; reserve cards for distinct peers. |
| **Double Depth** (`double-depth`) | `GL3` | Combining shadow-edge or a 1px border with shadow-sm/md/lg on the same resting or floating element. | Use shadow-edge only for resting elements and a single elevation shadow only for floating elements. |
| **Proximity Inversion** (`proximity-inversion`) | `SL2` | Inner group gaps equal or exceed outer container gaps, blurring which label owns which control. | Maintain at least a 2x jump ratio across tiers and 4x (4px -> 16px) from lockup to stacked control. |
| **Margin Drift** (`margin-drift`) | `SL1` | Pushing siblings apart with ad-hoc mt-*, mb-*, ml-*, or space-y-* classes. | Move sibling spacing to parent flex/grid gap-* and keep margins strictly to the four legal exemptions. |
| **Flat Size Scaling** (`flat-size-scaling`) | `SZ1` | Growing control height from sm to lg while leaving font size, icon size, or padding static. | Couple height, padding, text role, and icon size across every step of the sizing family. |
| **Multi-Line Centering** (`multi-line-centering`) | `SZ3` | Using items-center on a row whose text wraps, leaving the leading icon floating between lines. | Use items-start and place the icon in a 1lh box aligned to the first line of text. |
| **Multi-Primary Competition** (`multi-primary-competition`) | `CG` | Rendering two or more Button variant="solid" ink actions inside the same viewport band. | Keep one solid primary action per band and step secondary commands down to outline or ghost. |
| **Decorative Chromaticity** (`decorative-chromaticity`) | `CG` | Applying status or category hues to decorative banners, brand tints, or neutral chrome. | Keep chrome neutral monochrome ink; reserve color exclusively for state (status) and classification (category). |

## Domain G: Page Layout & Shell Policies (PL1-PL6)

App shells, purpose-built page layouts, and core structural primitives share four page-width tokens, fixed shell chrome dimensions, predictable responsive collapse breakpoints, and single-scroll-owner panes.

### Page Layout & Shell Policies (PL1-PL6)

- **PL1 Page Width 4-Tier Tokens:** Constrain centered page content with PageContainer or the four semantic max-w-page-* tokens (max-w-page-narrow 52rem, max-w-page-md 64rem, max-w-page-lg 72rem, max-w-page-xl 80rem) or full for workspace canvases; never write ad-hoc max-w-[Nrem] page wrappers.
- **PL2 Shell Chrome Proportions:** Size persistent shell chrome from the --cs-shell-* tokens (48px sticky header, 60px optional AppShellRail, 220px/248px navigation sidebar, 320px/360px list/grid tracks, 320px inspector, 200px outline rail) so landmarks remain stable across routes.
- **PL3 Responsive Collapse & Gutters:** Collapse layout chrome progressively across four breakpoints: below 720px display typography steps down one tier, below 900px AppShell sidebars collapse into a Sheet and SplitLayout / ResizableSplit stack vertically, below 1024px inspector splits stack when stackBelow="lg", and below 1280px AppShellAside rails hide. Scale horizontal gutters from 16px to 32px in product views and from 24px to 48px in editorial views.
- **PL4 Single Scroll Owner & Sticky Offset Contract:** Give each independent vertical or horizontal region inside a workspace shell a single scroll owner (min-h-0 flex-1 overflow-y-auto, or AppShellMain with contained=true) to avoid nested double scrollbars. Offset sticky inner headers, rails, and SplitLayout columns by var(--cs-shell-header-h, 48px).
- **PL5 Core Structure vs. Domain Block Boundary:** Core @caustic-ui/react ships only domain-agnostic Layout Primitives (11) and the unified AppShell. Domain-composed workspace shells and SaaS page templates belong in the private caustic-pro repository, separated from MIT Core primitives.
- **PL6 Grid-Track vs Token Policy:** Custom CSS Grid track templates (grid-cols-[...] and grid-rows-[...]) are legitimate for proportional pane splits and asymmetric columns, while container max-widths, paddings, and gaps must use PageContainer and semantic tokens (max-w-page-*, p-*, gap-*).

### Page Width Tokens

| Token | Size (rem) | Size (px) | Use Case |
|---|---|---|---|
| `page-narrow` | `52rem` | `832px` | Settings forms, single-column wizards, status pages, and focused reading flows. |
| `page-md` | `64rem` | `1024px` | Activity feeds, checkout flows, and moderate two-column product screens. |
| `page-lg` | `72rem` | `1152px` | Resource detail views, pricing comparisons, documentation guides, and editorial chapters. |
| `page-xl` | `80rem` | `1280px` | Executive dashboards, telemetry stages, data collections, and marketplace galleries. |
| `full` | `100%` | `100%` | Full-bleed workspace shells, kanban boards, calendars, workbenches, and infinite canvases. |

### Shell Chrome Dimensions

| Token | CSS Variable | Size (px) | Role |
|---|---|---|---|
| `shell-header-h` | `--cs-shell-header-h` | 48px | Sticky application top bar and AppShellSidebarHeader baseline height. |
| `shell-rail` | `--cs-shell-rail` | 60px | Optional far-left product or organization icon rail via AppShellRail. |
| `shell-sidebar-sm` | `--cs-shell-sidebar-sm` | 220px | Compact AppShellSidebar width and secondary navigation rail. |
| `shell-sidebar-md` | `--cs-shell-sidebar-md` | 248px | Standard AppShellSidebar width and AutoGrid small card minimum width. |
| `shell-list` | `--cs-shell-list` | 320px | Standard AutoGrid medium item width and master list pane width in caustic-pro blocks. |
| `shell-list-lg` | `--cs-shell-list-lg` | 360px | Wide AutoGrid large item width and spacious list pane width in caustic-pro blocks. |
| `shell-inspector` | `--cs-shell-inspector` | 320px | Trailing inspector width in AppShellAside (width="inspector") and SplitLayout rails. |
| `shell-toc` | `--cs-shell-toc` | 200px | Sticky on-this-page outline width in AppShellAside (width="toc") and SplitLayout (ratio="main-toc"). |

### Layout & Shell Selection Directory (32 Components)

#### Core Structural Primitives (11)

| Component | Role | Default Width |
|---|---|---|
| `page-container` | Centered max-width page wrapper with density rhythm and responsive gutters. | page-lg (narrow \| md \| lg \| xl \| full) |
| `bento-grid` | Responsive multi-column grid enforcing M3 sunken bento tray or M2 standalone matte cards. | full |
| `split-layout` | Equal or asymmetric two-column layout with optional sticky column and responsive stacking. | full |
| `auto-grid` | Zero-breakpoint intrinsic grid resolving uniform columns via auto-fill/auto-fit and shell width tokens. | full |
| `resizable-split` | Interactive two-pane divider composing ResizeHandle with keyboard/pointer resizing, double-click reset, and persistence. | full |
| `scroll-rail` | Horizontal scroll track with snap alignment, ResizeObserver edge fade masks, and optional step buttons. | full |
| `cover` | Vertical optical-centering shell pinning optional top/bottom bands to viewport or dialog edges. | full |
| `aspect-frame` | Locked aspect-ratio media/chart frame with optional Polar double bezel and corner overlay slots. | inherit |
| `masonry-grid` | Pure CSS multi-column masonry flow with break-inside-avoid item protection and canonical gaps. | full |
| `overflow-cluster` | ResizeObserver single-row cluster that collapses overflowing chips/tags into an accessible +N Popover. | inherit |
| `switcher` | Container-query horizontal-to-vertical layout switcher reacting to parent box width without viewport media queries. | full |

#### Unified Application Shell (1)

| Component | Role | Default Width |
|---|---|---|
| `app-shell` | Unified application shell with optional 60px AppShellRail, collapsible sidebar + mobile Sheet, Electron connected/full-span chrome + trafficLightInset, standalone panel triggers, and trailing AppShellAside. | full |

#### Private Domain Blocks (caustic-pro, 12)

| Component | Role | Default Width |
|---|---|---|
| `master-detail-shell` | Split workspace into independent scrollable list, detail, and optional inspector panes. | full |
| `document-shell` | Knowledge base or doc workspace with page tree, cover band, reading canvas, and outline rail. | full |
| `workbench-layout` | Split prompt or editor pane beside live preview pane and collapsible bottom console drawer. | full |
| `auth-layout` | Centered matte card or split form-and-media authentication screen. | page-narrow / full |
| `wizard-layout` | Multi-step onboarding or upgrade flow with progress header, single or split body, and action footer. | page-narrow / page-lg |
| `settings-layout` | Workspace preferences screen with sticky section rail, narrow settings stack, and unsaved save bar. | page-lg / page-narrow |
| `checkout-layout` | Hosted checkout flow pairing a sticky order summary with a billing form and trust footer. | page-md |
| `comparison-layout` | Plan and model tier comparison with billing cycle controls, equal-height tier cards, matrix, and FAQ. | page-lg |
| `status-page-layout` | Centered uptime and trust page with operational health banner, service rows, and incident history. | page-narrow |
| `calendar-layout` | Scheduling workspace with toolbar, collapsible mini-calendar rail, time grid, and event detail pane. | full |
| `diff-review-layout` | Code or document review workspace with decision bar, file tree, diff stage, and comments rail. | full |
| `catalog-gallery-layout` | Marketplace gallery with search header, featured strip, sticky facet filters, and card grid. | page-xl |
