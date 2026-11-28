import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { AngleDial } from './angle-dial.tsx';

const fixture: Fixture = defineFixture({
  id: 'angle-dial',
  render: props => <AngleDial label="Angle" valueText={d => `${d} degrees`} defaultValue={90} {...props} />,
  examples: {},
});
export default fixture;
