# Caustic principles

Caustic is a general-purpose UI component library built with React, Tailwind 4, and Radix. This document is for people and coding agents who build product screens with Caustic, and they should read it first. Sections 1 through 6 cover how to find the components you need, choose among them, check their design, and assemble them. The rules for anyone creating or modifying Caustic components are collected separately in section 7.

Value definitions (color, typography, spacing, radius, depth, motion) are in [FOUNDATION.md](FOUNDATION.md), and the procedure for writing component code is in [CONTRIBUTING.md](../.github/CONTRIBUTING.md).

## Where to start

| What you want to do | Where to read |
|---|---|
| Skim which components exist | order 1 and 2 in section 1, the table in section 2.3 |
| Choose the component that fits what you need | section 3 |
| Learn the props and values of the component you chose | order 3 in section 1, section 4 |
| See how a component actually looks | section 5.1 |
| Check whether the screen code you wrote is correct | sections 5.2 and 5.3 |
| Assemble components or adapt them slightly | section 6 |
| No suitable component exists | section 6.4 |
| Create or modify a Caustic component | section 7, CONTRIBUTING.md |

## 1. How to find information

Caustic's information is split across the sources below. Read them from the top, and only as far as you need. You do not need to read the library source in full.

| Order | Source | What it tells you | How to open it |
|---|---|---|---|
| 1 | Index `llms.txt` | A list with one line per component, grouped by role. It is small enough to paste into a prompt as is. | `@caustic-ui/catalog/llms.txt` |
| 2 | Find | Describe a need in words, and it returns matching components ranked by fit, along with sibling components to look at together. | `npx @caustic-ui/cli find "<need>"`, `npx @caustic-ui/cli list --tree`, `npx @caustic-ui/cli roles [role]` |
| 3 | Component details | `brief` shows usage and parts, `api` shows props, style axis values, events, and whether a label is required, and `full` shows keyboard behavior, example code, and guidance. | `npx @caustic-ui/cli show <id…> --depth brief\|api\|full` |
| 4 | Screen layout recipes | A layout scheme for each kind of screen. It divides the screen into regions and lists the components commonly placed in each region. | `npx @caustic-ui/cli recipes [id]` |
| 5 | Documentation page | Shows each component as it renders. The page layout is described in section 5.1. | `#/c/<id>` on the documentation site |
| 6 | Tokens & Design Grammar v2 | Lists utility names grouped by set (`tokens`) and the seven-domain generative grammar (`BL / SL / SZ / TL / GL / CG / PL`). FOUNDATION.md defines their values and meanings. | `npx @caustic-ui/cli tokens [group]`, `packages/catalog/dist/grammar.json` (`grammar.md`) |
| 7 | Check | Checks whether your code follows the token and component contracts. | `npx @caustic-ui/cli check <file…>` |
| 8 | Source | The source of truth for component contracts: the component's types, cva axes, `data-slot` names and fixture, from which the catalog is generated. | `packages/react/src/components/<id>/` |

- **To get the whole workflow at once, use the skill.** `npx @caustic-ui/cli init` installs the `caustic` skill in your project. The skill guides you through six steps: dividing the screen, finding, viewing details, creating, checking, and reviewing.
- **Run `caustic` once when you start a session.** It prints the catalog version, the number of components, and the next command to use. Exit code 2 means the catalog could not be read. In that case, do not guess the API. Report it as an environment problem.
- **Every command accepts `--json`.** Use it when a program reads the output. The full data is in `@caustic-ui/catalog/catalog.json`.
- **The code is the source of truth.** The catalog and CLI output are generated from the component source and its catalog entry. The tables in this document are a guide. The exact props and values of a single component are defined by `npx @caustic-ui/cli show` and the source. If they differ from this document, follow them.
- **`npx @caustic-ui/cli show` cannot find a component with no catalog entry.** In that case, read its source folder and its documentation page.
- **Do not guess.** Confirm prop names, values, and token names in the sources above before you use them. If a name sounds plausible but is not in the source, it does not exist.
- Install the package from npm. Components are also distributed through Caustic's own registry with `npx @caustic-ui/cli add`, `npx @caustic-ui/cli diff`, and `npx @caustic-ui/cli update`. Styles come from the consumer's Tailwind 4 setup, which reads the package's `dist` output. The root README carries the installation guide.

## 2. Component classification

Components are divided by two criteria. A functional category asks "what job does it do?" A tier asks "is it a part for use anywhere, or one designed for a single situation?" Use the functional category to find candidates, and use the tier to know how much you can change the component.

### 2.1 Functional categories

The categories follow the seven branches that general-purpose UI libraries have in common. Components used only in certain kinds of products are kept apart in three domain groups.

| Category | What it does | Role family (`npx @caustic-ui/cli list --role`) |
|---|---|---|
| Action | Pressing it runs a command. | `action` |
| Input and selection | A person enters or picks a value. | `input`, `choice` |
| Data display | Shows read-only information. Labels, lists, tables, and records belong here. | `display`, `collection` |
| Feedback | Reports what happened or the current state. Notifications, progress, loading, and empty states belong here. | `feedback` |
| Navigation | Lets users move between screens, sections, and steps. | `navigation` |
| Overlay | Opens and closes on top of other content. | `overlay` |
| Layout and structure | Holds content, divides it, and adds headings. | `layout` |
| Domain: conversation and agents | Shows the conversation with an agent, and what the agent is doing and requesting. | `agent` |
| Domain: design editing | Property editors and design token displays for design tools. | `property`, `display.token`, `display.change` |
| Domain: canvas | Indicators drawn on the design canvas, and layer lists. | `canvas` |

- Each component belongs to one category. When it also fits other tasks, the catalog's `alsoFits` field says so.
- Any component that floats counts as an overlay, whatever its content. The exception is `toast`. It floats, but notifying is its purpose, so it goes under feedback.
- `npx @caustic-ui/cli list --category` accepts the categories that catalog entries keep for record-keeping (`primitive`, `form`, `data`, `card`, `overlay`, `list`, `structure`, `navigation`, `inspector`, `canvas`, `agent`). They do not map one-to-one onto this table, so when narrowing by task, use `--role`.

### 2.2 Tiers

| Tier | Meaning | How to adapt it |
|---|---|---|
| Primitive | A general-purpose part that you can place on any product or screen. It is either a single control or label, or a frame that implements one interaction pattern (dialog, menu, tabs, list, table). The code that uses it decides what goes inside. | Choose its look with the shared style axes (`variant`, `size`, `radius`) (section 4). |
| Composite | A component whose layout, type scale, and spacing are fixed for one situation. It usually assembles several primitives. Cards, the conversation composer, the date picker, and the property editor belong here. | Use its default design as is. Fill it with content through content props and slots. |

Primitives are further divided by shape into two types.

- **Single-block type** components are drawn as a single block. Buttons, inputs, badges, chips, and switches are examples.
- **Container type** components hold items or content. Dialogs, menus, tabs, lists, tables, and radio groups are examples.

One question tells the two tiers apart: "Can you picture, from the name alone, the screen this component goes on?" If you can (a conversation composer, fill editing, date picking), it is a composite. If it can go anywhere and the code using it decides the content, it is a primitive.

### 2.3 All components

Every component lives in `packages/react/src/components`. A component's id is its folder name. Use it as is in `npx @caustic-ui/cli show <id>` and in the documentation address `#/c/<id>`.

| Category | Primitive | Composite |
|---|---|---|
| Action | `button`, `icon-button`, `button-group`, `list-row-button` | |
| Input and selection | `input`, `textarea`, `number-field`, `number-stepper`, `otp-input`, `tag-input`, `select`, `combobox`, `picker-trigger`, `checkbox`, `radio-group`, `switch`, `slider`, `segmented-control`, `toggle-group`, `chip`, `choice-group`, `choice-tiles`, `field` | `calendar`, `date-picker`, `file-upload` |
| Data display | `avatar`, `badge`, `kbd`, `caption`, `list`, `list-description`, `table`, `timeline` | `copy-line`, `code-diff` |
| Feedback | `alert`, `toast`, `progress`, `loading-indicator`, `skeleton`, `shimmer-text`, `empty-state` | |
| Navigation | `tabs`, `breadcrumb`, `pagination`, `stepper`, `nav-list` | |
| Overlay | `dialog`, `sheet`, `popover`, `tooltip`, `menu`, `floating-bar` | `command-palette` |
| Layout and structure | `accordion`, `side-panel`, `section-header`, `separator`, `scroll-area`, `resize-handle`, `page-container`, `split-layout`, `bento-grid`, `auto-grid`, `resizable-split`, `scroll-rail`, `cover`, `aspect-frame`, `masonry-grid`, `overflow-cluster`, `switcher` | `card`, `well-card`, `app-tile`, `settings-list`, `app-shell` (domain templates & shells live in private `@caustic-ui/blocks`) |
| Conversation and agents | | `composer`, `message`, `thinking`, `tool-call`, `agent-request`, `activity-tree`, `system-row`, `context-analytics` |
| Design editing: properties | | `position-size`, `auto-layout`, `alignment-pad`, `constraints-control`, `grid-tracks`, `corner-radius`, `angle-dial`, `color-picker`, `color-well`, `paint-well`, `channel-slider`, `gradient-editor`, `stroke-editor`, `text-properties`, `font-options`, `easing-curve`, `property-stack`, `stack-row`, `inspector-bindings`, `theme-gallery` |
| Design editing: tokens and checks | | `color-tile`, `alias-chain`, `token-diff`, `change-detail`, `policy-findings`, `reading-order` |
| Canvas | | `canvas-selection`, `canvas-guide`, `canvas-ruler`, `canvas-comment`, `frame-label`, `layer-tree` |

There are 63 primitives and 74 composites (including the 32-component Layout & Shell system in section 6.2). Icons and the status dot (`DotOrb`) are not components. Import icons from `@caustic-ui/react/icons` and the status dot and progress orb from `@caustic-ui/react/orbs`.

## 3. Choosing a component

### 3.1 Selection order

1. **Describe the need as a task, not as a widget name.** A task such as "choose one of three views" finds better matches than "pill-shaped button." Pass the task to `npx @caustic-ui/cli find "<task>"` as written.
2. **Match the task first, then the placement.** Components that do the same task can still belong in different places. In a form, `select` fits. In a toolbar, `segmented-control` fits.
3. **Read every `when` in `consider`.** If a line describes your situation, switch to that component. If none does, use the one you picked first. `consider` is not a prohibition. It is a note asking you to compare the options.
4. **Consider tailored components before general ones.** If a composite was built for your situation, do not assemble primitives by hand. For check results, use `policy-findings` rather than building rows with `list`.
5. **If nothing fits, do not force one in.** Follow section 6.4.

