# ScrollArea

> A scroll container with a thin themed scrollbar and an optional edge fade, keeping native scrolling.

- Import: `import { ScrollArea } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add scroll-area`
- Id: `scroll-area`, category structure
- Roles: `layout.container`
- Placement: start, end, inspector, card, transcript
- Also known as: scrollbar, overflow, scroll view, scroll container, scrollable

## When to use

- The parent sets the height (a flex child with min-height 0, or a fixed height); the area never picks one.
- Use viewportRef to auto-scroll a chat; the component never scrolls on its own.
- Often placed with [side-panel](side-panel.md), [table](table.md), [list](list.md), [code-diff](code-diff.md).

## When not to use

- Use [side-panel](side-panel.md) instead when you need a full panel with a header and a scrolling body.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `scrollbar`: hover*, always.
- `orientation`: vertical*, horizontal, both. Which axes scroll; the others are overflow hidden. vertical for lists, trees, logs and chat; horizontal for one row of tokens or chips; both only for a grid that scrolls on two axes.
- `fade`: true, false*.

## Props of `ScrollArea`

- `children`: `ReactNode`. Scrolled content.
- `label`: `string`. Accessible name for the scrolling region. When given, the viewport is role="region" with this aria-label while it overflows. Supplied by the app so it can be translated. Provide it whenever the area is a primary reading surface (chat, layer tree, token list).
- `viewportRef`: `Ref<HTMLDivElement>`. Ref to the scrolling element, for scroll-to-bottom and measuring.

## Events

- `onScroll(UIEvent<HTMLDivElement, UIEvent>)`: the viewport scrolls (native scroll event, unthrottled)

## Keyboard

- `ArrowDown`: scroll down by the native line step (focused viewport, vertical axis)
- `ArrowUp`: scroll up
- `PageDown`: scroll down by one viewport
- `PageUp`: scroll up by one viewport
- `Home`: scroll to the start
- `End`: scroll to the end
- `ArrowRight / ArrowLeft`: scroll horizontally when orientation includes horizontal

## Pointer and motion

- wheel, trackpad and touch scroll natively; the component never intercepts or re-dispatches them
- the thumb is draggable with the native scrollbar
- overscroll is contained so a scrolled-to-end panel does not scroll the page behind it
- scroll-behavior is auto: keyboard scrolling is immediate; reduced motion needs no extra handling

## Accessibility

- A scrollable region must be reachable by keyboard (axe scrollable-region-focusable): the viewport takes tabIndex 0 only while content overflows, and drops it when everything fits so it does not add an empty tab stop.
- role="region" needs an accessible name; it is applied only when label is given. Areas that already sit inside a labelled landmark (a SidePanel body) and are not the main reading surface can omit label, in which case the viewport keeps tabIndex 0 but no region role.
- Native scrollbars keep platform behaviour for drag, click-to-page and assistive input; the component paints only colour and width through tokens.
- The edge fade is decorative and must not hide the last item: the faded band is 24px and the content keeps its own end padding.

## Example

Vertical:

```tsx
const rows = Array.from({ length: 20 }, (_, i) => `Layer ${i + 1}`);

const tokens = Array.from({ length: 30 }, (_, i) => `color.text.${(i + 1) * 10}`);

function Frame(props: ScrollAreaProps) {
  const horizontal = props.orientation === 'horizontal';
  return (
    <div className="h-160 w-240 rounded-md bg-surface">
      <ScrollArea {...props}>
        {horizontal ? (
          <div className="flex items-center gap-8 whitespace-nowrap px-12 py-12 font-ui text-body font-medium text-text">
            {tokens.map((t) => (
              <span key={t} className="flex-none rounded-sm bg-surface-muted px-8 py-4">
                {t}
              </span>
            ))}
          </div>
        ) : (
          <div className="grid">
            {rows.map((r) => (
              <div key={r} className="px-12 py-6 font-ui text-body font-medium text-text">
                {r}
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}

<Frame scrollbar="always" fade label="Layers" />
```

## Related

Used by [side-panel](side-panel.md).

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
