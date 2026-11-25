import { defineFixture } from '../../lib/fixture.ts';
import { ShimmerText } from './index.ts';

export default defineFixture({
  id: 'shimmer-text',
  // active is the spec axis; the Playground passes it as a boolean or a string.
  render: props => (
    <div className="p-16 text-body">
      <ShimmerText active={props.active !== false && props.active !== 'false'}>Thinking</ShimmerText>
    </div>
  ),
  examples: {},
});