### 3.2 From situation to component

Narrow it down in three steps. First, choose the broad branch of work you need (the intent). Next, find the closest situation in that branch's table. Then pick one component from that row's candidate set, using its deciding signal. A candidate set is a scope to examine, not an answer. Put the components in the set side by side with `npx @caustic-ui/cli show <id…>`, read their `when` entries in `consider`, and then decide.

You can also get the same candidate sets from the CLI. `npx @caustic-ui/cli find "<task>"` takes a task described in words and returns candidates ranked by fit. `npx @caustic-ui/cli roles <role>` shows both the components that hold that role and the components that also fit it. If the table below and the CLI differ, follow the CLI.

#### Step 1: intent

| Intent | Where to look | Role (`npx @caustic-ui/cli roles <role>`) | Decision table |
|---|---|---|---|
| Let the user run a command | A | `action.primary`, `action.secondary`, `action.icon`, `action.group` | section 3.3, Command |
| Let the user choose among several options | B | `choice.single`, `choice.multi`, `choice.toggle`, `input.pick` | section 3.3, Choice |
| Let the user enter a value | C | `input.text`, `input.number`, `input.date`, `input.color`, `input.file`, `layout.form` | section 3.3, Text input; section 3.3, Number |
| Show information | D | `display.status`, `display.identity`, `display.metric`, `display.data`, `display.code`, `display.change`, `collection.list`, `collection.tree` | section 3.3, Lists and tables |
| Report status or make the user wait | E | `feedback.inline`, `feedback.transient`, `feedback.progress`, `feedback.empty`, `feedback.findings` | section 3.3, Alerts and waiting |
| Let the user move to another place | F | `navigation.global`, `navigation.local`, `navigation.steps` | section 3.3, Navigation |
| Float above the content | G | `overlay.modal`, `overlay.anchored`, `overlay.hint` | section 3.3, Overlays |
| Contain and divide content | H | `layout.container`, `layout.structure` | section 3.3, Grouping |
| Work with an agent | I | `agent.conversation`, `agent.plan`, `agent.request` | |
| Edit a design | J | `property.editor`, `property.panel`, `display.token`, `canvas.annotation`, `canvas.control` | |

If one screen element falls under two intents, first check what the user does with it. If pressing it runs something, it is a command. If it leaves a value behind, it is a choice or an input. If it changes the visible content, it is navigation.

#### Step 2: situations and candidate sets

**A. Let the user run a command**

| Situation | Candidate set | Deciding signal |
|---|---|---|
| One primary action for the area (save, run, create) | `button`, `icon-button` | Does the meaning depend on a text label? Keep only one primary action per area, styled `solid`. |
| Secondary action beside the primary action (cancel, back, more) | `button`, `icon-button`, `menu` | How many secondary actions are there? Keep up to two side by side. Collapse them if there are more. |
| Quiet command in a toolbar or row | `icon-button`, `button`, `button-group`, `toggle-group` | Is the meaning clear from the icon alone? Does the pressed state remain after the press? |
| Group several related commands into one unit | `button-group`, `toggle-group`, `floating-bar`, `menu` | Does the state persist? Does it float above the content? Must all of them always be visible? |
| Command list attached to one object | `menu`, `popover`, `button-group` | Is it a list, or a panel the user operates? Are only one or two commands used often? |
| Find and run a command from anywhere | `command-palette`, `menu`, `combobox` | Is it a command for the whole app, or for one object? Does the selected item remain as a value? |
| Press a whole row or card to open or move | `list-row-button`, `list`, `app-tile`, `nav-list` | Is it a single row or a group? Is it card-shaped? Is it a list of destinations? |
| Let the user copy a value | `copy-line`, `list-description`, `icon-button` | Is the value itself the content, or one value in a list of facts? |
| Confirm an action that is hard to undo | `dialog`, `popover`, `toast`, `button` | Must the user stop and answer first? Can you offer undo after the action runs? |
| Press a quick option or suggestion to run it | `chip`, `button`, `choice-group` | Does pressing run it, or does it stay on as an active state? Do the options have descriptions? |

**B. Let the user choose among several options**

| Situation | Candidate set | Deciding signal |
|---|---|---|
| Pick one, with few options | `segmented-control`, `radio-group`, `choice-group`, `choice-tiles`, `toggle-group`, `select` | Must the options always be visible? Do they have descriptions? How much room is there? |
| Pick one, with many options | `select`, `combobox`, `list`, `menu`, `command-palette` | Are there more than about seven? Must the user type to filter them? Is the selected item a value or a command? |
| Pick several options | `checkbox`, `choice-group`, `choice-tiles`, `toggle-group`, `chip`, `tag-input`, `list` | Are the options fixed, or typed in freely? Are they text or icons? Does each row hold a lot of content? |
| Turn one thing on or off | `switch`, `checkbox`, `icon-button`, `chip`, `toggle-group` | Does it take effect immediately, or when saved? Is it in a form, or in a toolbar? |
| Switch a view or mode | `segmented-control`, `tabs`, `toggle-group`, `select` | Does only the view of the same content change, or does the whole panel below change? |
| Filter a list | `chip`, `segmented-control`, `select`, `combobox`, `checkbox`, `input` | How many criteria are there? Can several be on at once? Does the user search by typing? |
| Each option comes with a description, value, or picture | `choice-group`, `choice-tiles`, `radio-group`, `list`, `theme-gallery` | Is it a one-line description, same-size tiles, or a preview picture? |
| Select rows and process them together | `table`, `list`, `checkbox`, `floating-bar` | Does the user need to compare columns? Where should the commands for the selection appear? |
| Open a picker in a narrow space | `select`, `combobox`, `picker-trigger`, `menu`, `date-picker` | Does it have a built-in list, or does it open a panel you built yourself? |
| Choose alignment or formatting with icons | `toggle-group`, `segmented-control`, `icon-button`, `alignment-pad` | Does only one stay on, or can several be on? Does the user pick a grid position? |
| Choose one of a few steps in a range | `slider`, `segmented-control`, `radio-group` | Must every step name be readable, or is judging by position enough? |
| Answer a question the agent asked | `choice-group`, `agent-request`, `radio-group`, `chip` | Does choosing move things forward right away? Are approve and reject both present? |

**C. Let the user enter a value**

| Situation | Candidate set | Deciding signal |
|---|---|---|
| Short single-line text | `input`, `combobox`, `number-field`, `tag-input` | Is it free text? Must it match a list of suggestions? Is it a number? Are there several values? |
| Long text | `textarea`, `composer`, `input` | Is it one field in a form, or a message to the agent? Does it fit on one line? |
| Several short values | `tag-input`, `combobox`, `chip`, `textarea` | Does the user type them freely or pick from a fixed list? Are they display-only? |
| An exact number | `number-field`, `number-stepper`, `input`, `slider` | Does it have a unit? Is it changed by dragging or arrow keys? Is it changed one step at a time with buttons? Is it number-shaped text, such as a phone number? |
| A number judged against a range | `slider`, `number-field`, `number-stepper`, `angle-dial` | Does feel matter more than the exact value? Is it an angle? |
| A code with a fixed number of digits | `otp-input`, `input` | Must the field be split into one box per digit? |
| A date or date range | `date-picker`, `calendar`, `input` | Does it open from a form field, or is the calendar shown in place? |
| A color | `color-picker`, `color-well`, `paint-well`, `channel-slider`, `gradient-editor`, `input` | Is it a panel for choosing a color, or a swatch showing the current color? Is each channel adjusted separately? Is it a gradient? |
| A file | `file-upload`, `composer`, `button` | Must upload progress be shown for each row? Is it an attachment to the conversation? |
| A search query | `input`, `combobox`, `command-palette` | Do results appear in a list below? Does the user pick a value or run a command? |
| Attach a label, help text, or error to a field | `field`, `caption`, `alert`, `section-header` | Does it concern one field, or the whole form? |
| Pair labels with controls on a settings screen | `settings-list`, `list`, `field`, `section-header` | Is it a settings list that continues across rows, or a form filled from top to bottom? |
| A message to send to the agent | `composer`, `textarea`, `chip` | Are send, attach, and mode choice all present? Does pressing a suggestion fill it in? |

**D. Show information**

| Situation | Candidate set | Deciding signal |
|---|---|---|
| Short status, category, or count | `badge`, `chip`, `kbd`, `avatar` | Is it read-only, or can it be pressed or removed? Is it a key? Is it a person? |
| Identity: who someone is | `avatar`, `badge`, `list-description`, `message` | Is a picture enough, or must the name and role be written out? |
| Several facts about one object | `list-description`, `table`, `card`, `well-card`, `settings-list` | Are they name-value pairs? Is one number the focus? Can the values be changed? |
| Compare several objects | `table`, `list`, `card`, `app-tile` | Are there several columns? Must the items be sorted or selected? Is one card one object? |
| A run of items with the same shape | `list`, `table`, `nav-list`, `timeline`, `settings-list` | Are the items content, destinations, a time sequence, or settings? |
| Nested tiers | `activity-tree`, `layer-tree`, `nav-list`, `accordion` | Tiers of what: execution steps, design layers, destinations, or collapsible sections? |
| Emphasize one number | `well-card`, `card`, `progress`, `badge`, `context-analytics` | Is it a measure against a limit? Does it come with a trend or context? Is it a small number within a line of text? |
| A record in time order | `timeline`, `activity-tree`, `list`, `change-detail`, `stepper` | Has it already happened, or are these steps still ahead? Is it an execution in progress now? |
| Code or a command | `code-diff`, `copy-line`, `tool-call`, `kbd` | Must changed lines be reviewed? Is it one line to copy? Is it the result of a tool that ran? |
| Before and after a change | `code-diff`, `token-diff`, `change-detail`, `timeline` | Is it code, token values, a list of property changes, or a revision history? |
| Keyboard shortcut | `kbd`, `tooltip`, `menu` | Is it written in the text, shown when the pointer is over the control, or attached to a menu item? |
| Descriptive text | `caption`, `section-header`, `field`, `tooltip`, `alert` | Is it always visible, or only on hover? Is it attached to a field? Must it draw attention? |
| Show long content in parts | `pagination`, `scroll-area`, `table`, `accordion`, `tabs` | Is it split into pages, scrolled continuously, or collapsed into sections? |
| Check results | `policy-findings`, `reading-order`, `alert`, `list`, `badge` | Are severity and the fix action attached to each row? Is there only one result? |

