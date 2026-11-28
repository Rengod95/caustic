import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Skeleton } from './skeleton.tsx';

export const fixture: Fixture = defineFixture({
  id: 'skeleton',
  // radius is the spec axis; the Playground drives it through props.
  render: (props) => (
    <div className="w-240">
      <Skeleton {...props} />
    </div>
  ),
  examples: {},
});
