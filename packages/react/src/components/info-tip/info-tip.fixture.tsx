import { defineFixture } from '../../lib/fixture.ts';
import { InfoTip } from './info-tip.tsx';

const DEFAULT_TEXT = ['Saves the draft every few seconds.', 'Unsaved changes stay on this device.'];

/** The harness passes text for a case; with none (or a non-text value), the fixture shows two lines. */
function textOf(value: unknown): string | readonly string[] {
  if (typeof value === 'string') return value;
  const lines = Array.isArray(value) ? value.filter((line): line is string => typeof line === 'string') : [];
  return lines.length > 0 ? lines : DEFAULT_TEXT;
}

export default defineFixture({
  id: 'info-tip',
  render: props => <InfoTip {...props} text={textOf(props.text)} />,
  examples: {
    'info-tips': () => (
      <div className="grid justify-items-start gap-gap-md text-body text-text">
        <span className="inline-flex items-center gap-gap-xs">
          Auto-save
          <InfoTip text="Saves the draft every few seconds." />
        </span>
        <span className="inline-flex items-center gap-gap-xs">
          Sync scope
          <InfoTip text={['Applies to every open window.', 'Local files stay on this device.']} label="About sync scope" />
        </span>
      </div>
    ),
  },
});