**E. Report status or make the user wait**

| Situation | Candidate set | Deciding signal |
|---|---|---|
| A notice that must stay in the current context | `alert`, `field`, `badge`, `policy-findings` | Does it concern the whole area, or one field or item? Are there several? |
| Report the result of an action just taken | `toast`, `alert`, `badge`, `system-row` | Can it disappear on its own? Must it remain as a line in the conversation history? |
| Notify and get a decision | `dialog`, `agent-request`, `alert`, `popover` | Must the flow stop? Is the agent the one asking? Is one action button enough? |
| Nothing to show yet | `empty-state`, `skeleton`, `alert`, `caption` | Is it truly empty, still loading, or failed? Can you give a next step? |
| Make the user wait, with progress known | `progress`, `stepper`, `file-upload`, `activity-tree` | Is it a quantity or named steps? Does each item have its own progress? |
| Make the user wait, with unknown duration | `loading-indicator`, `skeleton`, `shimmer-text`, `thinking` | Do you know the layout of the incoming content? Is it a single line of text that quietly signals the wait? Is it the agent thinking? |
| Show progress inside a control | `loading-indicator`, `button`, `shimmer-text` | Does the control itself signal that it is busy? Is the indicator decorative? |
| Status of one item | `badge`, `chip`, `progress`, `tool-call`, `list` | Is it a short label or a degree of progress? Does the component have a status prop for the row? |
| A measure against a limit | `progress`, `context-analytics`, `well-card`, `badge` | Does it show as a bar or a ring? Is a breakdown needed? |
| Result of validating input | `field`, `alert`, `toast`, `input` | Does it appear beside the field, or are errors collected above the form? Does the user learn of it only after submitting? |
| The agent is working | `thinking`, `tool-call`, `shimmer-text`, `activity-tree`, `loading-indicator` | Is it thinking, running a tool, or a multi-step plan? |

**F. Let the user move to another place**

| Situation | Candidate set | Deciding signal |
|---|---|---|
| Between major areas of the app | `nav-list`, `side-panel`, `tabs`, `command-palette` | How many destinations are there? Is it always visible in a side column? Can the user skip with a shortcut? |
| Between sibling views within one area | `tabs`, `segmented-control`, `nav-list`, `accordion` | Does the whole panel change, or only the view? Are several sections kept open together? |
| Moving up and down the tiers | `breadcrumb`, `list-row-button`, `nav-list` | Does it climb back several levels, or go back only one? Is it a row that leads down into the tier? |
| Page through long results | `pagination`, `scroll-area`, `table` | Do page numbers have meaning? Is reading continuously better? |
| Steps in a fixed order | `stepper`, `tabs`, `timeline`, `progress` | Does the user move only in order, or move freely? Is it a record of past work? |
| A card or row that leads to another screen | `app-tile`, `list-row-button`, `list`, `card` | Is the whole item one target to press? Does it contain other controls? |
| Between sections of a long page | `accordion`, `tabs`, `section-header`, `nav-list` | Does the user see one section at a time, or keep the titles visible and read on? |

**G. Float above the content**

| Situation | Candidate set | Deciding signal |
|---|---|---|
| A control's name or a short hint | `tooltip`, `popover`, `kbd`, `caption` | Is it read-only? Must it appear on touch devices too? Can it always be visible? |
| A small control panel beside a trigger | `popover`, `menu`, `date-picker`, `color-picker`, `picker-trigger` | Does it contain a list or controls? Is there already a picker for that purpose? |
| A list of commands or options | `menu`, `select`, `combobox`, `command-palette` | Are they commands or values? Is search needed? Is it attached to a trigger, or global? |
| Stop the flow and get a decision or input | `dialog`, `sheet`, `agent-request`, `popover` | Must it cover the screen behind? Can it stay within the flow? |
| A side task done alongside the main work | `sheet`, `side-panel`, `dialog`, `popover` | Is it opened briefly and then closed, or does it stay attached? Is it done while the screen behind stays visible? |
| A tool floating above the work surface | `floating-bar`, `button-group`, `number-stepper`, `toggle-group` | Is it a floating frame, or a control placed inside one? |
| A notification that appears and then disappears | `toast`, `alert`, `tooltip` | Is it the result of an action the user took? Must it remain? |

**H. Contain and divide content**

| Situation | Candidate set | Deciding signal |
|---|---|---|
| Give a screen or section a title | `section-header`, `caption`, `breadcrumb` | Is it at the top of the screen, or above a section? Are back navigation and the primary action present together? |
| Group related content into one block | `card`, `well-card`, `list`, `accordion`, `section-header` | Does it need a surface to be read as one unit? Is one number the focus? Are the rows the same shape? Must it collapse? |
| Arrange cards in a grid | `card`, `app-tile`, `choice-tiles`, `well-card`, `theme-gallery` | Does pressing navigate, select, or only display? |
| Collapse and expand | `accordion`, `tabs`, `side-panel`, `sheet` | Is it a section within the page, or an area beside the screen? Are several expanded together? |
| An area beside the screen | `side-panel`, `sheet`, `resize-handle`, `nav-list` | Is it attached, or does it open as a floating overlay? Is its width changed by dragging? |
| Divide an area | `separator`, `section-header`, `resize-handle` | Is it divided by spacing alone, or does it need a line? Must the boundary be dragged? |
| Contain overflowing content | `scroll-area`, `pagination`, `accordion`, `tabs` | Is it read continuously, split into pages, or hidden in parts? |
| Lay out a form | `field`, `settings-list`, `section-header`, `separator` | Does the label sit above the field or to the left of the row? Does each group need a title? |

**I. Work with an agent**

| Situation | Candidate set | Deciding signal |
|---|---|---|
| Exchange messages | `composer`, `message`, `system-row`, `avatar` | Is it where a person types, a single turn of speech, or a record of what the system did? |
| Show what the agent is doing now | `thinking`, `tool-call`, `activity-tree`, `shimmer-text`, `loading-indicator` | Is it thinking, a single tool execution, or several executions under a plan? |
| The agent asks for approval or a decision | `agent-request`, `choice-group`, `dialog`, `alert`, `code-diff`, `token-diff` | Does it ask within the conversation flow? Is a change to review attached? Does the user choose among options? |
| The agent's plan and past record | `activity-tree`, `timeline`, `stepper`, `change-detail` | Is it an execution in progress, a finished history, or future steps? |
| Review a result the agent produced | `code-diff`, `token-diff`, `change-detail`, `card`, `message` | Is the result code, tokens, property changes, or text? |
| Receive suggestions for the next step | `chip`, `choice-group`, `button`, `policy-findings` | Does pressing fill the input box or run the action right away? Is the suggestion from a check? |
| Show session usage | `context-analytics`, `progress`, `badge` | Must the breakdown be shown, or is a one-line measure enough? |
| Show a list of sessions | `nav-list`, `list`, `side-panel` | Does the user move between sessions? Is a status indicator attached to each row? |

For anything the agent says, plans, asks about, or executes, check the components in this branch first. Do not color a general-purpose component to represent the agent.

**J. Edit a design**

| Situation | Candidate set | Deciding signal |
|---|---|---|
| Position, size, and layout properties | `position-size`, `auto-layout`, `alignment-pad`, `constraints-control`, `grid-tracks`, `number-field` | Is it a whole group of properties, or a single value? |
| Corners and strokes | `corner-radius`, `stroke-editor`, `number-field`, `slider` | Are the four corners or four sides handled separately? Is it a single value? |
| Color and fill | `color-picker`, `color-well`, `paint-well`, `channel-slider`, `gradient-editor`, `property-stack`, `stack-row` | Is it a panel for choosing, a single row of fill, or several layers of fill? |
| Text properties | `text-properties`, `font-options`, `select`, `number-field` | Is it the whole text section, only the font axis, or a single value? |
| Motion and direction | `easing-curve`, `angle-dial`, `number-field`, `slider` | Is the curve edited visually? Is it an angle? |
| Stack property groups in a panel | `property-stack`, `stack-row`, `accordion`, `section-header`, `side-panel`, `inspector-bindings` | Is it a stacked list of layers, or a collapsible section? Does it show values bound to tokens? |
| Show design tokens | `color-tile`, `alias-chain`, `token-diff`, `inspector-bindings`, `badge` | Is it a value and its contrast, a chain of references, a before-and-after change, or bound properties? |
| Choose a theme | `theme-gallery`, `choice-tiles`, `select` | Is a preview picture needed? Can the user choose by name alone? |
| Checks and accessibility | `policy-findings`, `reading-order`, `color-tile`, `alert` | Are there several results? Does it change the reading order? Is it a single contrast value? |
| Markings on the canvas | `canvas-selection`, `canvas-guide`, `canvas-ruler`, `frame-label`, `canvas-comment` | Is it a selection, a guide line, a ruler, a label, or a comment from a person or agent? |
| Manipulation tools on the canvas | `floating-bar`, `number-stepper`, `icon-button`, `toggle-group` | Is it a floating frame? Is it a zoom ratio? Does it select one tool? |
| Layer structure | `layer-tree`, `list`, `nav-list` | Is it a tier of canvas objects? Are hiding, locking, or reordering needed? |

#### Step 3: pick one

- If two or more candidates remain, check the decision table in section 3.3. For a branch without a decision table, expand the candidates with `npx @caustic-ui/cli show <id…> --depth full` and read `consider` and `guidance`.
- If the candidate set includes a general primitive and a composite built for that situation, check the composite first (section 3.1, item 4).
- After you decide, check where the component goes. Run `npx @caustic-ui/cli list --placement <placement>` to confirm that it is a component commonly placed there.

#### Applying this to situations not in the tables

Your situation does not have to match a row exactly. Find the closest row, then apply the questions below to your situation. That lets you separate candidates in other situations within the same branch. Most deciding signals are variations of these questions.

