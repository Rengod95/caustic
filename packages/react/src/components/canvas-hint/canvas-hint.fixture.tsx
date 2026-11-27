import { defineFixture } from '../../lib/fixture.ts';
import { CanvasHint, CanvasHintItem } from './canvas-hint.tsx';

export default defineFixture({
  id: 'canvas-hint',
  // The canvas host centers the strip near the bottom edge; the frame stands in for it.
  frame: children => <div className="flex h-96 w-480 max-w-full items-end justify-center rounded-md bg-bg-sunken pb-14">{children}</div>,
  render: props => (
    <CanvasHint {...props}>
      <CanvasHintItem keys="⇧">constrain</CanvasHintItem>
      <CanvasHintItem keys="⌥">from center</CanvasHintItem>
      <CanvasHintItem keys="esc">cancel</CanvasHintItem>
    </CanvasHint>
  ),
  examples: {},
});
