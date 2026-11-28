import {
  AlignCenterVertical,
  AlignEndVertical,
  AlignStartVertical,
  Check,
  Minimize2,
  MoveHorizontal,
  Plus,
} from '../../icons/index.ts';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { ButtonGroup } from '../button-group/button-group.tsx';
import { IconButton } from '../icon-button/icon-button.tsx';
import { Menu, MenuItem, MenuSeparator } from '../menu/menu.tsx';
import { PositionSize, type PositionSizeLabels } from './position-size.tsx';

const value = { x: 360, y: 96, width: 640, height: 420, rotation: 0 };

const labels: PositionSizeLabels = {
  x: 'X',
  y: 'Y',
  width: 'Width',
  height: 'Height',
  rotation: 'Rotation',
  xShort: 'X',
  yShort: 'Y',
  widthShort: 'W',
  heightShort: 'H',
  lockRatio: 'Lock aspect ratio',
  flipX: 'Flip horizontal',
  flipY: 'Flip vertical',
  flipXShort: 'H',
  flipYShort: 'V',
  constraints: 'Constraints',
  mode: { fixed: 'Fixed', hug: 'Hug', fill: 'Fill' },
  widthSizing: (mode) =>
    `Width sizing: ${mode === 'fill' ? 'Fill' : mode === 'hug' ? 'Hug' : 'Fixed'}`,
  heightSizing: (mode) =>
    `Height sizing: ${mode === 'fill' ? 'Fill' : mode === 'hug' ? 'Hug' : 'Fixed'}`,
  mixed: 'Mixed',
};

export const fixture: Fixture = defineFixture({
  id: 'position-size',
  render: (props) => (
    <div className="w-272">
      <PositionSize defaultValue={value} labels={labels} {...props} />
    </div>
  ),
  examples: {
    'position-and-size': () => (
      <div
        role="region"
        aria-label="Inspector"
        className="w-full overflow-clip rounded-md bg-surface text-text shadow-md"
      >
        <section className="grid content-start gap-8 border-b border-border-subtle p-12">
          <div className="flex items-center justify-between text-caption font-medium text-text-tertiary uppercase">
            <span>Frame</span>
            <ButtonGroup size="sm" aria-label="Align">
              <IconButton label="Align left">
                <AlignStartVertical />
              </IconButton>
              <IconButton label="Align center">
                <AlignCenterVertical />
              </IconButton>
              <IconButton label="Align right">
                <AlignEndVertical />
              </IconButton>
            </ButtonGroup>
          </div>
          <PositionSize
            defaultValue={value}
            labels={labels}
            widthMode="fill"
            heightMode="hug"
            lockRatio
          />
        </section>
        <section className="grid content-start gap-8 p-12">
          <Menu inline aria-label="Width sizing" className="min-w-0 glass-shadow-md">
            <MenuItem icon={<MoveHorizontal />} end={<span className="tabular-nums">640</span>}>
              Fixed width
            </MenuItem>
            <MenuItem icon={<Minimize2 />}>Hug contents</MenuItem>
            <MenuItem selected icon={<Check />}>
              Fill container
            </MenuItem>
            <MenuSeparator />
            <MenuItem icon={<Plus />}>Add min width…</MenuItem>
          </Menu>
        </section>
      </div>
    ),
  },
});
