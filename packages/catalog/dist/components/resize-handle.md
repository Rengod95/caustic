# ResizeHandle

> A draggable, keyboard-operable divider that sets the size of the panel next to it.

- Import: `import { ResizeHandle } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add resize-handle`
- Id: `resize-handle`, category structure
- Roles: `layout.structure`
- Placement: start, end, stage
- Also known as: splitter, gutter, sash, pane resizer, drag handle, split view

## When to use

- You position it on the panel edge; it only sets the size, cursor, hit strip and line.
- Give it a label naming the panel it resizes, and a resetValue for double-click reset.
- Often placed with [side-panel](side-panel.md).

## When not to use

- Use [separator](separator.md) instead when the line only divides and is never dragged.
- Use [side-panel](side-panel.md) instead when you need a whole resizable panel; it already includes the handle.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `orientation`: vertical*, horizontal. Orientation of the bar itself (the aria-orientation value). vertical: a vertical bar that resizes a width. horizontal: a horizontal bar that resizes a height.
- `disabled`: false*, true.

## Props of `ResizeHandle`

- `controls`: `string`. id of the panel being resized (aria-controls).
- `defaultValue`: `number`. Uncontrolled initial size in px. Defaults to min when omitted.
- `formatValueText`: `((value: number) => string)`. Builds aria-valuetext from the size (for example the size followed by a translated unit). When not supplied, no aria-valuetext is emitted and aria-valuenow alone describes the value; the component owns no built-in text.
- `label`: `string`, required. Accessible name (aria-label), for example "Navigation panel width". Required, and supplied by the app so it can be translated.
- `largeStep`: `number`, default `32`. Step in px when Shift is held with an arrow key.
- `max`: `number`, required. Highest allowed size in px (aria-valuemax).
- `min`: `number`, required. Lowest allowed size in px (aria-valuemin).
- `resetValue`: `number`. Size to return to on double-click. When omitted, double-click does nothing.
- `reverse`: `boolean`, default `false`. The panel grows toward the handle instead of away from it, so the direction flips: for a right-hand panel (handle on its left edge) dragging or pressing left grows it. Vertical: ArrowLeft / drag left grows. Horizontal: ArrowUp / drag up grows.
- `step`: `number`, default `8`. Arrow-key step in px.
- `value`: `number`. Controlled size in px.

## Events

- `onResizeEnd(number)`: a pointer drag ends or is cancelled; the payload is the final size (the start size when cancelled)
- `onResizeStart(number)`: a pointer drag begins; the payload is the size at that moment
- `onValueChange(number)`: a drag step, an arrow / Home / End key or a double-click changes the size. The payload is the new clamped, rounded size in px. It is not fired when the size does not change.

## Keyboard

- `ArrowRight`: vertical: grow by step (shrink when reverse)
- `ArrowLeft`: vertical: shrink by step (grow when reverse)
- `ArrowDown`: horizontal: grow by step (shrink when reverse)
- `ArrowUp`: horizontal: shrink by step (grow when reverse)
- `Shift+Arrow`: the same, by largeStep
- `Home`: set to min
- `End`: set to max

## Pointer and motion

- pressing the primary button starts a drag with pointer capture; the size follows the pointer as start size plus the pointer travel along the axis (sign flipped by reverse), clamped to min and max
- releasing ends the drag; a cancelled drag (pointercancel, Escape) restores the start size
- double-click sets resetValue when given
- non-primary buttons do nothing; text selection is suppressed while dragging
- the line transition uses duration-quick; reduced motion shows it without fading

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Follows the WAI-ARIA window splitter pattern: a focusable separator whose aria-valuenow is the controlled size, with aria-valuemin / aria-valuemax and aria-controls pointing at the panel. Studio needs no collapse-on-Enter on the handle; collapse is the panel's job.
- Dragging has two non-drag alternatives (WCAG 2.5.7): the arrow, Home and End keys, and double-click reset.
- The hit strip is 8px thick, below the 24px target. The keyboard alternative and the fact that the strip is a long edge target are the argument for the exception; see the open question.
- aria-valuetext is emitted only when the app supplies formatValueText (so any unit text is translated by the app); otherwise aria-valuenow alone carries the value and the component owns no built-in text.

## Example

Edges:

```tsx
const toFormatter = (f: Props['formatValueText']): ResizeHandleProps['formatValueText'] =>
  typeof f === 'string' ? (value: number) => f.replaceAll('{value}', String(value)) : f;

function Stage({ frameClass, ...p }: Props & { frameClass?: string }) {
  const horizontal = p.orientation === 'horizontal';
  const min = p.min ?? (horizontal ? 120 : 240);
  const max = p.max ?? (horizontal ? 400 : 480);
  const [size, setSize] = useState(p.value ?? p.defaultValue ?? min);
  const shown = Math.min(max, Math.max(min, p.value ?? size));
  const { formatValueText, className: handleClass, onValueChange, ...rest } = p;
  const reverse = p.reverse === true;
  const panel = horizontal
    ? `absolute inset-x-0 ${reverse ? 'bottom-0' : 'top-0'} bg-surface`
    : `absolute inset-y-0 ${reverse ? 'right-0' : 'left-0'} bg-surface`;
  const panelSize: CSSProperties = horizontal ? { height: shown } : { width: shown };
  const handleStyle: CSSProperties = horizontal
    ? {
        [reverse ? 'bottom' : 'top']: shown,
        marginTop: reverse ? 0 : -4,
        marginBottom: reverse ? -4 : 0,
      }
    : {
        [reverse ? 'right' : 'left']: shown,
        marginLeft: reverse ? 0 : -4,
        marginRight: reverse ? -4 : 0,
      };
  return (
    <div
      className={`relative overflow-hidden rounded-md bg-bg-sunken max-w-full ${horizontal ? 'h-224 w-320' : 'h-200 w-512'} ${frameClass ?? ''}`}
    >
      <div className={panel} style={panelSize} />
      <ResizeHandle
        min={min}
        max={max}
        label={horizontal ? 'Panel height' : 'Panel width'}
        {...rest}
        value={shown}
        onValueChange={(v) => {
          setSize(v);
          onValueChange?.(v);
        }}
        formatValueText={toFormatter(formatValueText)}
        className={`absolute ${horizontal ? 'inset-x-0' : 'inset-y-0'} ${handleClass ?? ''}`}
        style={handleStyle}
      />
    </div>
  );
}

<div className="flex flex-wrap items-start gap-24">
  <Stage defaultValue={320} className="*:bg-surface-inverse" />
  <Stage
    orientation="horizontal"
    min={80}
    max={180}
    defaultValue={120}
    className="shadow-focus"
  />
</div>
```

## Related

Used by [resizable-split](resizable-split.md), [side-panel](side-panel.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
