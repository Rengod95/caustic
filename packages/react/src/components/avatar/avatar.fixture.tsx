import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Avatar } from './avatar.tsx';

export const fixture: Fixture = defineFixture({
  id: 'avatar',
  render: (props) => <Avatar name="Mina Kang" {...props} />,
  examples: {},
});