| Question | Outcome depending on the answer |
|---|---|
| What remains after pressing it? | If nothing remains, it is a command. If a value remains, it is a choice or an input. If the visible content changes, it is navigation. |
| How many are there? | If there are few, show them all. If there are many, collapse them or let the user search. For choices, the boundaries are about five and about seven. |
| Must it always be visible? | If it must always be visible, use a component placed in that spot. If it is needed only sometimes, use an overlay or a collapsing component. |
| When does it take effect? | If it takes effect immediately, use a switch or toggle family. If it takes effect on save, use a form control. |
| How long does it remain? | If it stays until the situation changes, use an in-place notification. If it disappears on its own, use a transient notification. |
| Must the flow stop? | If it must stop, use an overlay that covers the screen. If not, keep it within the flow or beside it. |
| What shape is the content? | The display component depends on whether the content is a single row, a name-value pair, several columns, a tier, or a time sequence. |
| Where is it placed? | The same action calls for different components depending on whether it sits in a form, a toolbar, a row, a side panel, or a work surface. |
| Is the amount known? | If known, use a progress indicator. If unknown, use a spinner or a placeholder. |
| What is the scope? | The place to attach notifications and labels depends on whether the scope is one field, one item, an area, or the whole screen. |
| Who made the content? | If the agent made it or is asking about it, check the agent branch first. |
| Does a component for that situation already exist? | If one exists, do not assemble primitives. Run `npx @caustic-ui/cli find` once more to search. |

If no candidate remains after you answer these questions, go to section 6.4.

### 3.3 Easily confused groups

This table is for splitting the last remaining candidates after you narrow them down to a candidate set in section 3.2. Each row is the component to look at first in that situation. The `consider` entry in the catalog records the same judgment for each component.

**Commands.**

| Situation | Component |
|---|---|
| The meaning is clear only with a text label | `button` |
| An icon alone conveys the meaning, and space is tight | `icon-button` |
| Several related commands must always show in one row, and no pressed state remains | `button-group` |
| It stays on after a press | This is a selection, not a command. `toggle-group` |
| There are many commands, or they are used only occasionally, so they are collapsed | `menu` |
| The whole row is the thing to press | `list-row-button` |
| A toolbar that floats above the work surface | `floating-bar` |
| Search and run commands across the whole app | `command-palette` |

**Overlays.** Ask the questions from the top down, and use the first row whose answer is yes.

| Question | If yes |
|---|---|
| Is it a short, read-only name or shortcut? | `tooltip` |
| Is it a list of commands or choices? | `menu` |
| Is it a small, interactive panel opened by a press? | `popover` |
| Must the user stop what they are doing to make a decision or enter a short value? | `dialog` |
| Does it open from a screen edge, and must the content behind it stay visible? | `sheet` |
| Must it stay attached to the side? | Not an overlay. `side-panel` |
| Is it summoned from anywhere by a shortcut to search commands? | `command-palette` |
| Is it a toolbar floating over a canvas? | `floating-bar` |

Do not use `dialog` for a notice that needs no decision. `alert` or `toast` handles such a notice.

**Selection.**

| Situation | Component |
|---|---|
| It toggles on and off and takes effect immediately | `switch` |
| It toggles on and off and takes effect on save, or the user picks several items | `checkbox` |
| The user picks one option, and all options must always be visible | `radio-group` |
| Each option needs a description or value, or needs a larger target | `choice-group` |
| Show a few short options as tiles of the same size | `choice-tiles` |
| Choose among two to five short views or modes, in place | `segmented-control` |
| Several icon toggles sit in one row | `toggle-group` |
| Filters or quick choices are shown as small pieces | `chip` |
| The user picks from up to about seven values in a closed field | `select` |
| There are many options, so the user types to filter them | `combobox` |
| The user types several free-form values | `tag-input` |
| Picking one changes all the content below | This is navigation, not selection. `tabs` |

**Text input.**

| Situation | Component |
|---|---|
| A single line of free text | `input` |
| Free text that may run to multiple lines | `textarea` |
| Match a short text entry against suggestions from a list | `combobox` |
| Enter several short values | `tag-input` |
| A code split into one box per digit | `otp-input` |
| A message to the agent, with send, attach, and mode controls | `composer` |

Wrap the label, help text, and error in `field` for any of these inputs.

**Numbers.**

| Situation | Component |
|---|---|
| Type an exact value or change it by dragging | `number-field` |
| Change a small quantity with minus and plus buttons | `number-stepper` |
| Choose a value within a range by its position | `slider` |
| Set a direction or rotation by turning | `angle-dial` |

**Notices and waiting.**

| Situation | Component |
|---|---|
| A notice about the current context that must stay until the situation changes | `alert` |
| A brief report of the result of the action just taken, which disappears on its own | `toast` |
| The area has no content yet, and it must tell the user what to do next | `empty-state` |
| The progress is known | `progress` |
| The duration is unknown | `loading-indicator` |
| Content is on its way, and the layout is already known | `skeleton` |
| Quietly show that work is in progress with one line of text | `shimmer-text` |
| Attach a short status to a single item | `badge` |

Use only one loading signal per area. Do not make up a number when the amount is unknown.

**Navigation.**

| Situation | Component |
|---|---|
| Move between several sibling panels under one heading | `tabs` |
| List several destinations in a side column | `nav-list` |
| Move up the tiers | `breadcrumb` |
| Page through long results | `pagination` |
| Show steps in a fixed order | `stepper`. For a record of events that already happened, use `timeline`. |

**Lists and tables.**

| Situation | Component |
|---|---|
| Show the facts about one item as name and value pairs | `list-description` |
| Compare or sort several items by column | `table` |
| Rows of the same shape follow one another, and no columns are needed | `list` |
| Each row is a destination | This is navigation, not display. `nav-list` |
| Time order carries meaning | `timeline` |
| The data has tiers | For execution steps, `activity-tree`. For design layers, `layer-tree`. |
| Each row pairs a label with a control | `settings-list` |
| Attach a short status or count to one item | `badge`. If it can be pressed or removed, use `chip`. |

**Grouping.**

| Situation | Component |
|---|---|
| Only a heading is needed, and no surface | `section-header` with plain content. If the content reads clearly without a surface, do not wrap it. |
| Group related content into one surface with a header, body, and footer | `card` |
| Highlight a single number or a short list on a recessed panel | `well-card` |
| The whole card is one link or one action | `app-tile` |
| Rows of the same shape follow one another | Not a group but a list. See the list and table rows above. |
| The cards are choices | Not a group but a selection. Use `choice-group` or `choice-tiles`. |
| Collapse long content into titled sections | `accordion` |
| It is the frame of an area attached to the side of the screen | `side-panel` |

Do not put a card inside a card. If the whole screen is built only from `card` and `button`, check again whether `table`, `list`, `section-header`, or `side-panel` fits any area better.

## 4. Style axes

Style axes are props that choose a component's appearance. The same name has the same meaning in every component. The numeric values that each value points to are in the "Style props specification" section of FOUNDATION.md.

### 4.1 What each axis means

| Axis | Meaning | Shared values |
|---|---|---|
| `variant` | How the surface is drawn, that is, the strength of emphasis. It sets only the look and does not change the structure. | `solid`, `subtle`, `soft`, `outline`, `ghost` |
| `size` | A size step in which height, padding, text, and icons change together. | `xs`, `sm`, `md`, `lg`, `xl` |
| `radius` | The corner radius. Use the radius token name exactly as written. | `none`, `xs`, `sm`, `md`, `lg`, `xl`, `full` |
| `tone` | A color that carries a status meaning. Do not use it for decoration. | `neutral`, `success`, `warning`, `danger`, `info` |
| `gap` | The spacing between listed items. | `auto`, `none`, `xs`, `sm`, `md`, `lg`, `xl` |
| `shadow` | How high the surface floats. | `none`, `sm`, `md`, `lg` |

The five `variant` values are listed in order of emphasis, strongest first.

| Value | How it is drawn | Common use |
|---|---|---|
| `solid` | Fills the surface in a strong color. | The one primary action on a screen, or an on state |
| `subtle` | Adds a 1px border to a faint surface. | A secondary element that needs both a surface and an edge |
| `soft` | Fills a faint surface only. | A quiet fill, a recessed cell |
| `outline` | Draws only a border, with no surface. | A secondary action next to a primary action |
| `ghost` | Has no surface or border until hovered. | A quiet action in a toolbar or inside a row |

Axes that choose structure have their own names: `placement` (position), `orientation` (direction), `layout` (inner arrangement), `kind` (type of content), `status` (progress state). `npx @caustic-ui/cli show <id> --depth api` lists the axes and values a component actually accepts, along with its defaults.

### 4.2 Which axes each component has

| Axis | Single primitive | Container primitive | Composite |
|---|---|---|---|
| `variant` | If it has a surface, it accepts all five shared values. | It accepts the shared values that are drawn differently in that component. A look that exists only in that component gets a named value of its own (for example, `underline` on `tabs`). | Do not provide it, except on `well-card` and `message`, whose designs differ only in the surface face of their container (see B3). Use the single default design otherwise. |
| `size` | Accepts it. | Accepts it if row height or density changes. | Only a composite whose density really varies accepts it. |
| `radius` | If it has a surface, accepts it. Also accepts `full`. | Accepts it, but not `full`. | Uses the value the design sets. Only a composite with a reason to change it accepts it. |
| `tone` | Accepts it only if it is a status component (`badge`, `avatar`, `kbd`, `progress`, `loading-indicator`) or a control (`button`, `icon-button`, `chip`, `checkbox`, `switch`, `slider`). | Accepts it only if it is a status component (`alert`, `toast`, `empty-state`) or the control `radio-group`. | Do not provide it, except `agent-request`, a composite that reports status and keeps `tone`. Pass the status of a single row through that row's prop. |
| `gap` | Not applicable | Accepts it if it lays out items. | Accepts it if it lays out items. |
| `shadow` | Does not accept it. | May accept it on the floating `dialog`, `popover`, `menu`, `toast`, `floating-bar`, `sheet`, and `tooltip`, on the popups of `select`, `combobox` and `color-picker`, and on the surface `side-panel`, `choice-tiles` and `accordion`. A listed component without a `shadow` prop uses its fixed elevation. | May accept it on the floating `date-picker` and `canvas-comment`, and on the surface `card`, `well-card`, `theme-gallery`, `property-stack`, `stack-row`, `calendar`, and `agent-request`. A listed component without a `shadow` prop uses its fixed elevation. |

- **Primitives support the shared value set.** Primitives with a surface, such as buttons, inputs, selects, badges, and chips, accept all five `variant` values. Only values that cannot be drawn differently in that component are left out. Primitives without a surface (`separator`, `skeleton`, `caption`, `shimmer-text`) have no `variant`, or only the values that look different.
- **A composite has one default design.** Do not try to pick a `variant` on composites such as `card`, `composer`, or the property editor. `well-card` and `message` are the named exception in B3. If it must look different, compose it by the method in section 6, or drop down to primitives and build it by hand.
- **`tone` on controls.** Only `button`, `icon-button`, `chip`, `checkbox`, `switch`, `slider`, and `radio-group` accept `tone` among controls, for example a button for a destructive action. Follow the values that `npx @caustic-ui/cli show` displays.

