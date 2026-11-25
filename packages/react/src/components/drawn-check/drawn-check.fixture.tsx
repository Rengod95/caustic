import { defineFixture } from '../../lib/fixture.ts';
import { DrawnCheck } from './index.ts';

/** strokeWidth is a number in code and a string in the Playground. Anything that is not a positive number is 1.5. */
function strokeOf(value: unknown): number {
  const n = typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : Number.NaN;
  return Number.isFinite(n) && n > 0 ? n : 1.5;
}

export default defineFixture({
  id: 'drawn-check',
  render: props => (
    <div className="p-16 text-text">
      <DrawnCheck
        draw={props.draw === true || props.draw === 'true'}
        strokeWidth={strokeOf(props.strokeWidth)}
        className="size-icon-md"
      />
    </div>
  ),
  examples: {},
});
