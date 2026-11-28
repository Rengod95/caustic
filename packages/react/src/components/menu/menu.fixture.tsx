import { Check, Moon, Palette, Trash2, WandSparkles } from '../../icons/index.ts';
import { defineFixture, withParts, type Fixture } from '../../lib/fixture.ts';
import { Badge } from '../badge/badge.tsx';
import { Kbd } from '../kbd/kbd.tsx';
import { PickerTrigger, PickerTriggerChevron } from '../picker-trigger/picker-trigger.tsx';
import { Menu, MenuGroup, MenuHeading, MenuItem, MenuSeparator } from './menu.tsx';

const fixture: Fixture = defineFixture({
  id: 'menu',
  // Item-level props (selected, danger, disabled, onSelect) apply to the first MenuItem.
  render: withParts(({ selected, danger, disabled, onSelect, icon: _i, end: _e, ...menu }) => (
    <Menu aria-label="Themes" {...menu} inline defaultOpen>
      <MenuGroup>
        <MenuHeading>Themes</MenuHeading>
        <MenuItem selected={selected === true} danger={danger === true} disabled={disabled === true} onSelect={onSelect as (e: Event) => void} icon={<Check />} end="default">Lagoon</MenuItem>
        <MenuItem icon={<Moon />}>Lagoon Dark</MenuItem>
        <MenuItem icon={<Palette />} end={<><Kbd>⌘</Kbd><Kbd>3</Kbd></>}>Orbit Brand</MenuItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem icon={<WandSparkles />}>Generate from prompt…</MenuItem>
      <MenuItem danger icon={<Trash2 />}>Delete theme</MenuItem>
    </Menu>
  )),
  examples: {
    'select-and-menu': () => (
      <>
        <PickerTrigger open aria-haspopup="menu" trailing={<PickerTriggerChevron />} leading={<Badge token size="sm" swatch="var(--cs-color-category-blue)">lagoon</Badge>}>Theme</PickerTrigger>
        <Menu aria-label="Themes" inline defaultOpen>
          <MenuGroup>
            <MenuHeading>Themes</MenuHeading>
            <MenuItem selected icon={<Check />} end="default">Lagoon</MenuItem>
            <MenuItem icon={<Moon />}>Lagoon Dark</MenuItem>
            <MenuItem data-highlighted="" icon={<Palette />} end={<><Kbd>⌘</Kbd><Kbd>3</Kbd></>}>Orbit Brand</MenuItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuItem icon={<WandSparkles />}>Generate from prompt…</MenuItem>
          <MenuItem danger icon={<Trash2 />}>Delete theme</MenuItem>
        </Menu>
      </>
    ),
  },
});
export default fixture;