### 4.3 States

- The component draws its own states (hover, pressed, selected, focus, disabled, error). Do not add state colors on top with classes.
- State signals look the same even when `variant` and `tone` differ. The switch thumb, the check mark, the selection outline, and the error border stay the same even when the surface changes.
- Use state colors (`success`, `warning`, `danger`, `info`) only to express a state. Emphasis is handled by `variant="solid"`, not by color.
- Do not convey state by color alone. Also state it with text or an icon.
- An input shows focus as a change across the whole field. Other controls show an outer ring when they have keyboard focus. Elements you build yourself also use the same approach (`focus-ring`, `focus-field`).

## 5. Checking the design

### 5.1 Where to look

The component page on the documentation site (`#/c/<id>`) renders each component for real. In the repository, start it with `pnpm docs:dev`.

| Area | What it shows | When to use it |
|---|---|---|
| Playground | Draws one component while you change its axes and states directly. | When you want to see how the combination you plan to use looks |
| Variants & sizes | Draws each axis value side by side. | When you want to compare the differences between values and pick one |
| Examples | Examples that reproduce real use. | When you want to take a verified layout as it is |
| Anatomy | Shows the slot structure as a tree. | When you want to see part names and containment relationships |
| Keyboard | Pairs keys with their actions. | When you want to check whether key handling already exists before adding your own |
| For agents | Text that says when to use the component and which values fit which situations. | Read it before choosing |

If you cannot start the site, read the example code and guidance from `npx @caustic-ui/cli show <id> --depth full`. See the actual token values on the documentation site's `#/foundation/<group>` pages (`color`, `typography`, `space`, `radius`, `sizes`, `elevation`, `motion`, and so on).

### 5.2 What to check on your screen

After you draw the screen, zoom in and check the following.

| What to check | Correct state |
|---|---|
| An icon and one line of text | The icon center and the text center line up. The icon box is as tall as the line height of the adjacent text. |
| An icon beside text that may wrap to several lines | The icon lines up with the first line. It is not centered against the whole block of text. |
| Text inside a control with a fixed height | The text is centered within the control's height, and the line height does not push the control to grow. |
| Text of different sizes on one line | The baselines line up. |
| Rows of the same kind | Start edges, baselines, and end edges line up with each other. |
| Spacing roles (`SL1`) | Siblings are spaced exclusively with parent `gap` (`mt-*`, `mb-*`, `ml-*`, `ms-*`, `mr-*`, `me-*`, `space-y-*`, `space-x-*` are forbidden between siblings), containers breathe with `padding`, and `margin` is reserved strictly for the four legal exemptions: `reset` (`m-0`), `auto` (`mx-auto`/`ms-auto`/`mt-auto`), `negative-bleed` (`-mx-*`), and audited `design-allow`. |
| Boundary & surface modes (`BL1`–`BL2`) | Boundaries escalate strictly as `Space → Surface → 1px Hairline` without duplication (no outline border on a resting `bg-surface` sheet on `bg-bg`, no card-in-card). Layouts match the 3-Mode Surface–Gap Inversion Matrix: `M1 Unframed` (`gap-24`/`48`), `M2 Standalone Matte` (`gap-16`/`24`, `p-card` `24px`), `M3 Framed Bento Shell` (`bg-bg-sunken` + `1px` tray, `p-4` bezel, `gap-4` inner tiles, `p-card` `24px` inside each tile). |
| Spatial rhythm & jump ratio (`SL2`–`SL4`) | Every step up in hierarchy increases separation by at least `2x` (`4x` from a `gap-4` lockup to a `gap-16` stacked control). Spacing follows the 9-row Canonical Relationship Decision Table (`SL3`) and Polar 10-step canonical ladder (`0 / 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96`, `SL4`), with high-density inspectors opting into `data-density="compact"`. |
| Hairline governance (`BL3`) | Equal vertical bands divide at `1:1` optical symmetry (`gap-24 + border-t border-border-subtle pt-24`); divided card footers bleed via `-mx-[calc(inset-1px)]` with `py-16`; table headers stay light with a single `1px border-border-subtle` bottom rule (never `bg-bg-sunken`). |
| Typography & pairings (`TL1`–`TL4`) | Minimum functional size floor is `12px` (`caption 12px`..`display-lg 48px`). Only `400` (`font-normal`) and `500` (`font-medium`) are used (`font-semibold`/`font-bold` are banned). Ink follows the 4-tier hierarchy (`text → text-secondary → text-tertiary → text-placeholder` + `text-disabled`). Copy uses the 4 Canonical Pairing Formulas (`TL3-1`..`TL3-4`), `text-balance` on titles, `text-pretty` on descriptions, ligature suppression `>= 24px`, `tracking-kicker` on kickers, and Reading Measure tiers (`45ch` / `60ch` / `68ch`). |
| Sizing & icon boxes (`SZ1`–`SZ3`) | Families scale height, padding, text, and icons together (`Field & Button` `28/32/36/40` `md=36px`, `Static Badge` `20/24/28/32`, `Interactive Chip` `24/28/32/36`). Inside `SettingsRow layout="inline"`, nested controls downshift automatically (`md 36px → 32px`). Icons sit in a `1lh` box (`items-start` for multi-line, `items-center` strictly for single-line), interactive targets are `>= 24px`, and `box-sizing: border-box` holds globally. |
| Geometry & depth (`GL1`–`GL3`) | Rounded surfaces use the `1.65x` squircle scale (`0.941x` fallback), nested corners and sliding thumbs derive from `concentricInnerRadius(outer)`, and every element carries at most one depth cue (`shadow-edge` XOR `shadow-sm/md/lg`). |
| Primary action | Each area has one primary `solid` button. |
| Empty, loading, and error states | Each area that may lack data has these states. |
| Light and dark themes | Readable in both themes. Changes with tokens alone, without a `dark:` variant. |

### 5.3 `caustic check`

After you write code, run `npx @caustic-ui/cli check <files…>`. Fix every error. Read each warning, and either fix it or state why you keep it. Every problem reported comes with its rule name and a way to fix it.

| Rule | What it catches |
|---|---|
| `token-unknown-class` | A utility class that is not in the tokens |
| `token-literal` | Hard-coded color or length values |
| `token-dark-variant` | A `dark:` variant |
| `component-unknown` | A component that does not exist |
| `prop-unknown`, `prop-invalid-value`, `prop-deprecated` | A prop that does not exist, a value that is not accepted, a prop being removed |
| `prop-missing-label` | A component that needs a label but has none |
| `compose-outside-parent` | A part placed outside its parent |
| `compose-reinvented` | A component that already exists but was rebuilt by hand |
| `motion-literal`, `motion-overshoot` | A hard-coded duration or curve, an easing that overshoots outside `ease-spring-soft` |
| `a11y-click-on-static`, `a11y-tabindex-positive`, `a11y-img-alt`, `a11y-aria-hidden-focusable` | A click handler on a plain element, a tabIndex above 0, an image without `alt`, `aria-hidden` on a focusable element |

Exit code 0 means pass. Exit code 1 means there is something to fix. Exit code 2 is an environment problem: the catalog or input could not be read. The check reads only code. Check alignment and spacing by eye, as section 5.2 describes.

## 6. Composition and variants

### 6.1 Parts and slots

- **Place parts inside their parent.** A part's name starts with its parent's name (`Card` and `CardHeader`, `Tabs` and `TabsList`). Pass each part its own props.
- **Put content in slots.** Pass other Caustic components to slot props such as `leading`, `trailing`, and `footer`. For a menu in a card corner, pass `trailing={<Menu … />}`; `Menu` manages its open state.
- **Let the component that owns a behavior handle it.** Use `Button` for buttons and `Menu` for menus. Do not draw a `<button>` directly inside a container.
- **Do not reassemble what is already assembled.** Parts listed under `uses` in `npx @caustic-ui/cli show --depth full` are already built into that component.
- **Pass state in one way only.** Use `value`, `defaultValue`, and `onValueChange` for values; `open`, `defaultOpen`, and `onOpenChange` for open state; and `checked`, `defaultChecked`, and `onCheckedChange` for checked state. Do not use a controlled prop and its default-value prop on the same instance.
- **Give icon-only controls a label.** Keyboard behavior is built into the component, so do not add the same key handling again.

### 6.2 Layout & Creative Composition (Design Grammar v2)

Caustic avoids generic wrapper primitives such as `Box` or `Stack`, and instead pairs Tailwind flex/grid utilities with a **32-Component Layout & Shell System** governed by **Design Grammar v2 (`BL / SL / SZ / TL / GL / CG / PL`)** defined in `packages/catalog/dist/grammar.json` (`grammar.md`) and [FOUNDATION.md](FOUNDATION.md):

