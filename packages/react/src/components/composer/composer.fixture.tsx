import { Contrast, FileCode, Frame, Image, SwatchBook, WandSparkles } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { Chip } from '../chip/chip.tsx';
import { Button } from '../button/index.ts';
import { Composer } from './composer.tsx';

const noop = () => {};
const labels = {
  placeholder: 'Ask Caustic to design, refine or explain…', inputLabel: 'Message Caustic', sendLabel: 'Send', stopLabel: 'Stop',
  attachLabel: 'Add context', usageLabel: (p: number) => `Context ${p}%`,
};
const text = 'Add a saved-cards list above the form, max 3, with an "Add card" row';
const chips = (
  <>
    <Chip variant="surface" radius="sm" icon={<Frame />} onRemove={noop}>Checkout / iOS</Chip>
    <Chip variant="surface" radius="sm" icon={<SwatchBook />} onRemove={noop}>Theme · Lagoon</Chip>
    <Chip variant="surface" radius="sm" icon={<Image />} onRemove={noop}>ref-stripe.png</Chip>
  </>
);

export default defineFixture({
  id: 'composer',
  render: props => (
    <div className="w-600">
      <Composer {...labels} context={chips} defaultValue={text} modelLabel="Claude · Deep" usage={42} onAttach={noop} {...props} />
    </div>
  ),
  examples: {
    composer: () => (
      <div className="grid gap-14">
        <Composer {...labels} context={chips} defaultValue={text} modelLabel="Claude · Deep" usage={42} onAttach={noop} />
        <div className="flex flex-wrap gap-8">
          <Button variant="outline" size="sm" iconStart={<WandSparkles />}>Generate 3 hero variants</Button>
          <Button variant="outline" size="sm" iconStart={<Contrast />}>Audit contrast</Button>
          <Button variant="outline" size="sm" iconStart={<FileCode />}>Export to React</Button>
        </div>
      </div>
    ),
    // Optional parts that the default composition leaves out: the mode control, and the usage ring near the limit.
    'modes-and-limit': () => (
      <Composer {...labels} context={chips} defaultValue={text} modes={['Ask', 'Plan', 'Build']} modeLabel="Mode" defaultMode="Plan" modelLabel="Claude · Deep" usage={88} onAttach={noop} />
    ),
  },
});
