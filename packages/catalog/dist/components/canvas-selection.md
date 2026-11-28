# CanvasSelection

> The rects a person puts on the canvas: selection with handles, hover ring, marquee and shape being drawn.

- Import: `import { CanvasSelection, CanvasSelectionLabel } from '@caustic/react';`
- Copy the source instead: `npx @caustic/cli add canvas-selection`
- Id: `canvas-selection`, category canvas
- Roles: `canvas.annotation`, also fits `canvas.control`
- Placement: canvas
- Also known as: bounding box, transform handles, marquee, rubber band, hover outline, resize handles, size chip

## When to use

- Positions are px from a positioned host; give the host an explicit size, since every overlay is absolute.
- Often placed with [floating-bar](floating-bar.md), [canvas-guide](canvas-guide.md), [canvas-ruler](canvas-ruler.md).

## When not to use

- No closer alternative is listed.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `mode`: select*, hover, marquee, draw. select = outline, handles, label; hover = ring only; marquee = dashed selection rectangle; draw = dashed ghost of a shape being created.
- `variant`: outline*, soft, solid, ghost. outline = line only (the select and hover default); soft = line + canvas.marquee tint (the marquee and draw default); solid = 2px line; ghost = no line (handles only; the tint only for marquee and draw).
- `radius`: none, xs, sm, md, lg, xl, full. Root corner radius by radius token; 2xs (the default) keeps each mode its own corners (marquee square, the others 2xs).
- `size`: xs, sm, md*, lg.

## Props of `CanvasSelection`

- `children`: `ReactNode`. A custom label part (CanvasSelectionLabel with its own variant, radius or shadow), drawn in place of the chip. Not in hover.
- `dragging`: `boolean`, default `false`. A handle is being dragged: the size chip stays visible and the handles keep the pressed state.
- `handles`: `'all' | 'corners' | 'none'`, default `all`. Which resize handles (select only): all eight, the four corners, or none (a locked object).
- `label`: `ReactNode`. Size chip text, e.g. "180 × 44" (select, marquee, draw). Omit to hide it.
- `objectRadius`: `number`. Corner radius of the hovered or selected object in px (the hover ring follows it). Wins over radius.
- `rect`: `OverlayRect`. The object (or dragged rectangle) bounds in px from the canvas host origin. Applied as CSS custom properties.
- `rotate`: `boolean`, default `false`. Show the rotate handle above the top edge (select only).

## Events

- `onHandlePointerDown({ handle: CanvasSelectionHandleName; event: PointerEvent<Element>; })`: a handle is pressed; the canvas host starts the resize or rotate gesture

## Keyboard

- `Escape`: cancel a marquee or draw drag (the canvas host handles it; see Kbd)
- `Shift`: constrain to a square while drawing
- `Alt`: draw from the center

## Pointer and motion

- drag on empty canvas draws the marquee; release selects the objects it touches
- with a shape tool, drag draws the ghost (mode draw); release creates the shape
- pressing a corner or edge handle starts a resize; Shift keeps the aspect ratio and Alt resizes from the center (see Kbd)
- pressing the rotate handle starts a rotation; the box and size chip follow
- the outline, hover ring, marquee and ghost never take the pointer (pointer-events none)

## Accessibility

- Drawn by the canvas for pointer use: aria-hidden, not focusable. Keyboard equivalents (arrow nudge, resize, rotate) are canvas commands, not part of this overlay.
- The size chip is decorative: the same numbers are in the inspector.
- Contrast: canvas.selection on bg.canvas and canvas.artboard passes 3:1; canvas.handle against canvas.selection passes 3:1.
- Hit size: the handles are 7px, below the 24px default, and the minimum hit size is also 7px. The canvas host should enlarge the pointer target (transparent hit area) without changing the drawing.

## Example

Overlay set:

```tsx
const marksH = Array.from({ length: 9 }, (_, i) => ({ at: 80 + i * 100, label: String(i * 100) }));

const marksV = Array.from({ length: 4 }, (_, i) => ({ at: 60 + i * 100, label: String(i * 100) }));

const at = (x: number, y: number) => cssVars({ '--x': `${x}px`, '--y': `${y}px` });

<div className="canvas-grid relative h-420 w-848 overflow-hidden rounded-md">
  <CanvasRuler orientation="corner" />
  <CanvasRuler orientation="horizontal" marks={marksH} band={{ start: 338, size: 180, startLabel: '258', endLabel: '438' }} />
  <CanvasRuler orientation="vertical" marks={marksV} band={{ start: 168, size: 44, startLabel: '108', endLabel: '152' }} />
  <CanvasGuide kind="user" orientation="vertical" rect={{ left: 600, top: 20, bottom: 0 }} />
  <FrameLabel kind="artboard" name="Checkout / Desktop" dimensions="960 × 600" rect={{ left: 100, top: 46 }} />
  {/* The artboard sheet is user content: a plain box with the artboard fill and shadow. */}
  <div className="absolute rounded-xs bg-canvas-artboard shadow-artboard" style={{ left: 100, top: 64, width: 560, height: 300 }} />
  <CanvasSelection mode="hover" objectRadius={14} rect={{ left: 128, top: 168, width: 210, height: 150 }} />
  <CanvasSelection handles="all" rotate label="180 × 44" rect={{ left: 338, top: 168, width: 180, height: 44 }} />
  <CanvasGuide kind="smart" orientation="horizontal" rect={{ left: 128, top: 168, width: 400 }} />
  <CanvasGuide kind="snap" rect={{ left: 338, top: 168 }} />
  <CanvasGuide kind="snap" rect={{ left: 128, top: 168 }} />
  <CanvasGuide kind="measure" orientation="horizontal" rect={{ left: 518, top: 190, width: 142 }}>142</CanvasGuide>
  <CanvasGuide kind="measure" orientation="vertical" rect={{ left: 428, top: 64, height: 104 }}>104</CanvasGuide>
  <div className="absolute top-(--y) left-(--x) z-10" style={at(452, 112)}>
    <FloatingBar label="Selection actions" size="sm">
      <Button variant="outline" radius="full" size="xs" iconStart={<WandSparkles />} className="mr-2">Ask agent</Button>
      <FloatingBarSeparator />
      <FloatingBarItem aria-label="Create component" icon={<Component />} />
      <FloatingBarItem aria-label="Auto layout" icon={<LayoutPanelLeft />} />
      <FloatingBarItem aria-label="More" icon={<Ellipsis />} />
    </FloatingBar>
  </div>
  <CanvasSelection mode="marquee" rect={{ left: 700, top: 250, width: 120, height: 90 }} />
  <CanvasSelection mode="draw" label="150 × 96" rect={{ left: 720, top: 84, width: 150, height: 96 }} />
  <div className="absolute top-34 right-14 z-20">
    <NumberStepper variant="solid" size="xs" defaultValue={100} min={10} max={800} step={10} parse={parsePercent} formatValue={formatPercent} aria-label="Zoom" decrementLabel="Zoom out" incrementLabel="Zoom in" />
  </div>
  <div className="pointer-events-none absolute inset-x-0 bottom-14 z-20 flex justify-center">
    <div className="flex h-control-md items-center gap-12 rounded-md bg-surface-raised px-10 text-small whitespace-nowrap text-text-secondary shadow-md">
      {[['⇧', 'constrain'], ['⌥', 'from center'], ['esc', 'cancel']].map(([key, label]) => (
        <span key={key} className="inline-flex items-center gap-4"><Kbd>{key}</Kbd>{label}</span>
      ))}
    </div>
  </div>
</div>
```

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
