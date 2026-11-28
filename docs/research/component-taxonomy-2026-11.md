# Component taxonomy and style-axis vocabulary in established systems (fetched 2026-11-28)

Method: WebFetch of primary docs pages on 2026-11-28. "(unv.)" = page could not be read (JS-rendered, login wall) and
the line rests on a search result or prior knowledge. Used to choose Caustic's classification and axis words in PRINCIPLES.md.

## 1. Functional categories (how each system groups components)

| System | Categories (members abbreviated) | URL |
|---|---|---|
| MUI | Inputs (Autocomplete, Button, Checkbox, Radio, Select, Slider, Switch, Text Field, Toggle Button) / Data display (Avatar, Badge, Chip, Divider, List, Table, Tooltip, Typography) / Feedback (Alert, Backdrop, Dialog, Progress, Skeleton, Snackbar) / Surface (Accordion, App Bar, Card, Paper) / Navigation (Breadcrumbs, Drawer, Link, Menu, Pagination, Stepper, Tabs) / Layout (Box, Container, Grid, Stack) / Utils (Modal, Popover, Popper, Portal) / Lab | https://mui.com/material-ui/all-components/ |
| Ant Design | General (Button, Icon, Typography) / Layout (Divider, Flex, Grid, Space, Splitter) / Navigation (Breadcrumb, Dropdown, Menu, Pagination, Steps, Tabs) / Data Entry (Checkbox, DatePicker, Form, Input, Select, Slider, Switch, Upload ...) / Data Display (Avatar, Badge, Card, Collapse, Descriptions, Empty, List, Popover, Segmented, Table, Tag, Timeline, Tooltip, Tree) / Feedback (Alert, Drawer, Message, Modal, Notification, Progress, Result, Skeleton, Spin) / Other | https://ant.design/components/overview/ |
| Chakra UI v3 | Layout / Typography (Code, Kbd, Heading, Text ...) / Buttons / Date and Time / Forms (Checkbox, Field, File Upload, Input, Pin Input, Radio, Segmented Control, Switch, Slider, Tags Input) / Collections (Combobox, Listbox, Select, Tree View) / Overlays (Action Bar, Dialog, Drawer, Menu, Popover, Tooltip) / Disclosure (Accordion, Breadcrumb, Pagination, Steps, Tabs) / Feedback (Alert, Empty State, Progress, Skeleton, Spinner, Status, Toast) / Data Display (Avatar, Badge, Card, Clipboard, Data List, Stat, Table, Tag, Timeline) / Utilities | https://chakra-ui.com/docs/components/button (sidebar) |
| Mantine | Layout / Inputs / Combobox / Buttons / Navigation / Feedback (Alert, EmptyState, Loader, Notification, Progress, Skeleton) / Overlays (Dialog, Drawer, HoverCard, Menu, Modal, Popover, Tooltip) / Data display (Accordion, Avatar, Badge, Card, Kbd, Timeline) / Typography / Miscellaneous (Divider, Paper, ScrollArea) | https://mantine.dev/core/button/ (sidebar) |
| GitHub Primer | Actions (ActionList, ActionMenu, Button, ButtonGroup, IconButton, SegmentedControl) / Form controls / Navigation / Overlays / Feedback (Banner, Blankslate, InlineMessage, ProgressBar, Skeleton*, Spinner) / Avatars and labels / Data display (DataTable, KeybindingHint, Timeline, TreeView) / Layout (Card, PageHeader, PageLayout, Stack) / Typography. Sidebar separates "Components" from "UI Patterns" and "Scenario Patterns". | https://primer.style/product/components/ |
| Shopify Polaris (web components) | Actions ("trigger events, run tasks, or navigate") / Feedback and status indicators (Badge, Banner, Empty state, Progress, Spinner) / Forms / Layout and structure (Box, Divider, Grid, Page, Section, Stack, Table) / Media and visuals (Avatar, Icon, Image) / Overlays (Modal, Popover) / Typography and content | https://shopify.dev/docs/api/app-home/polaris-web-components |
| Atlassian | Forms and inputs / Images and icons / Labels (Badge, Lozenge, Tag) / Layout and structure / Loading (Progress bar, Skeleton, Spinner) / Messaging (Banner, Empty state, Flag, Inline message, Modal dialog, Section message) / Navigation / Overlays and layering / Status indicators / Text and data display / **Primitives** (Box, Pressable, Inline, Stack, Flex, Grid, Text: building blocks for layout and token access) | https://atlassian.design/components |
| Material 3 | Actions / Communication (badges, progress, snackbars) / Containment (cards, dialogs, sheets, dividers, lists) / Navigation / Selection (checkbox, chips, switch, pickers) / Text inputs. (unv.: m3.material.io is JS-rendered; from search summary and developer.android.com overview) | https://m3.material.io/components ; https://developer.android.com/design/ui/mobile/guides/components/material-overview |
| IBM Carbon | Flat alphabetical component list; classification lives in each usage page (variants, modifiers, related). | https://carbondesignsystem.com/components/button/usage/ |
| Tailwind Plus (Application UI) | Application Shells / Headings / Data Display / Lists / Forms / Feedback / Navigation / Overlays / Elements / Layout / Page examples (unv.: login wall) | https://tailwindcss.com/plus/ui-blocks |

