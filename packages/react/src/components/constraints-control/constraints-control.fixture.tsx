import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndHorizontal,
  AlignEndVertical,
  AlignHorizontalDistributeCenter,
  AlignStartHorizontal,
  AlignStartVertical,
  AlignVerticalDistributeCenter,
  Scan,
} from '../../icons/index.ts';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { ButtonGroup, ButtonGroupSeparator } from '../button-group/button-group.tsx';
import { IconButton } from '../icon-button/icon-button.tsx';
import { Badge } from '../badge/badge.tsx';
import { Button } from '../button/button.tsx';
import {
  ConstraintsControl,
  type ConstraintsControlLabels,
  type ConstraintsControlProps,
} from './constraints-control.tsx';

const labels: ConstraintsControlLabels = {
  group: 'Constraints',
  pins: {
    top: 'Top',
    bottom: 'Bottom',
    left: 'Left',
    right: 'Right',
    centerX: 'Center X',
    centerY: 'Center Y',
  },
  horizontal: 'Horizontal constraint',
  vertical: 'Vertical constraint',
  horizontalOptions: {
    left: 'Left',
    right: 'Right',
    'left-right': 'Left & right',
    center: 'Center',
    scale: 'Scale',
  },
  verticalOptions: {
    top: 'Top',
    bottom: 'Bottom',
    'top-bottom': 'Top & bottom',
    center: 'Center',
    scale: 'Scale',
  },
  mixed: 'Mixed',
};

export const fixture: Fixture = defineFixture({
  id: 'constraints-control',
  render: (props: Partial<ConstraintsControlProps>) => (
    <div className="w-272">
      <ConstraintsControl
        labels={labels}
        note="Resizing the parent keeps the frame in proportion."
        {...props}
      />
    </div>
  ),
  examples: {
    'alignment-and-constraints': () => (
      <>
        <div className="flex items-center justify-between gap-8">
          <ButtonGroup aria-label="Align">
            <IconButton label="Align left">
              <AlignStartVertical />
            </IconButton>
            <IconButton label="Align horizontal centers">
              <AlignCenterVertical />
            </IconButton>
            <IconButton label="Align right">
              <AlignEndVertical />
            </IconButton>
            <ButtonGroupSeparator />
            <IconButton label="Align top">
              <AlignStartHorizontal />
            </IconButton>
            <IconButton label="Align vertical centers">
              <AlignCenterHorizontal />
            </IconButton>
            <IconButton label="Align bottom">
              <AlignEndHorizontal />
            </IconButton>
          </ButtonGroup>
          <Badge>3 frames</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-8">
          <Button variant="outline" size="xs" iconStart={<AlignHorizontalDistributeCenter />}>
            Distribute H
          </Button>
          <Button variant="outline" size="xs" iconStart={<AlignVerticalDistributeCenter />}>
            Distribute V
          </Button>
          <Button variant="ghost" size="xs" iconStart={<Scan />}>
            Fit to selection
          </Button>
        </div>
        {/* The constraints are their own section: a divider and room above it (owner 2026-10-27). */}
        <div className="mt-6 border-t border-border pt-20">
          <ConstraintsControl
            labels={labels}
            defaultValue={{ horizontal: 'left-right', vertical: 'center' }}
            note="Resizing the parent stretches width and keeps the frame centered vertically."
          />
        </div>
      </>
    ),
  },
});
