import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { AliasChain, type AliasChainProps } from './alias-chain.tsx';

const fixture: Fixture = defineFixture({
  id: 'alias-chain',
  render: props => <AliasChain aria-label="Alias chain for button/bg" items={['button/bg', 'accent/solid', 'lagoon/600']} {...(props as Partial<AliasChainProps>)} />,
  examples: {},
});
export default fixture;
