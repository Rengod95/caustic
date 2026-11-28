import { Component, Ellipsis, LayoutPanelLeft, WandSparkles } from '../../icons/index.ts';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Button } from '../button/index.ts';
import { Kbd } from '../kbd/index.ts';
import { CanvasGuide } from '../canvas-guide/index.ts';
import { CanvasRuler } from '../canvas-ruler/index.ts';
import { NumberStepper } from '../number-stepper/index.ts';
import { formatPercent, parsePercent } from '../number-stepper/percent-format.ts';
import { FloatingBar, FloatingBarItem, FloatingBarSeparator } from '../floating-bar/index.ts';
import { FrameLabel } from '../frame-label/index.ts';
import { CanvasSelection } from './canvas-selection.tsx';
import { cssVars } from '../../lib/css-vars.ts';

const marksH = Array.from({ length: 9 }, (_, i) => ({ at: 80 + i * 100, label: String(i * 100) }));
const marksV = Array.from({ length: 4 }, (_, i) => ({ at: 60 + i * 100, label: String(i * 100) }));
const at = (x: number, y: number) => cssVars({ '--x': `${x}px`, '--y': `${y}px` });

export const fixture: Fixture = defineFixture({
  id: 'canvas-selection',
  // The canvas host positions the overlay; the frame stands in for it.
  frame: (children) => (
    <div className="relative h-128 w-256 overflow-hidden rounded-md bg-bg-sunken">{children}</div>
  ),
  render: (props) => (
    <CanvasSelection
      rect={{ left: 40, top: 30, width: 180, height: 44 }}
      label="180 × 44"
      {...props}
    />
  ),
  examples: {
    // The canvas host is scaffolding (like a frame): a positioned box over the canvas grid. Every child is absolutely
    // placed, so the host needs its own width: 848 (the recorded example width). Without it the host collapsed to 0px
    // wide in any shrink-to-fit parent (the review page's grid with justify-items-start) and the example disappeared.
    'overlay-set': () => (
      <div className="canvas-grid relative h-420 w-848 overflow-hidden rounded-md">
        <CanvasRuler orientation="corner" />
        <CanvasRuler
          orientation="horizontal"
          marks={marksH}
          band={{ start: 338, size: 180, startLabel: '258', endLabel: '438' }}
        />
        <CanvasRuler
          orientation="vertical"
          marks={marksV}
          band={{ start: 168, size: 44, startLabel: '108', endLabel: '152' }}
        />
        <CanvasGuide kind="user" orientation="vertical" rect={{ left: 600, top: 20, bottom: 0 }} />
        <FrameLabel
          kind="artboard"
          name="Checkout / Desktop"
          dimensions="960 × 600"
          rect={{ left: 100, top: 46 }}
        />
        {/* The artboard sheet is user content: a plain box with the artboard fill and shadow. */}
        <div
          className="absolute rounded-xs bg-canvas-artboard shadow-artboard"
          style={{ left: 100, top: 64, width: 560, height: 300 }}
        />
        <CanvasSelection
          mode="hover"
          objectRadius={14}
          rect={{ left: 128, top: 168, width: 210, height: 150 }}
        />
        <CanvasSelection
          handles="all"
          rotate
          label="180 × 44"
          rect={{ left: 338, top: 168, width: 180, height: 44 }}
        />
        <CanvasGuide
          kind="smart"
          orientation="horizontal"
          rect={{ left: 128, top: 168, width: 400 }}
        />
        <CanvasGuide kind="snap" rect={{ left: 338, top: 168 }} />
        <CanvasGuide kind="snap" rect={{ left: 128, top: 168 }} />
        <CanvasGuide
          kind="measure"
          orientation="horizontal"
          rect={{ left: 518, top: 190, width: 142 }}
        >
          142
        </CanvasGuide>
        <CanvasGuide
          kind="measure"
          orientation="vertical"
          rect={{ left: 428, top: 64, height: 104 }}
        >
          104
        </CanvasGuide>
        <div className="absolute top-(--y) left-(--x) z-10" style={at(452, 112)}>
          <FloatingBar label="Selection actions" size="sm">
            <Button
              variant="outline"
              radius="full"
              size="xs"
              iconStart={<WandSparkles />}
              className="mr-2"
            >
              Ask agent
            </Button>
            <FloatingBarSeparator />
            <FloatingBarItem aria-label="Create component" icon={<Component />} />
            <FloatingBarItem aria-label="Auto layout" icon={<LayoutPanelLeft />} />
            <FloatingBarItem aria-label="More" icon={<Ellipsis />} />
          </FloatingBar>
        </div>
        <CanvasSelection mode="marquee" rect={{ left: 700, top: 250, width: 120, height: 90 }} />
        <CanvasSelection
          mode="draw"
          label="150 × 96"
          rect={{ left: 720, top: 84, width: 150, height: 96 }}
        />
        <div className="absolute top-34 right-14 z-20">
          <NumberStepper
            variant="solid"
            size="xs"
            defaultValue={100}
            min={10}
            max={800}
            step={10}
            parse={parsePercent}
            formatValue={formatPercent}
            aria-label="Zoom"
            decrementLabel="Zoom out"
            incrementLabel="Zoom in"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-14 z-20 flex justify-center">
          <div className="flex h-control-md items-center gap-12 rounded-md bg-surface-raised px-10 text-small whitespace-nowrap text-text-secondary shadow-md">
            {[
              ['⇧', 'constrain'],
              ['⌥', 'from center'],
              ['esc', 'cancel'],
            ].map(([key, label]) => (
              <span key={key} className="inline-flex items-center gap-4">
                <Kbd>{key}</Kbd>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
  },
});
