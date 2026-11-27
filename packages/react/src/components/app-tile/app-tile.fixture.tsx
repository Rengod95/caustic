import { Calendar, Globe, FileText, MessageSquare, Settings } from '../../icons/index.ts';
import { defineFixture } from '../../lib/fixture.ts';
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
        menu={items} menuLabel="More actions for Notes" statusLabel="Needs attention" pinnedLabel="Pinned"
        {...(props as Partial<AppTileProps>)}
      />
    </div>
  ),
  examples: {
    // The resting tile, a pinned tile, a tile that needs attention and a switched-off tile in one grid.
    'app-tile-states': () => (
      <div className={grid}>
        <AppTile icon={<FileText aria-hidden />} title="Notes" description="Write and search notes next to the conversation, kept in your project folder." menu={items} menuLabel="More actions for Notes" />
        <AppTile icon={<Calendar aria-hidden />} title="Calendar" description="See today's events and add one without leaving the chat." pinned pinnedLabel="Pinned" menu={items} menuLabel="More actions for Calendar" />
        <AppTile icon={<Globe aria-hidden />} title="Warehouse" description="Run read-only queries. The connection needs a new key." status="warning" statusLabel="Needs attention" menu={items} menuLabel="More actions for Warehouse" />
        <AppTile icon={<Settings aria-hidden />} title="Build watcher" description="Switched off. Turn it on in Manage." muted status="ink" statusLabel="Off" pinned pinnedLabel="Pinned" menu={items} menuLabel="More actions for Build watcher" />
      </div>
    ),
    // The tile is one target and the menu a separate button: two tab stops, and a menu choice never opens the tile. Right click opens the menu.
    'app-tile-menu': () => (
      <div className="w-240">
        <AppTile icon={<FileText aria-hidden />} title="Notes" description="Press the corner button, or right click the tile, for the menu." menu={items} menuLabel="More actions for Notes" />
      </div>
    ),
    // asChild renders the tile as its child, so a tile can be a link.
    'app-tile-link': () => (
      <div className="w-240">
        <AppTile asChild icon={<Calendar aria-hidden />} title="Calendar" description="A tile that is a link to the app's page."><a href="#calendar" /></AppTile>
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