Consensus (appears in at least five of the systems above): **actions**, **inputs / forms (data entry, selection)**,
**data display**, **feedback (status, loading, messaging)**, **navigation**, **overlays**, **layout and structure
(surfaces, containment)**. Typography and utilities are common but Caustic ships those as tokens and helpers, not components.
Where systems disagree: Dialog is Feedback (MUI, Ant), Overlay (Chakra, Mantine, Primer, Polaris) or Messaging
(Atlassian); Card is Surface (MUI), Data display (Ant, Chakra, Mantine), Layout (Primer), Containment (M3); Tooltip is
Data display (MUI, Ant) or Overlay (Chakra, Mantine, Primer). Caustic follows the majority of the newer systems:
anything that floats is an overlay, cards are layout and structure.

Domain sets are kept apart from the core in every system that has them: MUI X (data grid, date pickers, charts),
Chakra "Charts" and "Date and Time", Mantine Dates / Charts / Schedule packages, Ant Design X and Vercel AI Elements
(conversation, message, prompt input, tool) for AI chat. Caustic's conversation, property-editing and canvas components
are domain sets in the same sense.

## 2. Layers: primitive vs composite vs pattern

| Source | Layers | URL |
|---|---|---|
| Atomic design (Brad Frost) | atoms ("foundational building blocks", not divisible) / molecules (small groups working as a unit) / organisms (complex components forming a section) / templates / pages | https://atomicdesign.bradfrost.com/chapter-2/ |
| shadcn registry | `registry:ui` ("UI components and single-file primitives") / `registry:component` ("simple components") / `registry:block` ("complex components with multiple files") / `registry:page` | https://ui.shadcn.com/docs/registry/registry-item-json |
| Atlassian | "Primitives" group (Box, Stack, Pressable ...) next to components | https://atlassian.design/components |
| Primer | Components vs UI Patterns vs Scenario Patterns in the sidebar | https://primer.style/product/components/ |
| Base UI | "unstyled React component library", headless; styling left to the consumer (behaviour layer under a styled library) | https://base-ui.com/react/overview/about |
| Radix | Radix Primitives (unstyled behaviour: Dialog, Popover, Tabs ...) under Radix Themes (styled, shared props) (structure known; sidebar not fetched, unv.) | https://www.radix-ui.com/themes/docs/components/button |
| React Aria / Spectrum | React Stately (state) / React Aria (behaviour, a11y) / React Spectrum (themed) (unv.: architecture page is JS-rendered) | https://react-spectrum.adobe.com/architecture.html |
| Vercel AI Elements | Situation-bound chat components shipped as a shadcn registry on top of shadcn/ui primitives (from llm-context-research.md) | https://github.com/vercel/ai-elements |

Reading: "primitive" is used in two senses. (a) Behaviour primitives without style (Radix Primitives, Base UI, React
Aria). (b) General-purpose styled building blocks that fit any product (shadcn `registry:ui`, atoms and molecules).
"Composite / block / pattern / organism" is an arrangement of primitives designed for one situation. Dialog, Popover and
Tabs count as primitives in every source even though they contain other things: the test is whether the component is
bound to a situation, not whether it has children. Caustic uses sense (b) for its components (Radix supplies sense (a)
underneath) and calls the two layers 프리미티브 and 복합 컴포넌트.

## 3. Style-prop vocabulary

| System | Emphasis / look axis | Size | Colour / meaning axis | Radius | Other |
|---|---|---|---|---|---|
| Radix Themes Button | `variant`: classic, solid, soft, surface, outline, ghost (default solid) | `size` 1-4 (default 2) | `color` (accent scale names), `highContrast` | `radius`: none, small, medium, large, full | `loading` |
| Radix Themes Badge | `variant`: solid, soft, surface, outline (default soft) | `size` 1-3 | `color`, `highContrast` | `radius` same | |
| Chakra v3 Button | `variant`: solid, subtle, surface, outline, ghost, plain | `size`: 2xs, xs, sm, md, lg, xl, 2xl | `colorPalette`: gray, red, orange ... | (theme) | |
| Mantine Button | `variant`: default, filled, light, outline, subtle, transparent, white, gradient | `size`: xs-xl (+compact-*) | `color` (theme colour + shade) | `radius`: xs-xl | |
| shadcn Button | `variant`: default, outline, ghost, destructive, secondary, link | `size`: default, xs, sm, lg, icon* | (destructive is a variant) | (theme) | `buttonVariants` helper |
| Spectrum 2 Button | `variant`: accent, primary, secondary, negative, premium, genai; `fillStyle`: fill, outline | `size`: S, M, L, XL | (in variant) | - | `staticColor` |
| Polaris Button | `variant`: auto, primary, secondary, tertiary | - | `tone`: auto, neutral, critical | - | |
| Carbon Button | kind: primary, secondary, tertiary, ghost, danger | 7 sizes (xs ... 2XL) | (danger is a kind) | - | |
| Fluent 2 Button | `appearance`: primary, outline, subtle, transparent (default secondary) (partly unv.) | small, medium, large (unv.) | - | `shape`: rounded, circular, square (unv.) | |
| Primer Button | variants primary, secondary (default), danger, invisible (page named only primary and secondary; rest unv.) | small, medium, large (unv.) | | | |

