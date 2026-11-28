import { SquareStack } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { ColorWell } from '../color-well/color-well.tsx';
import { NumberField } from '../number-field/number-field.tsx';
import { StackRow } from './stack-row.tsx';

/** The NumberField size that matches each row height (32 · 32 · 36 · 40). */
/** The field column width steps with the field size (the same 64 · 68 · 72 as the PaintWell alpha column). */
const fieldWidth = { xs: 'w-64', sm: 'w-68', md: 'w-72' } as const;
const fieldSizeOf = (size: unknown) => (size === 'xs' || size === 'sm' ? 'xs' : size === 'lg' ? 'md' : 'sm');

export default defineFixture({
  id: 'stack-row',
  render: ({ lead, leading, ...props }) => (
    <StackRow
      hideLabel="Hide" showLabel="Show" removeLabel="Remove"
      title="Linear"
      meta="2 stops"
      lead={lead === 'icon' ? 'icon' : 'swatch'}
      leading={lead === 'icon' ? <SquareStack /> : <ColorWell size="sm" color="linear-gradient(90deg, #e2763f, #5f4994)" />}
      control={lead === 'icon' ? undefined : <NumberField aria-label="Opacity" suffix="%" variant="outline" size={fieldSizeOf(props.size)} defaultValue={100} containerClassName={fieldWidth[fieldSizeOf(props.size)]} />}
      {...props}
    />
  ),
  examples: {},
});
