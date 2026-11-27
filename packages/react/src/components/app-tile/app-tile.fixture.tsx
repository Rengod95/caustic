import { Calendar, FileText, FileUp, Globe, MessageSquare, Plus, Settings } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
import { Badge } from '../badge/badge.tsx';
import { MenuItem } from '../menu/menu.tsx';
import { AppTile, type AppTileProps } from './app-tile.tsx';

const grid = 'grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*220)),1fr))] items-start gap-12';

const items = (
  <>
    <MenuItem icon={<Settings aria-hidden />}>Manage</MenuItem>
    <MenuItem icon={<MessageSquare aria-hidden />}>Ask to change</MenuItem>
  </>
);

export default defineFixture({
  id: 'app-tile',
  render: props => (
    <div className="w-240">
      <AppTile
        icon={<FileText aria-hidden />} title="Notes" description="Write and search notes next to the conversation, kept in your project folder."
        menu={items} menuLabel="More actions for Notes"
        {...(props as Partial<AppTileProps>)}
      />
    </div>
  ),
  examples: {
    // The resting tile, a tile with a trailing mark, a tile with a meta line and a muted tile in one grid.
    'app-tile-slots': () => (
      <div className={grid}>
        <AppTile icon={<FileText aria-hidden />} title="Notes" description="Write and search notes next to the conversation, kept in your project folder." menu={items} menuLabel="More actions for Notes" />
        <AppTile icon={<Calendar aria-hidden />} title="Calendar" description="See today's events and add one without leaving the chat." trailing={<Badge tone="info" dot>New</Badge>} menu={items} menuLabel="More actions for Calendar" />
        <AppTile icon={<Globe aria-hidden />} title="Warehouse" description="Run read-only queries. The connection needs a new key." meta={<Badge tone="warning" dot>Needs attention</Badge>} menu={items} menuLabel="More actions for Warehouse" />
        <AppTile icon={<Settings aria-hidden />} title="Build watcher" description="Switched off. Turn it on in Manage." muted meta="Off" menu={items} menuLabel="More actions for Build watcher" />
      </div>
    ),
    // The tile is one target and the menu a separate button: two tab stops, and a menu choice never opens the tile. Right click opens the menu.
    'app-tile-menu': () => (
      <div className="w-240">
        <AppTile icon={<FileText aria-hidden />} title="Notes" description="Press the corner button, or right click the tile, for the menu." menu={items} menuLabel="More actions for Notes" />
      </div>
    ),
    // The tile as a link, and as a button that runs one action in place.
    'app-tile-link': () => (
      <div className={grid}>
        <AppTile asChild icon={<Calendar aria-hidden />} title="Calendar" description="A tile that is a link to the app's page."><a href="#calendar" /></AppTile>
        <AppTile icon={<Plus aria-hidden />} title="New project" description="Start blank or from a theme." onClick={() => {}} />
        <AppTile icon={<FileUp aria-hidden />} title="Import" description="URL, HTML, JSX or Figma." onClick={() => {}} />
      </div>
    ),
    // A tile without a menu, and a long name and description that clamp.
    'app-tile-plain': () => (
      <div className={grid}>
        <AppTile icon={<Globe aria-hidden />} title="Warehouse explorer for every connected data source in the project" description="One tile has one name line and two description lines, and a longer text is cut after the second line with an ellipsis so the grid keeps its rows." />
        <AppTile title="No glyph" description="The glyph is optional." />
      </div>
    ),
  },
});
