import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Stepper, type StepperProps } from './stepper.tsx';

const horizontal = [
  { label: 'Brief', description: 'Done' },
  { label: 'Theme', description: 'Harbor' },
  { label: 'Screens', description: 'In progress' },
  { label: 'Review', description: 'Next' },
];
const vertical = [
  { label: 'Connect a provider', description: 'Provider connected.' },
  {
    label: 'Pick a starting theme',
    description: 'Choose from 128 themes or generate one from a prompt.',
  },
  {
    label: 'Describe your first screen',
    description: 'The agent drafts it; you review every change.',
  },
];
const sizes = ['xs', 'sm', 'md', 'lg'] as const;

export const fixture: Fixture = defineFixture({
  id: 'stepper',
  render: (props) => {
    const p: Partial<StepperProps> = props;
    return p.orientation === 'vertical' ? (
      <Stepper value={2} steps={vertical} {...p} />
    ) : (
      <Stepper value={3} steps={horizontal} {...p} />
    );
  },
  examples: {
    stepper: () => (
      <>
        <Stepper value={3} steps={horizontal} />
        <Stepper orientation="vertical" value={2} steps={vertical} />
      </>
    ),
    // Each size steps the rail, marks, spacing and name type.
    'stepper-sizes': () => (
      <div className="grid gap-24">
        {sizes.map((size) => (
          <Stepper key={size} size={size} value={3} steps={horizontal} />
        ))}
        <div className="flex flex-wrap items-start gap-32">
          {sizes.map((size) => (
            <Stepper
              key={size}
              size={size}
              orientation="vertical"
              value={2}
              steps={vertical.slice(0, 2)}
              className="w-240"
            />
          ))}
        </div>
      </div>
    ),
    // stepGap spaces the steps of a column (or the columns of a row).
    'stepper-gap': () => (
      <div className="flex flex-wrap items-start gap-32">
        {(['none', 'sm', 'lg'] as const).map((gap) => (
          <Stepper
            key={gap}
            orientation="vertical"
            stepGap={gap}
            value={2}
            steps={vertical}
            className="w-240"
          />
        ))}
      </div>
    ),
  },
});
