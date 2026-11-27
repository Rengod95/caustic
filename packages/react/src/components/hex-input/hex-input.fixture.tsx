import { defineFixture } from '../../lib/fixture.ts';
import { HexInput } from './hex-input.tsx';

export default defineFixture({
  id: 'hex-input',
  render: props => <div className="w-200"><HexInput aria-label="Hex" defaultValue="E2763F" mixedLabel="Mixed" {...props} /></div>,
  examples: {
    // The hex field at rest, bound to a token, mixed, invalid and disabled.
    states: () => (
      <div className="grid w-200 gap-6">
        <HexInput aria-label="Fill" defaultValue="E2763F" />
        <HexInput aria-label="Stroke" token="accent/solid" />
        <HexInput aria-label="Shadow" mixed mixedLabel="Mixed" />
        <HexInput aria-label="Border" defaultValue="E2763" invalid />
        <HexInput aria-label="Disabled" defaultValue="5F4994" disabled />
      </div>
    ),
  },
});
