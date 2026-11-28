import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { CanvasRuler, type CanvasRulerProps } from './canvas-ruler.tsx';

const h = Array.from({ length: 9 }, (_, i) => ({ at: 80 + i * 100, label: String(i * 100) }));
const v = Array.from({ length: 4 }, (_, i) => ({ at: 60 + i * 100, label: String(i * 100) }));

const fixture: Fixture = defineFixture({
  id: 'canvas-ruler',
  // The strips are absolutely placed by the canvas host; the frame stands in for it.
  frame: children => <div className="relative h-160 w-384 overflow-hidden rounded-md bg-bg-sunken">{children}</div>,
  render: props => {
    const p = props as CanvasRulerProps;
    if (p.orientation === 'corner') return <CanvasRuler {...p} />;
    const vertical = p.orientation === 'vertical';
    return <CanvasRuler marks={vertical ? v : h} band={vertical ? { start: 168, size: 44, startLabel: '108', endLabel: '152' } : { start: 338, size: 180, startLabel: '258', endLabel: '438' }} {...p} />;
  },
  examples: {},
});
export default fixture;
