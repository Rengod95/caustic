import { FileText, Frame, ShieldCheck } from '../../icons/index.ts';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Chip } from '../chip/chip.tsx';
import { Composer, ComposerChip, ComposerImage } from './composer.tsx';

const noop = () => {};
const labels = {
  inputLabel: 'Message',
  sendLabel: 'Send',
  stopLabel: 'Stop',
  attachLabel: 'Add context',
};
const text = 'Add a saved-cards list above the form, max 3, with an "Add card" row';
const photo = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7aa2f7"/><stop offset="1" stop-color="#bb9af7"/></linearGradient></defs><rect width="160" height="160" fill="url(#g)"/><circle cx="56" cy="62" r="18" fill="#fff" fill-opacity=".8"/><path d="M0 130 50 90l40 34 30-24 40 36v30H0z" fill="#1a1b26" fill-opacity=".45"/></svg>')}`;
const context = (
  <>
    <ComposerImage src={photo} alt="ref-pricing.png" onRemove={noop} />
    <ComposerImage src={photo} alt="checkout-mobile.png" onRemove={noop} />
    <Chip size="sm" variant="outline" radius="lg" icon={<Frame />} onRemove={noop}>
      Checkout / Mobile
    </Chip>
    <Chip size="sm" variant="outline" radius="lg" icon={<FileText />} onRemove={noop}>
      requirements.pdf
    </Chip>
  </>
);
const actions = <ComposerChip iconStart={<ShieldCheck />}>Ask</ComposerChip>;
const controls = (
  <>
    <ComposerChip>Model A</ComposerChip>
    <ComposerChip>High</ComposerChip>
  </>
);

export const fixture: Fixture = defineFixture({
  id: 'composer',
  render: (props) => (
    <div className="w-600 max-w-full">
      <Composer
        {...labels}
        context={context}
        actions={actions}
        controls={controls}
        defaultValue={text}
        onAttach={noop}
        {...props}
      />
    </div>
  ),
  examples: {
    states: () => (
      <div className="grid w-600 max-w-full gap-16">
        <Composer {...labels} onAttach={noop} actions={actions} controls={controls} />
        <Composer
          {...labels}
          onAttach={noop}
          actions={actions}
          controls={controls}
          defaultValue={text}
          running
        />
        <Composer
          {...labels}
          onAttach={noop}
          actions={actions}
          controls={controls}
          defaultValue={text}
          running
          stopping
        />
        <Composer
          {...labels}
          onAttach={noop}
          disabled
          placeholder="Connecting to the engine"
          notice="This conversation ended."
        />
      </div>
    ),
    attachments: () => (
      <div className="w-600 max-w-full">
        <Composer
          {...labels}
          context={context}
          actions={actions}
          controls={controls}
          defaultValue={text}
          running
          onAttach={noop}
        />
      </div>
    ),
  },
});