- **Boundary & Surface Law (`BL1`–`BL3`):** Escalate boundaries strictly in order: `Space → Surface → 1px Hairline`. Never duplicate boundaries (no default outline border on a resting `bg-surface` sheet sitting on `bg-bg`, no card inside a card, no resting hairline combined with a floating shadow). Pick a surface mode from the **3-Mode Surface–Gap Inversion Matrix**: `M1 Unframed` (`bg-bg`, `gap-24` block / `gap-48` section), `M2 Standalone Matte` (`bg-surface` on `bg-bg`, `gap-16` grid / `gap-24` editorial, `p-card` `24px`), or `M3 Framed Bento Shell` (`bg-bg-sunken` + `1px border-subtle` tray, `p-4` bezel, `gap-4` inner tile gaps, `p-card` `24px` inside each sheet, concentric `lg → md` or `xl → lg`). Separate equal bands with `gap-24 + border-t border-border-subtle pt-24`, bleed divided footers via `-mx-[calc(inset-1px)]` + `py-16`, and keep table headers light with a `1px` bottom rule (never `bg-bg-sunken`).
- **Spatial Decision Matrix & Jump Ratio (`SL1`–`SL4`):** Separate siblings strictly with parent `gap-*` (forbidding `mt-*`, `mb-*`, `ml-*`, `ms-*`, `mr-*`, `me-*`, `space-y-*`, `space-x-*`), reserve `margin` strictly for the four legal exemptions (`reset`, `auto`, `negative-bleed`, `design-allow`), maintain a `>= 2x` jump ratio across hierarchy tiers (`4x` from a `gap-4` label+description lockup to a `gap-16` stacked control), pick tokens from the 9-row Canonical Relationship Decision Table (`SL3`), and stay on the Polar 10-step canonical ladder (`0 / 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96`) and unified surface paddings (`p-card-sm` 16, `p-card` 24, `p-panel` 24, `py-section` 48, `py-section-lg` 64, `px-page` 48).
- **Sizing, Typography & Geometry (`SZ` / `TL` / `GL`):** Scale coupled sizing families together (`Field & Button` `28/32/36/40` `md=36px`, `Static Badge` `20/24/28/32`, `Interactive Chip` `24/28/32/36`), let `SettingsRow layout="inline"` automatically downshift nested `md` controls (`36px → 32px`), wrap adjacent icons in `1lh` boxes (`items-start` for multi-line), enforce the `12px` type floor and `400`/`500` weight governance (`font-semibold` banned) across the 4-tier ink hierarchy (`text → text-secondary → text-tertiary → text-placeholder`) and 4 Canonical Pairing Formulas (`TL3-1`..`TL3-4`), cap prose with Reading Measure tiers (`max-w-measure-narrow` `45ch`, `max-w-measure-body` `60ch`, `max-w-measure-prose` `68ch`), apply `text-balance`/`text-pretty`/`tracking-kicker`, and derive nested corners and sliding thumbs via `concentricInnerRadius` under the `1.65x` squircle scale with a single depth cue.
- **Page Layout & Shell Policies (`PL1`–`PL6`):** Constrain page canvases with `PageContainer` (`max-w-page-narrow/md/lg/xl` — `52 / 64 / 72 / 80rem`, `PL1`), size application chrome with `--cs-shell-*` tokens (`48 / 60 / 220 / 248 / 320 / 360 / 320 / 200`, `PL2`), degrade progressively at `<720 / <900 / <1024 / <1280` (`PL3`), isolate independent column scrollers inside `Pane` with `var(--cs-shell-header-h, 48px)` sticky offsets (`PL4`), keep shells and layouts strictly structural without domain logic (`PL5`), and reserve arbitrary CSS grid tracks for `grid-cols-[...]`/`grid-rows-[...]` while using `max-w-page-*` for outer page bounds (`PL6`).
- Components that handle low-level chrome are `section-header`, `separator`, `scroll-area`, `side-panel`, and `resize-handle`. `npx @caustic-ui/cli recipes` shows how regions and spatial profiles are arranged for each kind of screen.

#### Layout, Shell & Block Architecture (`PL1`–`PL6`)

Compose screens in three clean layers: **1) Frame the viewport with `AppShell`** (supporting single-sidebar, dual-rail via `AppShellRail`, Electron `connected`/`full`-span chrome, and standalone `AppShellSidebarTrigger`/`AppShellAsideTrigger`), **2) Arrange domain-agnostic page geometry with the 11 Core Layout Primitives**, and **3) Reach for `@caustic-ui/blocks`** (private workspace templates, excluded from npm Core) when scaffolding full multi-region SaaS workflows.

**1. Unified App Shell (`AppShell`)** — Single composable chrome primitive for web apps and Electron/desktop apps (`variant: flat | inset | connected`, `headerSpan: stage | full`, `trafficLightInset`, `AppShellHeader draggable`, collapsible desktop rails, `<900px` mobile `Sheet`, and `useAppShell()`).

**2. Core Layout Primitives (11)** — Domain-agnostic structural building blocks solving non-trivial CSS layout geometry and responsive algorithms (`@caustic-ui/react`):

| Component | Responsibility | Key Props & Tokens | Pairs With |
|---|---|---|---|
| `page-container` | Centers a page canvas with `max-w-page-*`, responsive gutters, and vertical band rhythm | `width` (`narrow\|md\|lg\|xl\|full`), `density`, `gutters`, `as` | `bento-grid`, `split-layout`, `auto-grid` |
| `bento-grid` | Asymmetric responsive card grid supporting `M3` sunken tray (`p-4`/`gap-4`) or `M2` standalone mode | `variant` (`tray\|standalone`), `columns` (`1..4`), `gap`, `BentoItem` (`colSpan`, `rowSpan`) | `well-card`, `card`, metric strips |
| `split-layout` | Two-column responsive split with equal or asymmetric tracks and optional sticky column | `ratio` (`equal\|main-aside\|aside-main\|rail-main\|main-toc`), `stackBelow`, `sticky`, `gap` | `page-container`, `card`, `nav-list` |
| `auto-grid` | Zero-breakpoint intrinsic grid using `auto-fill` / `auto-fit` constrained by `--cs-shell-*` min widths | `minItemWidth` (`xs\|sm\|md\|lg`), `mode` (`fill\|fit`), `gap`, `align` | `card`, `app-tile`, card directories |
| `resizable-split` | Interactive draggable/keyboard two-pane divider composing `ResizeHandle` with persistence and collapse | `direction`, `ratio`, `minRatio`, `maxRatio`, `collapsible`, `storageKey`, `stackBelow` | `scroll-area`, `side-panel`, workbenches |
| `scroll-rail` | Horizontal scroll track with snap points, `ResizeObserver` edge fade masks, and optional step buttons | `snap` (`start\|center\|none`), `gap`, `fadeEdges`, `controls`, `ScrollRailItem` (`itemWidth`) | `card`, `aspect-frame`, chip strips |
| `cover` | Full-height optical vertical centering container with pinned optional top and bottom bands | `minHeight` (`viewport\|contained\|dialog`), `padding`, `gap`, `surface`, `CoverTop`/`Center`/`Bottom` | `empty-state`, `card`, onboarding & auth flows |
| `aspect-frame` | Locked aspect-ratio media/diagram container with Polar `framed` double bezel and corner overlays | `ratio` (`16/9\|4/3\|1/1\|3/2\|21/9`), `fit`, `radius`, `framed`, `AspectFrameOverlay` | `card`, media thumbnails, diagrams |
| `masonry-grid` | Pure CSS multi-column masonry flow protecting card integrity with `break-inside-avoid` | `columns` (`2\|3\|4`), `gap` (`sm\|md\|lg\|xl`), `MasonryItem` | `card`, showcase galleries, feeds |
| `overflow-cluster` | Single-row horizontal cluster measuring fit via `ResizeObserver` and collapsing extras into `+N` `Popover` | `items`, `gap`, `overflowLabel`, `popoverLabel` | `chip`, `badge`, filter & tag toolbars |
| `switcher` | Container-query horizontal-to-vertical row switcher responding to parent width without media queries | `threshold` (`xs\|sm\|md\|lg`), `gap`, `align`, `equalWidth` | `card`, `bento-grid`, sidebar-aware panels |

**3. Private Domain Blocks (`@caustic-ui/blocks`, 12)** — Workspace-only (`"private": true`, excluded from npm releases) SaaS shells and full-page flow templates composing Core primitives and `@caustic-ui/icons`: `master-detail-shell`, `document-shell`, `workbench-layout`, `auth-layout`, `wizard-layout`, `settings-layout`, `checkout-layout`, `comparison-layout`, `status-page-layout`, `calendar-layout`, `diff-review-layout`, and `catalog-gallery-layout`.

#### Mood Invariants vs. Creative Degrees of Freedom (`CG`)

Caustic guarantees brand cohesion through **five non-negotiable Mood Invariants** while giving designers and agents broad **Creative Degrees of Freedom** to compose varied, expressive layouts:

**Five Mood Invariants (never violate):**
1. **Monochrome ink first.** Chrome is neutral gray and emphasis is inverse ink (`surface-inverse` + `text-inverse`). Chromatic hues appear only for status or category meaning.
2. **Emphasis budget.** At most one `Button variant="solid"` per viewport band; adjacent actions step down to `outline` or `ghost`.
3. **Opaque 4-step matte surfaces.** Layer surfaces cleanly across `bg-sunken → bg → surface → surface-raised` without backdrop blur or translucent chrome noise.
4. **1px hairline diagram grammar.** Structural diagrams use `1px` `vector-effect="non-scaling-stroke"`, `0.1 4` dotted guides with round caps, and hollow junction nodes filled with their parent surface.
5. **Calm 400/500 typography.** Establish hierarchy through scale, measure, and four-tier ink contrast with regular (`400`) headings/body and medium (`500`) labels; never shout with `font-semibold` or `font-bold`.

**Creative Degrees of Freedom (vary freely per screen):**
- **Archetype selection & band sequencing:** Mix and pace the seven composition archetypes below across a screen or product flow to match the task's reading and interaction cadence.
- **Surface mode pairing:** Alternate `M1 Unframed`, `M2 Standalone Matte`, and `M3 Framed Bento Shell` across distinct vertical bands (without nesting cards inside cards).
- **Density profile:** Choose Product Default, Spacious (editorial/cover), or explicit `data-density="compact"` (dense tool/inspector shells) to fit the screen's information load.
- **Asymmetry, editorial pacing & staging:** Vary column ratios, interactive preview staging, hairline diagrams, and copy rhythm within `measure-*` rails.
- **Purposeful category coloration:** Assign the 9 category hues to charts, data classifications, and taxonomy marks whenever categorical distinction helps users scan.

#### Seven Generative Composition Archetypes (`CG`)

