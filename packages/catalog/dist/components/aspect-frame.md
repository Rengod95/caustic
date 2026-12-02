# AspectFrame

> Lock media, video or preview surfaces to a fixed aspect ratio with an optional sunken double-bezel frame and corner overlays.

- Import: `import { AspectFrame, AspectFrameOverlay } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add aspect-frame`
- Id: `aspect-frame`, category structure
- Roles: `layout.container`, also fits `layout.structure`
- Placement: card, page, stage
- Also known as: aspect ratio, media frame, thumbnail, video container, bezel, overlay

## When to use

- Enable framed to wrap the viewport in a recessed 4px double-bezel tray with concentric inner corners.
- Use fit="contain" for diagrams, charts or artwork that must never crop at the edges.
- Place badges, duration pills or action triggers inside AspectFrameOverlay so they anchor cleanly inside the media bounds.
- Often placed with [card](card.md), [badge](badge.md), [button](button.md), [bento-grid](bento-grid.md).

## When not to use

- Use [card](card.md) instead when grouping titled text content and actions rather than a ratio-locked media surface.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `ratio`: 16/9*, 4/3, 1/1, 3/2, 21/9. Locks the container height to the requested width-to-height proportion.
- `fit`: cover*, contain. Switches direct media children between full-bleed cover cropping and uncropped contain fitting.
- `radius`: none, sm, md, lg*, xl. Controls the outer corner radius, stepping inner corners down one notch when framed.
- `framed`: false*, true. Adds a recessed 4px outer tray and 1px subtle border around the media viewport.

On `AspectFrameOverlay`:
- `placement`: top-start, top-end, bottom-start*, bottom-end, center. Positions AspectFrameOverlay at one of four corners or centered over the frame.

## Props of `AspectFrame`

- `children`: `ReactNode`. Direct media element (img, video, svg, canvas) and optional AspectFrameOverlay slots.

## Parts

- `AspectFrameOverlay` (inside `AspectFrame`). Positioned overlay slot anchored to a corner or the center of an AspectFrame. Props: `placement`.

## Accessibility

- Provide meaningful alt text on child img elements or mark decorative media aria-hidden.
- Ensure controls or labels placed inside AspectFrameOverlay maintain contrast over the underlying media.

## Example

FramedAndRatios:

```tsx
function PreviewArtwork() {
  return (
    <svg viewBox="0 0 640 360" aria-hidden className="bg-surface-muted text-border-strong">
      <rect x="48" y="48" width="224" height="144" rx="12" className="fill-surface" />
      <rect x="296" y="48" width="296" height="64" rx="12" className="fill-surface" />
      <rect x="296" y="128" width="296" height="184" rx="12" className="fill-surface" />
      <rect x="48" y="216" width="224" height="96" rx="12" className="fill-surface" />
    </svg>
  );
}

<div className="grid w-full grid-cols-1 gap-16 min-[640px]:grid-cols-2">
  <AspectFrame ratio="4/3" framed>
    <PreviewArtwork />
    <AspectFrameOverlay placement="top-start">
      <Badge variant="soft">4:3 framed</Badge>
    </AspectFrameOverlay>
  </AspectFrame>
  <AspectFrame ratio="1/1" fit="contain" radius="xl" framed>
    <PreviewArtwork />
    <AspectFrameOverlay placement="center">
      <Badge variant="solid">1:1 contain</Badge>
    </AspectFrameOverlay>
  </AspectFrame>
</div>
```

## What to check

- Place each part inside its parent: `AspectFrameOverlay` in `AspectFrame`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