URLs: https://www.radix-ui.com/themes/docs/components/button , https://www.radix-ui.com/themes/docs/components/badge ,
https://chakra-ui.com/docs/components/button , https://mantine.dev/core/button/ , https://ui.shadcn.com/docs/components/button ,
https://react-spectrum.adobe.com/Button.md , https://shopify.dev/docs/api/app-home/polaris-web-components/actions/button ,
https://carbondesignsystem.com/components/button/usage/ , https://fluent2.microsoft.design/components/web/react/core/button/usage ,
https://primer.style/product/components/button/guidelines/

Two schools:
1. **Visual-treatment variants + separate colour axis** (Radix Themes, Chakra, Mantine): `variant` names how the surface
   is drawn (solid, soft/subtle/light, surface, outline, ghost/plain) and a second prop picks the colour. The same
   variant words repeat across Button, Badge, Callout, TextField, so one vocabulary covers all primitives, each
   component taking a subset.
2. **Hierarchy variants** (Carbon, Polaris, Spectrum, Primer, shadcn): `variant`/kind names the importance (primary,
   secondary, tertiary, ghost) and danger is a kind or a `tone`.

Caustic belongs to school 1: `variant` = solid, subtle, soft, outline, ghost (closest to Chakra v3 solid/subtle/surface/
outline/ghost and Radix solid/soft/surface/outline/ghost; Caustic `subtle` = Radix/Chakra `surface`, tint plus edge).
The meaning axis is `tone` (Polaris uses the same word: neutral, critical; Caustic: neutral, success, warning, danger,
info), restricted to status the way Polaris and Carbon restrict colour to status and destructive actions.
Size: t-shirt names are the majority (Chakra, Mantine, Spectrum, Carbon); Radix uses numbers. Radius as a prop exists in
Radix Themes and Mantine only; elsewhere it is a theme setting.

Observations used for Caustic's rule on who carries the axes:
- In Radix Themes the shared vocabulary is carried by controls and labels (Button, Badge, TextField, Callout), while
  Dialog has no `variant` and Card has only surface, classic, ghost. Containers take a subset.
- shadcn blocks, Tailwind Plus blocks and AI Elements components expose content props and slots, not a variant matrix:
  a situation-bound composite ships one design.

## 4. How docs guide the choice of a component

| System | Device | URL |
|---|---|---|
| Carbon | Each usage page: Overview with "When to use" / "When not to use", Variants table, Formatting (anatomy, sizes, emphasis), Content, Behaviors, Modifiers, Related. Notification page compares inline, toast, actionable, callout by persistence and placement, and limits status kinds per variant. | https://carbondesignsystem.com/components/button/usage/ ; https://carbondesignsystem.com/components/notification/usage/ |
| Primer | Guidelines page per component: Anatomy, Best practices with Do / Don't example captions ("Keep Button labels succinct with no line breaks"), separate Accessibility page. | https://primer.style/product/components/button/guidelines/ |
| Polaris | Per component "Best practices" headings ("Use appropriate button tones", "Establish clear hierarchy"); each prop value has a one-line definition of when it applies. | https://shopify.dev/docs/api/app-home/polaris-web-components/actions/button |
| Fluent 2 | Usage page sections: Types, Behavior, Layout (do / don't images), Accessibility, Content. | https://fluent2.microsoft.design/components/web/react/core/button/usage |
| Material 3 | Category first (by purpose), then per-component guidelines (unv.). | https://m3.material.io/components |

Pattern: choice guidance is phrased as the user's situation ("the message needs no decision", "more than about seven
options") and names the sibling to use instead. Caustic's catalog `consider: { id, when }` is the same device in
machine-readable form; PRINCIPLES.md adds decision tables for the groups people confuse.

## 5. Decisions taken for Caustic

1. Functional classification: 액션, 입력과 선택, 데이터 표시, 피드백, 내비게이션, 오버레이, 레이아웃과 구조 (the
   consensus seven), plus three domain sets: 대화와 에이전트, 속성 편집, 캔버스. The seven line up with the catalog role
   families (action, choice + input, display + collection, feedback, navigation, overlay, layout) so the CLI can filter by them.
2. Layers: 프리미티브 (general-purpose, sense (b) above; single-piece or container) and 복합 컴포넌트 (situation-bound
   arrangement with one designed look).
3. Axes: `variant` (look), `size`, `radius`, `tone` (status meaning), `gap`, `shadow` (floating only). Primitives carry
   the shared `variant` set; composites keep one default design.
4. Not verified from a primary page: Material 3 category text, Tailwind Plus groups, Radix Themes sidebar groups,
   React Spectrum architecture, Fluent size and shape values, Primer danger / invisible variants.