| Archetype | Mode | Spatial signature | Summary & best for |
|---|---|---|---|
| **Asymmetric Narrative Chapter** (`asymmetric-narrative-chapter`) | `M1/M2` | T5 `gap-48/64` between chapters, T3 `gap-16/24` copy stack, `measure-narrow/body` | Two-column editorial chapter pairing a constrained Editorial 2-Tone copy rail with an interactive preview or diagram stage. Best for product narrative sections, landing chapters, feature walkthroughs, and docs introductions. |
| **Concentric Bento Tray** (`concentric-bento-tray`) | `M3` | M3 `p-4` outer bezel, `gap-4` inner tile gaps, `p-card` (`24px`) inside every sheet | Recessed `bg-bg-sunken` + `1px border-subtle` tray hugging bright `bg-surface` sheets with concentric corners (`lg → md` or `xl → lg`). Best for feature showcases, token maps, theme galleries, and dense multi-tile KPI clusters. |
| **Borderless Ruled Flow** (`borderless-ruled-flow`) | `M1` | T5 `gap-48` sections, BL3 `gap-24 + border-t pt-24` rules, T4 `gap-24` form stacks, `measure-body` | Unframed vertical sections on `bg-bg` separated by symmetric 1:1 hairlines instead of boxing every form group in cards. Best for workspace settings, account preferences, multi-section forms, and configuration pages. |
| **Recessed Metric Well** (`recessed-metric-well`) | `M2/M3` | T5 `gap-48` bands, M3 `p-4/gap-4` KPI tray or M2 `gap-24` chart grid, `TL3-3` stat + `TL3-4` table | Analytics stage pairing KPI metric tiles, category-colored charts, and a light-header sortable data table. Best for analytics dashboards, billing overviews, usage telemetry, and financial summaries. |
| **Pinned-Footer Comparison Grid** (`pinned-footer-comparison-grid`) | `M2` | M2 `gap-16/24` grid, `p-card` (`24px`), BL3 `-mx-[calc(inset-1px)]` + `py-16` divided footer | Equal-height matte cards in a multi-column grid with divided negative-bleed action footers aligned across the bottom edge. Best for plan tiers, model comparisons, template pickers, and option matrices. |
| **Contextual Product Shell** (`contextual-product-shell`) | `M2` | `data-density="compact"` chrome (T5 `gap-24`, T3 `p-16`, T2 `gap-8`, T0 `gap-2`), `SZ2` inline rows | Full-viewport tool frame with a slim titlebar, collapsible start/end `SidePanel`s, central work stage, and floating overlay controls. Best for design editors, canvas reviews, code-review studios, and multi-pane IDEs. |
| **Centered Reading Rail** (`centered-reading-rail`) | `M1/M2` | `max-w-measure-prose` (`68ch` / ~42rem), T5 `gap-32/48` turns, T3 `p-card` / `gap-16` internals | Single centered reading column keeping prose, agent transcripts, tool calls, and code diffs aligned to one scan line. Best for agent sessions, technical documentation, changelogs, and long-form reviews. |

#### Eight Creative Anti-Patterns (`CG`)

| Anti-Pattern | Violates | Symptom | Remedy |
|---|---|---|---|
| **Card Soup** (`card-soup`) | `BL1` | Wrapping every group in a bordered card or nesting cards inside cards. | Escalate boundaries strictly as `Space → Surface → Hairline`; reserve cards for distinct peers. |
| **Double Depth** (`double-depth`) | `GL3` | Combining `shadow-edge` or a 1px border with `shadow-sm/md/lg` on the same resting or floating element. | Use `shadow-edge` only for resting elements and a single elevation shadow only for floating elements. |
| **Proximity Inversion** (`proximity-inversion`) | `SL2` | Inner group gaps equal or exceed outer container gaps, blurring which label owns which control. | Maintain at least a `2x` jump ratio across tiers and `4x` (`4px → 16px`) from lockup to stacked control. |
| **Margin Drift** (`margin-drift`) | `SL1` | Pushing siblings apart with ad-hoc `mt-*`, `mb-*`, `ml-*`, or `space-y-*` classes. | Move sibling spacing to parent flex/grid `gap-*` and keep margins strictly to the four legal exemptions. |
| **Flat Size Scaling** (`flat-size-scaling`) | `SZ1` | Growing control height from `sm` to `lg` while leaving font size, icon size, or padding static. | Couple height, padding, text role, and icon size across every step of the sizing family. |
| **Multi-Line Centering** (`multi-line-centering`) | `SZ3` | Using `items-center` on a row whose text wraps, leaving the leading icon floating between lines. | Use `items-start` and place the icon in a `1lh` box aligned to the first line of text. |
| **Multi-Primary Competition** (`multi-primary-competition`) | `CG` | Rendering two or more `Button variant="solid"` ink actions inside the same viewport band. | Keep one solid primary action per band and step secondary commands down to `outline` or `ghost`. |
| **Decorative Chromaticity** (`decorative-chromaticity`) | `CG` | Applying status or category hues to decorative banners, brand tints, or neutral chrome. | Keep chrome neutral monochrome ink; reserve color exclusively for state (status) and classification (category). |

### 6.3 Adapting a component

Start with the least invasive option.

1. **Choose an axis.** First check whether `variant`, `size`, and `radius` produce the shape you want.
2. **Change the content with slots and parts.**
3. **Apply class names only for outer placement.** Use `className` on a component only to control how it is positioned: width, outer placement, or grid placement. Use token utilities only.
4. **Do not override the inner shape.** Overriding color, padding, typography step, or radius with classes breaks state, contrast, and size steps. If the shape you need is not on an axis, go to section 6.4.

### 6.4 When no component fits

| Situation | What to do |
|---|---|
| Several existing components can be placed together | Compose them. Do not create a new component. |
| A composite is nearly right, but the design must differ | Do not bend the composite. Drop down to the primitives it uses and assemble them directly. |
| No suitable primitive exists | Build the smallest possible part directly with tokens and flex or grid. Record in one line what you looked for and why it did not fit. |
| The same composition repeats across several screens | Wrap it in a component inside the product code. |
| A general-purpose part that other products could also use, and that has its own behavior or accessibility contract | Propose a new component to Caustic (section 7). |

Building something small from scratch is better than using a component against its intended meaning. Conversely, do not hand-build a component that already exists.

## 7. Rules for building

From here on, these rules apply to people and agents who create or change Caustic components. Each rule states its reason and how to check it. CONTRIBUTING.md sets the code format and procedure. If a rule and a component's code disagree, change the code to match the rule.

### 7.1 Tiers and axes

**B1. Decide the tier first.** Use the questions in section 2.2 to decide whether the new component is a primitive or a composite. Then, from the table in section 4.2, keep only the axes that tier has.
- Reason: Without a fixed tier, axes get attached mechanically, and consumers cannot tell how far they may change the component.
- Check: Confirm that the component's cva `variants` (and `npx @caustic-ui/cli show <id> --depth api`) match the table in section 4.2.

**B2. Primitives with a surface support the shared `variant` set.** Implement all of `solid`, `subtle`, `soft`, `outline`, and `ghost`. If you leave a value out, record in the catalog entry's note for the `variant` axis why the component cannot draw it differently. If you include `soft`, include `subtle` too.
- Reason: Primitives appear on any screen, and each screen needs different emphasis, so the same value set must work everywhere.
- Check: On the documentation page under Variants & sizes, confirm that all five values render.

**B3. A composite has one default design.** Choose one reference design and implement it as is. Do not fold several different designs into `variant`, and do not expose styling props that change only part of the spacing or typography steps. If two separately designed looks are needed, keep them as named values and record the reason in the catalog entry's note for that axis. The one exception is `well-card` and `message`. Their designs differ only in the surface face of their container, so they take a `variant` axis: `well-card` takes `surface`, `soft`, and `outline`, and `message` takes `solid`, `soft`, `subtle`, and `outline`. Everything else about their layout stays one design.
- Reason: In a composite, layout, text, and spacing depend on one another. Opening an axis creates combinations nobody designed, and those combinations usually break.
- Check: Count the values on the shape axis in the component's cva `variants`. If there are several, confirm that each value has a designed example.

**B4. Each value on an axis produces a visible difference.** If two values render identically, remove one or create a real step between them.
- Reason: A value with no visible difference gives no basis for choosing it.
- Check: Under Variants & sizes, measure height, text size, and surface for each value. If two values produce the same measurements, fix them.

**B5. `variant` sets only the shape.** Structural choices, such as position, padding, or whether the component is attached to an edge or floating, go in a separate prop.
- Reason: If structure mixes into `variant`, the values multiply into combinations and overlap with other axes.
- Example: The `variant` of `separator` sets only the line's weight. The spacing on either side of the line is set by `spacing`.
- Check: Run `grep -nE "(floating|attached|compact|inline)" packages/react/src/components/*/*.variants.ts` to find value names that point to structure.

**B6. State signals stay the same even when `variant` and `tone` differ.**
- Reason: On, selected, and error are signals people read. If a signal changes whenever the surface changes, people must relearn it.
- Check: Place state examples side by side for each `variant`, and compare the shapes of the thumb, the check mark, and the selection outline.

**B7. Different behaviors call for different components.** If a single flag splits the behavior, split the component into two. If two components are nearly identical, merge them.
- Reason: When one component handles two behaviors, its props become conditional on each other, and the documentation becomes hard to explain.
- Example: `progress` handles progress with a known amount, and `loading-indicator` handles progress with an unknown amount. A quantity field that is adjusted with increment and decrement buttons is a `number-stepper`, not a mode of `number-field`.
- Check: Look for pairs where turning on one prop makes another prop lose its meaning.

### 7.2 Props

**B8. Do not add props that affect neither shape nor behavior.**
- Reason: A prop that changes nothing only widens the API.
- Check: Trace where each prop takes effect: a class, a `data-*` attribute, or behavior.

**B9. A component that lists items has a spacing prop.** Name the prop after what it spaces (`gap`, `itemGap`, or `spacing`). Its values come from the shared `gap` set.
- Reason: If the spacing is fixed, consumers end up overriding it with margins.
- Check: Confirm that list, timeline, and grouping components include a spacing axis in their cva `variants`.

**B10. Names describe the actual role.**
- Reason: When a name does not match what the component does, people and agents choose it wrongly.
- Check: Read the one-sentence `intent` in the catalog next to the name. If they do not match, rename the component.

**B11. `tone` carries only the meaning of a state.** Only these components have `tone`: the status components `alert`, `toast`, `badge`, `progress`, `empty-state`, `loading-indicator`, `agent-request`, `avatar`, and `kbd`, and the controls `button`, `icon-button`, `chip`, `checkbox`, `switch`, `slider`, and `radio-group`. Layout, list, card, and editor components do not have it, and neither do `skeleton` and `shimmer-text`.
- Reason: If state colors are used for decoration, color stops being a signal.
- Check: Run `grep -lE "^\s*tone\??:" packages/react/src/components/*/*.tsx` to list components that have `tone`, then check that each one is on the list above.

**B12. Separate row props from container props.** A state that belongs to one row (severity, warning, upload progress) is a row prop.
- Reason: If consumers cannot tell which element a prop applies to, they have to guess.
- Example: `policy-findings` takes severity per row, and `file-upload` takes progress state per file row.
- Check: Confirm that the container's prop list has no names that point to a single row, such as `severity`, `warning`, or `status`.

**B13. Keep behavior in the component that owns it.** A container provides only a place (a slot). It does not absorb the open state of a menu or the label of a button into its own props.
- Reason: If one behavior lives in two places, the two copies drift apart.
- Example: `app-tile` only opens the `trailing` slot, and the `Menu` placed there manages its own open state.
- Check: Run `grep -n "<button" packages/react/src/components/*/*.tsx` to find buttons drawn directly. Check whether any container has `open` or `onOpenChange`.

