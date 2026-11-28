import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Skeleton, type SkeletonProps } from './skeleton.tsx';

const fixture: Fixture = defineFixture({
  id: 'skeleton',
  // radius is the spec axis; the Playground drives it through props.
  render: props => <div className="w-240"><Skeleton {...(props as SkeletonProps)} /></div>,
  examples: {},
});
export default fixture;
