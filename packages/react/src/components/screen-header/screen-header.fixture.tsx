import { ChevronLeft, PanelLeft } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { Button } from '../button/button.tsx';
import { IconButton } from '../icon-button/icon-button.tsx';
import { SegmentedControl, SegmentedControlItem } from '../segmented-control/segmented-control.tsx';
import { ScreenHeader, type ScreenHeaderProps } from './screen-header.tsx';

export default defineFixture({
  id: 'screen-header',
  render: props => (
    <ScreenHeader
      start={<IconButton label="Show panel" variant="ghost" size="md"><PanelLeft /></IconButton>}
      lead={<IconButton label="Back" variant="ghost" size="md"><ChevronLeft /></IconButton>}
      title="Metrics"
      meta="Last 7 days"
      controls={
        <SegmentedControl size="sm" aria-label="Range" defaultValue="7d">
          <SegmentedControlItem value="1d">1d</SegmentedControlItem>
          <SegmentedControlItem value="7d">7d</SegmentedControlItem>
          <SegmentedControlItem value="30d">30d</SegmentedControlItem>
        </SegmentedControl>
      }
      action={<Button variant="outline" size="md">New report</Button>}
      titleHidden={false}
      {...(props as Partial<ScreenHeaderProps>)}
    />
  ),
  examples: {},
});
