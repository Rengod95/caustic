import { Info } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { Button } from '../button/button.tsx';
import { IconButton } from '../icon-button/icon-button.tsx';
import { NoticeCard, type NoticeCardProps } from './notice-card.tsx';

const infoTip = <IconButton size="xs" variant="ghost" label="What does safe mode turn off?"><Info aria-hidden /></IconButton>;

export default defineFixture({
  id: 'notice-card',
  render: props => (
    <div className="w-480">
      <NoticeCard
        title="Another chat is running in this folder" description="Changes from both can overlap." dismissible dismissLabel="Dismiss"
        actions={<Button size="sm" variant="outline">Open it</Button>}
        {...(props as Partial<NoticeCardProps>)}
      />
    </div>
  ),
  examples: {
    // The project notice: title with the dismiss at the top right, one sentence with an info button, the actions beside it.
    'notice-card-default': () => (
      <div className="w-520">
        <NoticeCard
          title="2 plugins are waiting for review" description="They do not run until you approve them." descriptionEnd={infoTip}
          dismissible dismissLabel="Dismiss" actions={<Button size="sm" variant="outline">Open review</Button>}
        />
      </div>
    ),
    // The actions drop below the sentence, left aligned, in a narrow column.
    'notice-card-narrow': () => (
      <div className="w-280">
        <NoticeCard
          title="2 plugins are waiting for review" description="They do not run until you approve them." descriptionEnd={infoTip}
          dismissible dismissLabel="Dismiss" actions={<><Button size="sm" variant="outline">Open review</Button><Button size="sm" variant="ghost">Later</Button></>}
        />
      </div>
    ),
    // The safe mode suggestion: a danger-free warning with the actions on their own row at the end, and no dismiss.
    'notice-card-warning': () => (
      <div className="w-520">
        <NoticeCard
          tone="warning" title="The app failed to start 3 times" description="Start in safe mode to turn plugins off and find the cause." descriptionEnd={infoTip}
          actionsAlign="end" actions={<><Button size="sm" variant="outline">Try again</Button><Button size="sm">Start in safe mode</Button></>}
        />
      </div>
    ),
    // The tone sets the edge ring and the live-region role: danger is an alert, the others status.
    'notice-card-tones': () => (
      <div className="grid w-520 gap-8">
        <NoticeCard tone="neutral" title="Neutral" description="A plain note." />
        <NoticeCard tone="info" title="Info" description="A hint about the next step." />
        <NoticeCard tone="success" title="Success" description="The change was applied." />
        <NoticeCard tone="warning" title="Warning" description="Something needs a look." />
        <NoticeCard tone="danger" title="Danger" description="The action did not finish." dismissible dismissLabel="Dismiss" />
      </div>
    ),
  },
});
