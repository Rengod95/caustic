import { Frame, Image, ShieldCheck } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { Chip } from '../chip/chip.tsx';
import { Composer, ComposerChip } from './composer.tsx';

const noop = () => {};
const labels = { inputLabel: 'Message', sendLabel: 'Send', stopLabel: 'Stop', attachLabel: 'Add context' };
const text = 'Add a saved-cards list above the form, max 3, with an "Add card" row';
const context = (
  <>
    <Chip size="xs" variant="outline" icon={<Frame />} onRemove={noop}>Checkout / iOS</Chip>
    <Chip size="xs" variant="outline" icon={<Image />} onRemove={noop}>ref-stripe.png</Chip>
  </>
);
const actions = <ComposerChip iconStart={<ShieldCheck />}>Ask</ComposerChip>;
const controls = (
  <>
    <ComposerChip>Claude Sonnet</ComposerChip>
    <ComposerChip>High</ComposerChip>
  </>
);

export default defineFixture({
  id: 'composer',
  render: props => (
    <div className="w-600 max-w-full">
      <Composer {...labels} context={context} actions={actions} controls={controls} defaultValue={text} onAttach={noop} {...props} />
    </div>
  ),
  examples: {
    states: () => (
      <div className="grid w-600 max-w-full gap-16">
        <Composer {...labels} onAttach={noop} actions={actions} controls={controls} />
        <Composer {...labels} onAttach={noop} actions={actions} controls={controls} defaultValue={text} running />
        <Composer {...labels} onAttach={noop} actions={actions} controls={controls} defaultValue={text} running stopping />
        <Composer {...labels} onAttach={noop} disabled placeholder="Connecting to the engine" notice="This conversation ended." />
      </div>
    ),
  },
});
