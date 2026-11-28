import {
  Calendar,
  Ellipsis,
  FileText,
  FileUp,
  Globe,
  MessageSquare,
  Plus,
  Settings,
} from '../../icons/index.ts';
import { defineFixture, type Fixture } from '../../lib/fixture.ts';
import { Badge } from '../badge/badge.tsx';
import { IconButton } from '../icon-button/icon-button.tsx';
import { Menu, MenuItem } from '../menu/menu.tsx';
import { AppTile } from './app-tile.tsx';

const grid =
  'grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*220)),1fr))] items-start gap-12';

// The Menu is a component of its own and owns its open state; the tile only gives it room in the trailing slot.
const menuFor = (name: string) => (
  <Menu
    size="sm"
    align="end"
    aria-label={`More actions for ${name}`}
    trigger={
      <IconButton size="xs" variant="ghost" label={`More actions for ${name}`}>
        <Ellipsis aria-hidden />
      </IconButton>
    }
  >
    <MenuItem icon={<Settings aria-hidden />}>Manage</MenuItem>
    <MenuItem icon={<MessageSquare aria-hidden />}>Ask to change</MenuItem>
  </Menu>
);

export const fixture: Fixture = defineFixture({
  id: 'app-tile',
  render: (props) => (
    <div className="w-240">
      <AppTile
        icon={<FileText aria-hidden />}
        title="Notes"
        description="Write and search notes next to the conversation, kept in your project folder."
        trailing={menuFor('Notes')}
        {...props}
      />
    </div>
  ),
  examples: {
    // The trailing slot holds a Menu (it owns its open state), a meta line, a muted tile and a badge in one grid.
    'app-tile-slots': () => (
      <div className={grid}>
        <AppTile
          icon={<FileText aria-hidden />}
          title="Notes"
          description="Write and search notes next to the conversation, kept in your project folder."
          trailing={menuFor('Notes')}
        />
        <AppTile
          icon={<Calendar aria-hidden />}
          title="Calendar"
          description="See today's events and add one without leaving the chat."
          trailing={menuFor('Calendar')}
          meta={
            <Badge tone="info" dot>
              New
            </Badge>
          }
        />
        <AppTile
          icon={<Globe aria-hidden />}
          title="Warehouse"
          description="Run read-only queries. The connection needs a new key."
          meta={
            <Badge tone="warning" dot>
              Needs attention
            </Badge>
          }
          trailing={menuFor('Warehouse')}
        />
        <AppTile
          icon={<Settings aria-hidden />}
          title="Build watcher"
          description="Switched off. Turn it on in Manage."
          muted
          meta="Off"
          trailing={menuFor('Build watcher')}
        />
        <AppTile
          icon={<Globe aria-hidden />}
          title="Status page"
          description="A badge in the trailing slot instead of a menu."
          trailing={
            <Badge tone="success" dot>
              Live
            </Badge>
          }
        />
      </div>
    ),
    // The tile is one target and the Menu in trailing a separate control: two tab stops, and a menu choice never opens the tile.
    'app-tile-menu': () => (
      <div className="w-240">
        <AppTile
          icon={<FileText aria-hidden />}
          title="Notes"
          description="The Menu in the trailing slot opens from its own button; the tile does not open it."
          trailing={menuFor('Notes')}
        />
      </div>
    ),
    // The tile as a link, and as a button that runs one action in place.
    'app-tile-link': () => (
      <div className={grid}>
        <AppTile
          asChild
          icon={<Calendar aria-hidden />}
          title="Calendar"
          description="A tile that is a link to the app's page."
        >
          <a href="#calendar" />
        </AppTile>
        <AppTile
          icon={<Plus aria-hidden />}
          title="New project"
          description="Start blank or from a theme."
          onClick={() => {}}
        />
        <AppTile
          icon={<FileUp aria-hidden />}
          title="Import"
          description="URL, HTML, JSX or Figma."
          onClick={() => {}}
        />
      </div>
    ),
    // A tile without a trailing slot, and a long name and description that clamp.
    'app-tile-plain': () => (
      <div className={grid}>
        <AppTile
          icon={<Globe aria-hidden />}
          title="Warehouse explorer for every connected data source in the project"
          description="One tile has one name line and two description lines, and a longer text is cut after the second line with an ellipsis so the grid keeps its rows."
        />
        <AppTile title="No glyph" description="The glyph is optional." />
      </div>
    ),
  },
});
