import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Avatar } from './avatar.tsx';

const fixture: Fixture = defineFixture({ id: 'avatar', render: props => <Avatar name="Mina Kang" {...props} />, examples: {} });
export default fixture;