**B14. Only the listed floating and surface components may take a `shadow` prop.** The floating components that may take one are `dialog`, `popover`, `menu`, `toast`, `floating-bar`, `date-picker`, `sheet`, `tooltip`, `canvas-comment`, and the popups of `select`, `combobox` and `color-picker`. The surface components that may take one are `side-panel` (an attached panel that may be raised above the content), `card`, `well-card`, `choice-tiles`, `theme-gallery`, `property-stack`, `stack-row`, `calendar`, `agent-request`, and `accordion`. A listed component without a `shadow` prop, such as `sheet`, `tooltip`, or the `select` popup today, uses its fixed elevation. Controls, editors, and canvas markers have no `shadow` prop. If a shadow belongs to a single part, apply it to that part.
- Reason: Depth is shown in one way only. A surface that sits on the page gets a 1px line; a floating surface gets an elevation shadow.
- Check: Run `grep -lE "shadow\??:" packages/react/src/components/*/*.tsx` and confirm that every match is on one of the two lists above.

### 7.3 Text, icons, and spacing

**B15. Use monospace fonts only for code.** Numeric cells, names, and values inherit the parent font. If digits must line up, use `tabular-nums`.
- Reason: Monospace text signals code and machine output.
- Check: `grep -l "font-mono" packages/react/src/components/*/*.ts packages/react/src/components/*/*.tsx | grep -v fixture`.

**B16. Text and icons change together at each size step.** When the size increases, the typography step and icon size move up one step each, not just the height. An icon is no taller than the line height of the adjacent text.
- Reason: If only the height changes, a large box ends up holding small text that seems to float in it.
- Check: Record the text size and icon size for each size in a table.

**B17. The height of an icon box equals the line height of the adjacent text.** Alignment produces the states in the section 5.2 table. If the text can wrap to several lines, align the icon with the first line, and do not use `items-center` on a multi-line group.
- Reason: Centers drifting apart because of line height is the most common defect.
- Check: After rendering, zoom in and measure the difference between the icon's center and the text's center.

**B18. Follow Design Grammar v2 (`BL / SL / SZ / TL / GL / CG`) using tokens only.** Escalate boundaries strictly as `Space → Surface → 1px Hairline` (`BL1`), apply the 3-Mode Surface–Gap Inversion Matrix (`M1 Unframed`, `M2 Standalone Matte`, `M3 Framed Bento Shell`, `BL2`), and follow Hairline Governance (`BL3`). Separate siblings exclusively with parent `gap-*` and restrict `margin` to the four legal exemptions (`reset`, `auto`, `negative-bleed`, `design-allow`, `SL1`). Preserve the Minimum Jump Ratio (`>= 2x` across tiers, `4x` lockup-to-control, `SL2`) using the 9-row Canonical Relationship Decision Table (`SL3`), the Polar 10-step canonical ladder (`0 / 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96`), and unified surface paddings (`p-card-sm`, `p-card`, `p-panel`, `py-section`, `px-page`, `SL4`). Enforce the `12px` type floor, `400`/`500` weight governance (`font-semibold` banned), 4-tier ink hierarchy (`text-placeholder`), 4 Canonical Pairing Formulas (`TL3-1`..`TL3-4`), `text-balance`/`text-pretty`, `tracking-kicker`, Reading Measure tiers (`45ch` / `60ch` / `68ch`), and universal `concentricInnerRadius` (`GL2`). Do not write arbitrary values for spacing, radius, or text.
- Reason: Per-item margins break when items reorder or hide, ad-hoc spacing dissolves hierarchy, and unbalanced titles or unbounded lines hurt scannability (especially under Korean `word-break: keep-all`).
- Check: Gate G2 flags values that are not tokens; visually verify boundary escalation, jump ratios, divider symmetry, `text-balance`/`text-pretty`, weight governance, and reading measure against `packages/catalog/dist/grammar.json` and `FOUNDATION.md`.

**B19. Do not draw middle dots as separators.** Separate items with layout (`gap`) or slots.
- Reason: Separator characters break line wrapping and alignment, and screen readers read them aloud.
- Check: `grep -rn "$(printf '\302\267')" packages/react/src/components --include=*.tsx | grep -v fixture`.

**B20. Motion uses motion tokens and must serve a purpose.** It stops under `prefers-reduced-motion`. Motion that overshoots its target and settles back is allowed only through an easing token such as `ease-spring-soft`, and only on directly manipulated inputs.
- Reason: Looping decorative motion draws attention away, and when durations and curves vary, the screen does not read as one product.
- Check: Confirm that duration and easing come from tokens, and that the motion turns off when reduced motion is enabled.

### 7.4 Scope, quality, and details

**B21. The library holds only parts that will be reused.** A part used on only one screen of one product belongs in that product's code. Structural primitives (`separator`, `scroll-area`, `resize-handle`) take only structural props.
- Reason: If the library includes a part used in only one place, the library becomes a copy of that one product.
- Check: Ask whether you can name a second screen that would use the component.

**B22. Design quality is built on purpose.** Keep forms simple, measure spacing before setting it, and give interactive components a brief response to lift, press, and value changes. Match the surface, height, and typography step of other components in the same sizing family (`SZ1`: `Field & Button` share `28/32/36/40` `md=36px`, `Static Badge` runs `20/24/28/32`, and `Interactive Chip` runs `24/28/32/36`).
- Reason: Following the rules alone does not make a design good.
- Check: Render components from the same family side by side on one screen.

**B23. A mixed value is `null` with a placeholder, and a value owned elsewhere is `readOnly`.** A single-value control (input, number-field, number-stepper, select, combobox, slider, color-well) accepts `null` as its value and shows a value that differs across a multi-selection as `value={null}` with a placeholder such as "Mixed", and a value that another part of the system owns with `readOnly`; it has no `mixed` or `reserved` prop. A composite editor with several fields (auto-layout, color-picker, position-size and the other inspectors) takes two per-field maps, `mixed` and `readOnly`, and passes them down to its field controls as `null` with a placeholder and as `readOnly`.
- Reason: Each extra prop is a second way to show the same state, and every component would spell it differently.
- Check: Run `grep -lE "^\s*reserved\??:" packages/react/src/components/*/*.tsx` and confirm that nothing is listed, and confirm that no single-value control declares a `mixed` prop.

**B24. Units and prefixes are slots of the field, not separate components.** A unit such as a currency or percent sign is set with the `prefix` or `suffix` slot of `number-field` or `input`. Do not create a component for a unit.
- Reason: A unit changes what the field shows at its edge, not how the field behaves, so a separate component would repeat the field's states and props.
- Check: Run `ls packages/react/src/components | grep -iE "unit|prefix|suffix|currency|percent"` and confirm that nothing is listed.

**B25. Icon-like marks live in `icons/` as graphics, not as components with variants.** Status dots, orbs, and glyphs are drawn as graphics in `icons/`. Do not wrap them in a component that has variants.
- Reason: A mark that is a component gets its own sizes and colors, and it drifts away from the icon sizes that B16 and B17 align with text.
- Check: Run `ls packages/react/src/components | grep -iE "dot|orb|glyph"` and confirm that nothing is listed.

**B26. Click-to-open content is a popover, and hover-to-read help is a tooltip.** Content that opens when the user clicks is a popover. Help that is read by hovering is a tooltip. A popover never opens on hover.
- Reason: A popover stays open until the user dismisses it, and a tooltip disappears when the pointer moves away, so one component cannot serve both without a flag that splits its behavior (B7).
- Check: Run `grep -lE "onMouseEnter|onPointerEnter" packages/react/src/components/*/*.tsx | grep -i popover` and confirm that the output is empty.

**B27. A swatch shows its selection with a 2px ink outline offset by 2px, and never covers or inverts its color.** Swatch-like items are the items whose fill is the content: `color-well`, `color-tile`, the swatches of `color-picker`, and the tiles of `theme-gallery`. When one is selected, draw a 2px ink outline set 2px off its edge. Other components, such as a selected calendar day, a segmented control, a menu item, or a list row, keep their own selected styles.
- Reason: The fill of a swatch is the color the user is choosing, so a selection that covers or inverts it changes the color the user sees.
- Check: Run `grep -nE "outline-offset|ring-offset" packages/react/src/components/{color-well,color-tile,color-picker,theme-gallery}/*.variants.ts` and confirm that each selected style sets a 2px outline with a 2px offset and does not invert the fill.

### 7.5 Checklist

Ask these questions before handing off a component. If the answer is no, return to the rule indicated.

| Question | Rule |
|---|---|
| Is the tier set, and does it have only that tier's axes? | B1 |
| If it is a primitive, does it support the shared `variant` set? If it is a composite, does it have one default design, apart from the `variant` exception for `well-card` and `message`? | B2, B3 |
| Does each value on an axis look visibly different? Do text and icons change together at each size? | B4, B16 |
| Is no structural choice mixed into `variant`? | B5 |
| Do state signals stay the same when `variant` and `tone` change? | B6 |
| Are different behaviors kept apart rather than folded into one flag? | B7 |
| Are there no props that change nothing? Does the name state the role? | B8, B10 |
| Does a component that lists items have a spacing prop? | B9 |
| Are `tone` and `shadow` present only on components that should have them? Are row states row props? | B11, B12, B14 |
| Does it avoid absorbing the behavior of other components? | B13 |
| Is monospace font used only for code? Are there no middle-dot separators? | B15, B19 |
| Are the centers of icons and text aligned? Are siblings spaced with `gap`? | B17, B18 |
| Does motion use tokens and stop under reduced motion? | B20 |
| Is there a second screen where it will be used? Does it look right next to components from the same family? | B21, B22 |
| Does a single-value control show a mixed value as `null` with a placeholder and an owned value as `readOnly`, with no `mixed` or `reserved` prop, and does a multi-field editor use per-field `mixed` and `readOnly` maps? | B23 |
| Are units and prefixes slots of the field rather than separate components? | B24 |
| Are icon-like marks graphics in `icons/`, not components with variants? | B25 |
| Does click-to-open content use a popover, and does hover-to-read help use a tooltip? | B26 |
| Do swatch-like items show selection with a 2px ink outline offset 2px, without covering or inverting their color? | B27 |
| Are the catalog entries (`intent`, `roles`, `consider`) filled in? | CONTRIBUTING.md |
