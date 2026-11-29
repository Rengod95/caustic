# Caustic guide

> How to choose a component, fit it into a screen and check the result.

## Choosing

1. **Describe the need as a task, not as a widget name.** A task such as "choose one of three views" finds better matches than "pill-shaped button." Pass the task to `npx @caustic-ui/cli find "<task>"` as written.
2. **Match the task first, then the placement.** Components that do the same task can still belong in different places. In a form, `select` fits. In a toolbar, `segmented-control` fits.
3. **Read every `when` in `consider`.** If a line describes your situation, switch to that component. If none does, use the one you picked first. `consider` is not a prohibition. It is a note asking you to compare the options.
4. **Consider tailored components before general ones.** If a composite was built for your situation, do not assemble primitives by hand. For check results, use `policy-findings` rather than building rows with `list`.
5. **If nothing fits, do not force one in.** See "When no component fits" below.

### When no component fits

- **Several existing components can be placed together**: Compose them. Do not create a new component.
- **A composite is nearly right, but the design must differ**: Do not bend the composite. Drop down to the primitives it uses and assemble them directly.
- **No suitable primitive exists**: Build the smallest possible part directly with tokens and flex or grid. Record in one line what you looked for and why it did not fit.
- **The same composition repeats across several screens**: Wrap it in a component inside the product code.
- **A general-purpose part that other products could also use, and that has its own behavior or accessibility contract**: Propose a new component to Caustic.

Building something small from scratch is better than using a component against its intended meaning. Conversely, do not hand-build a component that already exists.

## Adapting

- **Place parts inside their parent.** A part's name starts with its parent's name (`Card` and `CardHeader`, `Tabs` and `TabsList`). Pass each part its own props.
- **Put content in slots.** Pass other Caustic components to slot props such as `leading`, `trailing`, and `footer`. For a menu in a card corner, pass `trailing={<Menu … />}`; `Menu` manages its open state.
- **Let the component that owns a behavior handle it.** Use `Button` for buttons and `Menu` for menus. Do not draw a `<button>` directly inside a container.
- **Do not reassemble what is already assembled.** Parts listed under `uses` in `npx @caustic-ui/cli show --depth full` are already built into that component.
- **Pass state in one way only.** Use `value`, `defaultValue`, and `onValueChange` for values; `open`, `defaultOpen`, and `onOpenChange` for open state; and `checked`, `defaultChecked`, and `onCheckedChange` for checked state. Do not use a controlled prop and its default-value prop on the same instance.
- **Give icon-only controls a label.** Keyboard behavior is built into the component, so do not add the same key handling again.

#### Adapting a component

Start with the least invasive option.

1. **Choose an axis.** First check whether `variant`, `size`, and `radius` produce the shape you want.
2. **Change the content with slots and parts.**
3. **Apply class names only for outer placement.** Use `className` on a component only to control how it is positioned: width, outer placement, or grid placement. Use token utilities only.
4. **Do not override the inner shape.** Overriding color, padding, typography step, or radius with classes breaks state, contrast, and size steps. If the shape you need is not on an axis, see "When no component fits".

## Checking

After you draw the screen, zoom in and check the following.

- **An icon and one line of text**: The icon center and the text center line up. The icon box is as tall as the line height of the adjacent text.
- **An icon beside text that may wrap to several lines**: The icon lines up with the first line. It is not centered against the whole block of text.
- **Text inside a control with a fixed height**: The text is centered within the control's height, and the line height does not push the control to grow.
- **Text of different sizes on one line**: The baselines line up.
- **Rows of the same kind**: Start edges, baselines, and end edges line up with each other.
- **Spacing between siblings**: Siblings are spaced with `gap`, and no margin is added to each element.
- **Spacing between areas**: Spacing between areas uses one step of the spacing token across the screen.
- **Text and icon size**: No icon is taller than the line height of the adjacent text. Functional text is not smaller than 11px.
- **Depth**: A surface that sits flat has only a single 1px line, and a floating surface has only a single shadow. Do not use both together.
- **Radius**: The inner radius is not larger than the outer radius.
- **Primary action**: Each area has one primary `solid` button.
- **Empty, loading, and error states**: Each area that may lack data has these states.
- **Light and dark themes**: Readable in both themes. Changes with tokens alone, without a `dark:` variant.

#### `caustic check`

After you write code, run `npx @caustic-ui/cli check <files…>`. Fix every error. Read each warning, and either fix it or state why you keep it. Every problem reported comes with its rule name and a way to fix it.

Exit code 0 means pass. Exit code 1 means there is something to fix. Exit code 2 is an environment problem: the catalog or input could not be read. The check reads only code. Check alignment and spacing by eye, as the list above describes.

- `token-unknown-class`: A utility class that is not in the tokens
- `token-literal`: Hard-coded color or length values
- `token-dark-variant`: A `dark:` variant
- `component-unknown`: A component that does not exist
- `prop-unknown`, `prop-invalid-value`, `prop-deprecated`: A prop that does not exist, a value that is not accepted, a prop being removed
- `prop-missing-label`: A component that needs a label but has none
- `compose-outside-parent`: A part placed outside its parent
- `compose-reinvented`: A component that already exists but was rebuilt by hand
- `motion-literal`, `motion-overshoot`: A hard-coded duration or curve, an easing that overshoots outside `ease-spring-soft`
- `a11y-click-on-static`, `a11y-tabindex-positive`, `a11y-img-alt`, `a11y-aria-hidden-focusable`: A click handler on a plain element, a tabIndex above 0, an image without `alt`, `aria-hidden` on a focusable element
